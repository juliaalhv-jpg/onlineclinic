import { eq, and, gte, sql, inArray } from "drizzle-orm";
import { db } from "./db";
import {
  users, clients, diaryEntries, protocols, protocolTemplates, appointments, labResults, lessons, clientNotes, notifications,
  signedDocuments, appSettings,
  type User, type InsertUser,
  type Client, type InsertClient,
  type DiaryEntry, type InsertDiaryEntry,
  type Protocol, type InsertProtocol,
  type ProtocolTemplate, type InsertProtocolTemplate,
  type Appointment, type InsertAppointment,
  type LabResult, type InsertLabResult,
  type Lesson, type InsertLesson,
  type ClientNote, type InsertClientNote,
  type Notification, type InsertNotification,
  type SignedDocument,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined>;

  getClients(isDemoMode?: boolean): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, data: Partial<InsertClient>): Promise<Client | undefined>;
  deleteClient(id: string): Promise<void>;

  getDiaryEntries(): Promise<DiaryEntry[]>;
  getDiaryEntriesByClient(clientId: string): Promise<DiaryEntry[]>;
  getDiaryEntry(id: string): Promise<DiaryEntry | undefined>;
  createDiaryEntry(entry: InsertDiaryEntry): Promise<DiaryEntry>;
  updateDiaryEntry(id: string, data: Partial<InsertDiaryEntry>): Promise<DiaryEntry | undefined>;
  deleteDiaryEntry(id: string): Promise<void>;
  computeComplianceForClient(clientId: string): Promise<number>;

  getProtocols(): Promise<Protocol[]>;
  getProtocolsByClient(clientId: string): Promise<Protocol[]>;
  getProtocol(id: string): Promise<Protocol | undefined>;
  createProtocol(protocol: InsertProtocol): Promise<Protocol>;
  updateProtocol(id: string, data: Partial<InsertProtocol>): Promise<Protocol | undefined>;
  deleteProtocol(id: string): Promise<void>;

  getProtocolTemplates(): Promise<ProtocolTemplate[]>;
  getProtocolTemplate(id: string): Promise<ProtocolTemplate | undefined>;
  createProtocolTemplate(template: InsertProtocolTemplate): Promise<ProtocolTemplate>;
  deleteProtocolTemplate(id: string): Promise<void>;

  getAppointments(): Promise<Appointment[]>;
  getAppointmentsByClient(clientId: string): Promise<Appointment[]>;
  getAppointment(id: string): Promise<Appointment | undefined>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, data: Partial<InsertAppointment>): Promise<Appointment | undefined>;
  deleteAppointment(id: string): Promise<void>;
  getFollowUpReminders(): Promise<{ appointment: Appointment; client: Client | undefined }[]>;

  getLabResults(isDemoMode?: boolean): Promise<LabResult[]>;
  getLabResultsByClient(clientId: string): Promise<LabResult[]>;
  createLabResult(result: InsertLabResult): Promise<LabResult>;
  updateLabResult(id: string, data: Partial<InsertLabResult>): Promise<LabResult | undefined>;
  deleteLabResult(id: string): Promise<void>;

  getLessons(): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  updateLesson(id: string, data: Partial<InsertLesson>): Promise<Lesson | undefined>;
  deleteLesson(id: string): Promise<void>;

  getClientNotes(clientId: string): Promise<ClientNote[]>;
  createClientNote(note: InsertClientNote): Promise<ClientNote>;
  deleteClientNote(id: string): Promise<void>;

  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(notif: InsertNotification): Promise<Notification>;
  markNotificationRead(id: string): Promise<void>;
  markAllNotificationsRead(userId: string): Promise<void>;
  deleteNotification(id: string): Promise<void>;

  getClientByUserId(userId: string): Promise<Client | undefined>;
  getClientByEmail(email: string): Promise<Client | undefined>;
  linkClientToUser(clientId: string, userId: string): Promise<void>;

  getSignedDocuments(userId: string): Promise<SignedDocument[]>;
  signDocument(userId: string, docType: string, ipAddress?: string): Promise<SignedDocument>;

  getAppSetting(key: string): Promise<string | null>;
  setAppSetting(key: string, value: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [created] = await db.insert(users).values(user).returning();
    return created;
  }

  async updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined> {
    const [updated] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return updated;
  }

  async getClients(isDemoMode?: boolean): Promise<Client[]> {
    if (isDemoMode === true) {
      return db.select().from(clients).where(eq(clients.isDemo, true));
    } else if (isDemoMode === false) {
      return db.select().from(clients).where(eq(clients.isDemo, false));
    }
    return db.select().from(clients);
  }

  async getClient(id: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client;
  }

  async createClient(client: InsertClient): Promise<Client> {
    const [created] = await db.insert(clients).values(client).returning();
    return created;
  }

  async updateClient(id: string, data: Partial<InsertClient>): Promise<Client | undefined> {
    const [updated] = await db.update(clients).set(data).where(eq(clients.id, id)).returning();
    return updated;
  }

  async deleteClient(id: string): Promise<void> {
    await db.delete(clients).where(eq(clients.id, id));
  }

  async getDiaryEntries(): Promise<DiaryEntry[]> {
    return db.select().from(diaryEntries);
  }

  async getDiaryEntriesByClient(clientId: string): Promise<DiaryEntry[]> {
    return db.select().from(diaryEntries).where(eq(diaryEntries.clientId, clientId));
  }

  async getDiaryEntry(id: string): Promise<DiaryEntry | undefined> {
    const [entry] = await db.select().from(diaryEntries).where(eq(diaryEntries.id, id));
    return entry;
  }

  async createDiaryEntry(entry: InsertDiaryEntry): Promise<DiaryEntry> {
    const [created] = await db.insert(diaryEntries).values(entry).returning();
    return created;
  }

  async updateDiaryEntry(id: string, data: Partial<InsertDiaryEntry>): Promise<DiaryEntry | undefined> {
    const [updated] = await db.update(diaryEntries).set(data).where(eq(diaryEntries.id, id)).returning();
    return updated;
  }

  async deleteDiaryEntry(id: string): Promise<void> {
    await db.delete(diaryEntries).where(eq(diaryEntries.id, id));
  }

  async computeComplianceForClient(clientId: string): Promise<number> {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const cutoff = thirtyDaysAgo.toISOString().split('T')[0];

    const entries = await db.select().from(diaryEntries).where(eq(diaryEntries.clientId, clientId));
    const recentEntries = entries.filter(e => e.date >= cutoff);
    const uniqueDays = new Set(recentEntries.map(e => e.date)).size;
    return Math.round((uniqueDays / 30) * 100);
  }

  async getProtocols(): Promise<Protocol[]> {
    return db.select().from(protocols);
  }

  async getProtocolsByClient(clientId: string): Promise<Protocol[]> {
    return db.select().from(protocols).where(eq(protocols.clientId, clientId));
  }

  async getProtocol(id: string): Promise<Protocol | undefined> {
    const [protocol] = await db.select().from(protocols).where(eq(protocols.id, id));
    return protocol;
  }

  async createProtocol(protocol: InsertProtocol): Promise<Protocol> {
    const [created] = await db.insert(protocols).values(protocol).returning();
    return created;
  }

  async updateProtocol(id: string, data: Partial<InsertProtocol>): Promise<Protocol | undefined> {
    const [updated] = await db.update(protocols).set(data).where(eq(protocols.id, id)).returning();
    return updated;
  }

  async deleteProtocol(id: string): Promise<void> {
    await db.delete(protocols).where(eq(protocols.id, id));
  }

  async getProtocolTemplates(): Promise<ProtocolTemplate[]> {
    return db.select().from(protocolTemplates);
  }

  async getProtocolTemplate(id: string): Promise<ProtocolTemplate | undefined> {
    const [template] = await db.select().from(protocolTemplates).where(eq(protocolTemplates.id, id));
    return template;
  }

  async createProtocolTemplate(template: InsertProtocolTemplate): Promise<ProtocolTemplate> {
    const [created] = await db.insert(protocolTemplates).values(template).returning();
    return created;
  }

  async deleteProtocolTemplate(id: string): Promise<void> {
    await db.delete(protocolTemplates).where(eq(protocolTemplates.id, id));
  }

  async getAppointments(): Promise<Appointment[]> {
    return db.select().from(appointments);
  }

  async getAppointmentsByClient(clientId: string): Promise<Appointment[]> {
    return db.select().from(appointments).where(eq(appointments.clientId, clientId));
  }

  async getAppointment(id: string): Promise<Appointment | undefined> {
    const [apt] = await db.select().from(appointments).where(eq(appointments.id, id));
    return apt;
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const [created] = await db.insert(appointments).values(appointment).returning();
    return created;
  }

  async updateAppointment(id: string, data: Partial<InsertAppointment>): Promise<Appointment | undefined> {
    const [updated] = await db.update(appointments).set(data).where(eq(appointments.id, id)).returning();
    return updated;
  }

  async deleteAppointment(id: string): Promise<void> {
    await db.delete(appointments).where(eq(appointments.id, id));
  }

  async getFollowUpReminders(): Promise<{ appointment: Appointment; client: Client | undefined }[]> {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const allAppointments = await db.select().from(appointments);
    const completed = allAppointments.filter(a =>
      a.status === "completed" && new Date(a.start) >= sevenDaysAgo
    );

    const allClients = await db.select().from(clients);
    const clientMap = new Map(allClients.map(c => [c.id, c]));

    return completed.map(appointment => ({
      appointment,
      client: clientMap.get(appointment.clientId),
    }));
  }

  async getLabResults(isDemoMode?: boolean): Promise<LabResult[]> {
    if (isDemoMode !== undefined) {
      const accessibleClients = await this.getClients(isDemoMode);
      const clientIds = accessibleClients.map(c => c.id);
      if (clientIds.length === 0) return [];
      return db.select().from(labResults).where(inArray(labResults.clientId, clientIds));
    }
    return db.select().from(labResults);
  }

  async getLabResultsByClient(clientId: string): Promise<LabResult[]> {
    return db.select().from(labResults).where(eq(labResults.clientId, clientId));
  }

  async createLabResult(result: InsertLabResult): Promise<LabResult> {
    const [created] = await db.insert(labResults).values(result).returning();
    return created;
  }

  async updateLabResult(id: string, data: Partial<InsertLabResult>): Promise<LabResult | undefined> {
    const [updated] = await db.update(labResults).set(data).where(eq(labResults.id, id)).returning();
    return updated;
  }

  async deleteLabResult(id: string): Promise<void> {
    await db.delete(labResults).where(eq(labResults.id, id));
  }

  async getLessons(): Promise<Lesson[]> {
    return db.select().from(lessons);
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id));
    return lesson;
  }

  async createLesson(lesson: InsertLesson): Promise<Lesson> {
    const [created] = await db.insert(lessons).values(lesson).returning();
    return created;
  }

  async updateLesson(id: string, data: Partial<InsertLesson>): Promise<Lesson | undefined> {
    const [updated] = await db.update(lessons).set(data).where(eq(lessons.id, id)).returning();
    return updated;
  }

  async deleteLesson(id: string): Promise<void> {
    await db.delete(lessons).where(eq(lessons.id, id));
  }

  async getClientNotes(clientId: string): Promise<ClientNote[]> {
    return db.select().from(clientNotes).where(eq(clientNotes.clientId, clientId));
  }

  async createClientNote(note: InsertClientNote): Promise<ClientNote> {
    const [created] = await db.insert(clientNotes).values(note).returning();
    return created;
  }

  async deleteClientNote(id: string): Promise<void> {
    await db.delete(clientNotes).where(eq(clientNotes.id, id));
  }

  async getNotifications(userId: string): Promise<Notification[]> {
    return db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(sql`${notifications.createdAt} DESC`);
  }

  async createNotification(notif: InsertNotification): Promise<Notification> {
    const [created] = await db.insert(notifications).values(notif).returning();
    return created;
  }

  async markNotificationRead(id: string): Promise<void> {
    await db.update(notifications).set({ read: true }).where(eq(notifications.id, id));
  }

  async markAllNotificationsRead(userId: string): Promise<void> {
    await db.update(notifications).set({ read: true }).where(eq(notifications.userId, userId));
  }

  async deleteNotification(id: string): Promise<void> {
    await db.delete(notifications).where(eq(notifications.id, id));
  }

  async getClientByUserId(userId: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.userId, userId));
    return client;
  }

  async getClientByEmail(email: string): Promise<Client | undefined> {
    if (!email) return undefined;
    const [client] = await db.select().from(clients).where(eq(clients.email, email));
    return client;
  }

  async linkClientToUser(clientId: string, userId: string): Promise<void> {
    await db.update(clients).set({ userId }).where(eq(clients.id, clientId));
  }

  async getSignedDocuments(userId: string): Promise<SignedDocument[]> {
    return db.select().from(signedDocuments).where(eq(signedDocuments.userId, userId));
  }

  async signDocument(userId: string, docType: string, ipAddress?: string): Promise<SignedDocument> {
    const [existing] = await db.select().from(signedDocuments)
      .where(and(eq(signedDocuments.userId, userId), eq(signedDocuments.docType, docType)));
    if (existing) return existing;
    const [created] = await db.insert(signedDocuments).values({ userId, docType, ipAddress }).returning();
    return created;
  }

  async getAppSetting(key: string): Promise<string | null> {
    const [row] = await db.select().from(appSettings).where(eq(appSettings.key, key));
    return row?.value ?? null;
  }

  async setAppSetting(key: string, value: string): Promise<void> {
    await db.insert(appSettings).values({ key, value })
      .onConflictDoUpdate({ target: appSettings.key, set: { value, updatedAt: new Date() } });
  }
}

export const storage = new DatabaseStorage();
