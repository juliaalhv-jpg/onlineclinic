import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import path from "path";
import fs from "fs";
import bcrypt from "bcryptjs";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

async function sendSmsOtp(phone: string, code: string, apiId: string): Promise<boolean> {
  try {
    const msg = encodeURIComponent(`Ваш код подтверждения: ${code}`);
    const cleanPhone = phone.replace(/\D/g, "");
    const url = `https://sms.ru/sms/send?api_id=${apiId}&to=${cleanPhone}&msg=${msg}&json=1`;
    const resp = await fetch(url);
    const data = await resp.json() as any;
    return data?.status === "OK";
  } catch (e) {
    console.error("[SMS.ru] send failed:", e);
    return false;
  }
}

declare module "express-session" {
  interface SessionData {
    userId: string;
    userRole: string;
    pendingUserId: string;
    pendingUserRole: string;
    otpCode: string;
    otpExpiry: number;
  }
}

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  }),
});

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.use("/uploads", (await import("express")).default.static(uploadDir));

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password, name, email, role, phone } = req.body;
      
      if (!username || !password || !name || !email) {
        return res.status(400).json({ message: "Все поля обязательны" });
      }

      const existing = await storage.getUserByUsername(username);
      if (existing) {
        return res.status(409).json({ message: "Пользователь с таким email уже существует" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        name,
        email,
        role: role || "patient",
        phone: phone || null,
      });

      if (user.role === "patient") {
        const existingClient = await storage.getClientByEmail(email);
        if (existingClient && !existingClient.userId) {
          await storage.linkClientToUser(existingClient.id, user.id);
          const updateData: Record<string, any> = {};
          if (!existingClient.fullName && name) updateData.fullName = name;
          if (!existingClient.phone && phone) updateData.phone = phone;
          if (Object.keys(updateData).length > 0) {
            await storage.updateClient(existingClient.id, updateData);
          }
        } else if (!existingClient) {
          await storage.createClient({
            userId: user.id,
            fullName: name,
            email,
            phone: phone || "",
            status: "new",
            crmStage: "new_lead",
            diagnosis: [],
            accessibleLessons: [],
          });
        }
      }

      req.session.userId = user.id;
      req.session.userRole = user.role;

      const { password: _, ...safeUser } = user;
      return res.status(201).json(safeUser);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Email и пароль обязательны" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Неверный email или пароль" });
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: "Неверный email или пароль" });
      }

      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      req.session.pendingUserId = user.id;
      req.session.pendingUserRole = user.role;
      req.session.otpCode = otpCode;
      req.session.otpExpiry = Date.now() + 5 * 60 * 1000;

      console.log(`[2FA] OTP for ${username}: ${otpCode}`);

      const { password: _, ...safeUser } = user;
      return res.json({ requires2FA: true, demoCode: otpCode, user: safeUser });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/auth/verify-otp", async (req, res) => {
    try {
      const { code } = req.body;
      if (!req.session.pendingUserId) {
        return res.status(400).json({ message: "Сессия верификации истекла. Войдите снова." });
      }
      if (!code || code !== req.session.otpCode) {
        return res.status(401).json({ message: "Неверный код подтверждения" });
      }
      if (Date.now() > (req.session.otpExpiry || 0)) {
        return res.status(401).json({ message: "Код истёк. Запросите новый." });
      }

      const userId = req.session.pendingUserId;
      const userRole = req.session.pendingUserRole;
      req.session.userId = userId;
      req.session.userRole = userRole;
      delete req.session.pendingUserId;
      delete req.session.pendingUserRole;
      delete req.session.otpCode;
      delete req.session.otpExpiry;

      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ message: "Пользователь не найден" });
      const { password: _, ...safeUser } = user;
      return res.json(safeUser);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/auth/resend-otp", async (req, res) => {
    try {
      if (!req.session.pendingUserId) {
        return res.status(400).json({ message: "Сессия истекла. Войдите снова." });
      }
      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      req.session.otpCode = otpCode;
      req.session.otpExpiry = Date.now() + 5 * 60 * 1000;
      console.log(`[2FA] Resent OTP for ${req.session.pendingUserId}: ${otpCode}`);
      return res.json({ demoCode: otpCode });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        req.session.destroy(() => {});
        return res.status(401).json({ message: "User not found" });
      }
      const { password: _, ...safeUser } = user;
      return res.json(safeUser);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/auth/profile", requireAuth, async (req, res) => {
    try {
      const { name, specialization, phone, contacts } = req.body;
      const updated = await storage.updateUser(req.session.userId!, { name, specialization, phone, contacts });
      if (!updated) return res.status(404).json({ message: "User not found" });
      const { password: _, ...safeUser } = updated;
      return res.json(safeUser);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.clearCookie("connect.sid");
      return res.json({ message: "Logged out" });
    });
  });

  app.get("/api/users/:id", requireAuth, async (req: Request, res: Response) => {
    try {
      const user = await storage.getUser(req.params.id as string);
      if (!user) return res.status(404).json({ message: "User not found" });
      const { password: _, ...safeUser } = user;
      return res.json(safeUser);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.use("/api/clients", requireAuth);
  app.use("/api/diary", requireAuth);
  app.use("/api/protocols", requireAuth);
  app.use("/api/protocol-templates", requireAuth);
  app.use("/api/appointments", requireAuth);
  app.use("/api/labs", requireAuth);
  app.use("/api/lessons", requireAuth);
  app.use("/api/notes", requireAuth);
  app.use("/api/dashboard", requireAuth);
  app.use("/api/upload", requireAuth);

  // ============ CLIENTS ============
  app.get("/api/clients", async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      const isDemoMode = user?.username === "demo";
      const result = await storage.getClients(isDemoMode);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/clients/me", async (req, res) => {
    try {
      const userId = req.session.userId!;
      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ message: "User not found" });

      let client = await storage.getClientByUserId(userId);
      if (!client && user.email) {
        client = await storage.getClientByEmail(user.email);
        if (client && !client.userId) {
          await storage.linkClientToUser(client.id, userId);
        }
      }
      if (!client) return res.status(404).json({ message: "Client card not found" });
      return res.json(client);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/clients/:id", async (req, res) => {
    try {
      const client = await storage.getClient(req.params.id);
      if (!client) return res.status(404).json({ message: "Client not found" });
      return res.json(client);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/clients", async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      const isDemoMode = user?.username === "demo";
      const client = await storage.createClient({ ...req.body, isDemo: isDemoMode });
      return res.status(201).json(client);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/clients/:id", async (req, res) => {
    try {
      const client = await storage.updateClient(req.params.id, req.body);
      if (!client) return res.status(404).json({ message: "Client not found" });
      return res.json(client);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/clients/:id", async (req, res) => {
    try {
      await storage.deleteClient(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ DIARY ENTRIES ============
  app.get("/api/diary", async (_req, res) => {
    try {
      const result = await storage.getDiaryEntries();
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/diary/client/:clientId", async (req, res) => {
    try {
      const result = await storage.getDiaryEntriesByClient(req.params.clientId);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/diary/:id", async (req, res) => {
    try {
      const entry = await storage.getDiaryEntry(req.params.id);
      if (!entry) return res.status(404).json({ message: "Diary entry not found" });
      return res.json(entry);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/diary", async (req, res) => {
    try {
      const entry = await storage.createDiaryEntry(req.body);
      if (entry.clientId) {
        const compliance = await storage.computeComplianceForClient(entry.clientId);
        await storage.updateClient(entry.clientId, { compliance }).catch(() => {});
      }
      return res.status(201).json(entry);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/diary/:id", async (req, res) => {
    try {
      const entry = await storage.updateDiaryEntry(req.params.id, req.body);
      if (!entry) return res.status(404).json({ message: "Diary entry not found" });
      return res.json(entry);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/diary/:id", async (req, res) => {
    try {
      await storage.deleteDiaryEntry(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/upload", upload.single("photo"), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      const url = `/uploads/${req.file.filename}`;
      return res.json({ url });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ PROTOCOLS ============
  app.get("/api/protocols", async (_req, res) => {
    try {
      const result = await storage.getProtocols();
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/protocols/client/:clientId", async (req, res) => {
    try {
      const result = await storage.getProtocolsByClient(req.params.clientId);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/protocols/:id", async (req, res) => {
    try {
      const protocol = await storage.getProtocol(req.params.id);
      if (!protocol) return res.status(404).json({ message: "Protocol not found" });
      return res.json(protocol);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/protocols", async (req, res) => {
    try {
      const protocol = await storage.createProtocol(req.body);
      return res.status(201).json(protocol);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/protocols/:id", async (req, res) => {
    try {
      const protocol = await storage.updateProtocol(req.params.id, req.body);
      if (!protocol) return res.status(404).json({ message: "Protocol not found" });
      return res.json(protocol);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/protocols/:id", async (req, res) => {
    try {
      await storage.deleteProtocol(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ PROTOCOL TEMPLATES ============
  app.get("/api/protocol-templates", async (_req, res) => {
    try {
      const result = await storage.getProtocolTemplates();
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/protocol-templates", async (req, res) => {
    try {
      const template = await storage.createProtocolTemplate(req.body);
      return res.status(201).json(template);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/protocol-templates/:id", async (req, res) => {
    try {
      await storage.deleteProtocolTemplate(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ APPOINTMENTS ============
  app.get("/api/appointments", async (_req, res) => {
    try {
      const result = await storage.getAppointments();
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/appointments/client/:clientId", async (req, res) => {
    try {
      const result = await storage.getAppointmentsByClient(req.params.clientId);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/appointments", async (req, res) => {
    try {
      const body = {
        ...req.body,
        start: req.body.start ? new Date(req.body.start) : undefined,
        end: req.body.end ? new Date(req.body.end) : undefined,
      };
      const appointment = await storage.createAppointment(body);
      return res.status(201).json(appointment);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/appointments/:id", async (req, res) => {
    try {
      const body = {
        ...req.body,
        ...(req.body.start ? { start: new Date(req.body.start) } : {}),
        ...(req.body.end ? { end: new Date(req.body.end) } : {}),
      };
      const appointment = await storage.updateAppointment(req.params.id, body);
      if (!appointment) return res.status(404).json({ message: "Appointment not found" });
      return res.json(appointment);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/appointments/:id", async (req, res) => {
    try {
      await storage.deleteAppointment(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ LAB RESULTS ============
  app.get("/api/labs", async (req, res) => {
    try {
      const user = req.session.userId ? await storage.getUser(req.session.userId) : null;
      const isDemoMode = user?.username === "demo";
      const result = await storage.getLabResults(isDemoMode);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/labs/client/:clientId", async (req, res) => {
    try {
      const result = await storage.getLabResultsByClient(req.params.clientId);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/labs", async (req, res) => {
    try {
      const lab = await storage.createLabResult(req.body);
      return res.status(201).json(lab);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/labs/:id", async (req, res) => {
    try {
      const lab = await storage.updateLabResult(req.params.id, req.body);
      if (!lab) return res.status(404).json({ message: "Lab result not found" });
      return res.json(lab);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/labs/:id", async (req, res) => {
    try {
      await storage.deleteLabResult(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ LESSONS ============
  app.get("/api/lessons", async (_req, res) => {
    try {
      const result = await storage.getLessons();
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.getLesson(req.params.id);
      if (!lesson) return res.status(404).json({ message: "Lesson not found" });
      return res.json(lesson);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/lessons", async (req, res) => {
    try {
      const lesson = await storage.createLesson(req.body);
      return res.status(201).json(lesson);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.updateLesson(req.params.id, req.body);
      if (!lesson) return res.status(404).json({ message: "Lesson not found" });
      return res.json(lesson);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/lessons/:id", async (req, res) => {
    try {
      await storage.deleteLesson(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ CLIENT NOTES ============
  app.get("/api/notes/:clientId", async (req, res) => {
    try {
      const result = await storage.getClientNotes(req.params.clientId);
      return res.json(result);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/notes", async (req, res) => {
    try {
      const note = await storage.createClientNote(req.body);
      return res.status(201).json(note);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/notes/:id", async (req, res) => {
    try {
      await storage.deleteClientNote(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ DASHBOARD STATS ============
  app.get("/api/dashboard/reminders", async (_req, res) => {
    try {
      const reminders = await storage.getFollowUpReminders();
      return res.json(reminders);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/notifications", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const notifs = await storage.getNotifications(userId);
      return res.json(notifs);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/notifications/:id/read", requireAuth, async (req, res) => {
    try {
      await storage.markNotificationRead(req.params.id);
      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/notifications/mark-all-read", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      await storage.markAllNotificationsRead(userId);
      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/notifications/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteNotification(req.params.id);
      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/notifications", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const notif = await storage.createNotification({ ...req.body, userId });
      return res.json(notif);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const user = req.session.userId ? await storage.getUser(req.session.userId) : null;
      const isDemoMode = user?.username === "demo";
      const allClients = await storage.getClients(isDemoMode);
      const allAppointments = await storage.getAppointments();
      const allLabs = await storage.getLabResults(isDemoMode);
      
      const activeClients = allClients.filter(c => c.status === "active").length;
      const newConsultations = allAppointments.filter(a => a.type === "initial" && a.status === "pending").length;
      const pendingAnalyses = allLabs.filter(l => l.status === "pending").length;
      const lowCompliance = allClients.filter(c => c.compliance !== null && c.compliance < 50 && c.status === "active").length;

      const newLeads = allClients.filter(c => c.crmStage === "new_lead").length;
      const questionnairesInProgress = allClients.filter(c => c.crmStage === "questionnaire_in_progress").length;
      const crmActiveClients = allClients.filter(c => c.crmStage === "active_client").length;

      const crmNewLeadClients = allClients
        .filter(c => c.crmStage === "new_lead")
        .slice(0, 4)
        .map(c => ({ id: c.id, fullName: c.fullName, email: c.email, compliance: c.compliance }));
      const crmQuestClients = allClients
        .filter(c => c.crmStage === "questionnaire_in_progress")
        .slice(0, 4)
        .map(c => ({ id: c.id, fullName: c.fullName, email: c.email, compliance: c.compliance }));
      const crmActiveClientsList = allClients
        .filter(c => c.crmStage === "active_client")
        .slice(0, 4)
        .map(c => ({ id: c.id, fullName: c.fullName, email: c.email, compliance: c.compliance }));

      const lowComplianceAlerts = allClients
        .filter(c => c.compliance !== null && c.compliance < 50 && c.status === "active")
        .map(c => ({ id: c.id, fullName: c.fullName, compliance: c.compliance }));

      return res.json({
        activeClients,
        newConsultations,
        pendingAnalyses,
        lowCompliance,
        newLeads,
        questionnairesInProgress,
        crmActiveClients,
        crmNewLeadClients,
        crmQuestClients,
        crmActiveClientsList,
        lowComplianceAlerts,
        totalClients: allClients.length,
      });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ LEGAL DOCUMENT SIGNING ============
  app.get("/api/legal/status", requireAuth, async (req, res) => {
    try {
      const docs = await storage.getSignedDocuments(req.session.userId!);
      const status: Record<string, boolean> = {};
      docs.forEach(d => { status[d.docType] = true; });
      return res.json(status);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/legal/sign", requireAuth, async (req, res) => {
    try {
      const { docType } = req.body;
      if (!docType) return res.status(400).json({ message: "docType required" });

      const user = await storage.getUser(req.session.userId!);
      if (!user) return res.status(404).json({ message: "User not found" });

      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      req.session.otpCode = otpCode;
      req.session.otpExpiry = Date.now() + 5 * 60 * 1000;
      (req.session as any).signingDocType = docType;

      let smsSent = false;
      const smsApiId = await storage.getAppSetting("smsru_api_id");
      const phone = user.phone;
      if (smsApiId && phone) {
        smsSent = await sendSmsOtp(phone, otpCode, smsApiId);
      }

      console.log(`[Legal Sign] OTP for ${user.username} (${docType}): ${otpCode}`);
      return res.json({ 
        smsSent, 
        phone: phone ? phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') : null,
        demoCode: otpCode,
      });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/legal/verify-sign", requireAuth, async (req, res) => {
    try {
      const { code } = req.body;
      if (!code || code !== req.session.otpCode) {
        return res.status(401).json({ message: "Неверный код подтверждения" });
      }
      if (Date.now() > (req.session.otpExpiry || 0)) {
        return res.status(401).json({ message: "Код истёк. Запросите новый." });
      }

      const docType = (req.session as any).signingDocType;
      if (!docType) return res.status(400).json({ message: "Нет активного запроса на подпись" });

      const ipAddress = req.ip;
      const doc = await storage.signDocument(req.session.userId!, docType, ipAddress);

      delete req.session.otpCode;
      delete req.session.otpExpiry;
      delete (req.session as any).signingDocType;

      return res.json({ success: true, doc });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  // ============ SMS SETTINGS ============
  app.get("/api/settings/sms", requireAuth, async (req, res) => {
    try {
      const apiId = await storage.getAppSetting("smsru_api_id");
      const senderName = await storage.getAppSetting("smsru_sender");
      return res.json({ apiId: apiId || "", senderName: senderName || "" });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/settings/sms", requireAuth, async (req, res) => {
    try {
      const { apiId, senderName } = req.body;
      if (apiId !== undefined) await storage.setAppSetting("smsru_api_id", apiId);
      if (senderName !== undefined) await storage.setAppSetting("smsru_sender", senderName || "");
      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/settings/sms/test", requireAuth, async (req, res) => {
    try {
      const { phone } = req.body;
      const apiId = await storage.getAppSetting("smsru_api_id");
      if (!apiId) return res.status(400).json({ message: "SMS.ru API ID не настроен" });
      if (!phone) return res.status(400).json({ message: "Укажите телефон для тестирования" });
      const testCode = "123456";
      const sent = await sendSmsOtp(phone, testCode, apiId);
      return res.json({ success: sent, message: sent ? "SMS отправлено успешно" : "Ошибка отправки" });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/labs/:id/ai-analysis", async (req: Request, res: Response) => {
    try {
      const { labData } = req.body;
      if (!labData || !Array.isArray(labData) || labData.length === 0) {
        return res.status(400).json({ message: "Lab data is required" });
      }

      const labText = labData
        .map((row: any) => `${row.indicator}: ${row.result} ${row.unit} (референс: ${row.reference}, оптимум: ${row.optimum})`)
        .join("\n");

      const systemPrompt = `Ты — клинический нутрициолог и эксперт по функциональной медицине. Ты анализируешь лабораторные анализы с точки зрения нутритивного статуса и функционального здоровья — не только по лабораторным нормам, но и по функциональным оптимумам. 

Твоя задача: дать краткую, чёткую клиническую интерпретацию анализов. Выдели ключевые отклонения, их клинический смысл и приоритеты коррекции.

Правила:
- Отвечай на русском языке
- Пиши лаконично (3-5 предложений максимум)
- Выделяй главные нарушения жирным текстом через ** **
- Не используй списки и заголовки — только связный текст
- Обязательно упоминай конкретные значения из анализа
- Заканчивай рекомендацией по приоритету коррекции`;

      const userMessage = `Результаты анализов пациента:\n${labText}\n\nДай клиническую интерпретацию с точки зрения нутритивного статуса.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        max_tokens: 400,
      });

      const analysis = completion.choices[0]?.message?.content || "";
      return res.json({ analysis });
    } catch (error: any) {
      console.error("AI analysis error:", error);
      return res.status(500).json({ message: error.message || "AI analysis failed" });
    }
  });

  return httpServer;
}
