import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull().default("specialist"),
  avatar: text("avatar"),
  specialization: text("specialization"),
  phone: text("phone"),
  contacts: text("contacts"),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const clients = pgTable("clients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  age: integer("age"),
  gender: text("gender"),
  status: text("status").notNull().default("new"),
  crmStage: text("crm_stage"),
  lastVisit: text("last_visit"),
  compliance: integer("compliance").notNull().default(0),
  diagnosis: text("diagnosis").array().notNull().default(sql`'{}'::text[]`),
  avatar: text("avatar"),
  accessibleLessons: text("accessible_lessons").array().notNull().default(sql`'{}'::text[]`),
  isDemo: boolean("is_demo").notNull().default(false),
});

export const insertClientSchema = createInsertSchema(clients).omit({ id: true });
export type InsertClient = z.infer<typeof insertClientSchema>;
export type Client = typeof clients.$inferSelect;

export const diaryEntries = pgTable("diary_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  clientName: text("client_name").notNull(),
  date: text("date").notNull(),
  breakfast: text("breakfast").notNull().default(""),
  lunch: text("lunch").notNull().default(""),
  dinner: text("dinner").notNull().default(""),
  drinks: text("drinks").notNull().default(""),
  snacks: text("snacks").notNull().default(""),
  comments: text("comments").notNull().default(""),
  symptoms: text("symptoms").array().notNull().default(sql`'{}'::text[]`),
  createdAt: timestamp("created_at").defaultNow(),
  specialistAnalysis: text("specialist_analysis"),
  aiAnalysis: text("ai_analysis"),
  mealPhotos: jsonb("meal_photos").$type<{ mealType: string; url: string }[]>().default([]),
  portionWeights: jsonb("portion_weights").$type<{ mealType: string; weight: string }[]>().default([]),
});

export const insertDiaryEntrySchema = createInsertSchema(diaryEntries).omit({ id: true, createdAt: true });
export type InsertDiaryEntry = z.infer<typeof insertDiaryEntrySchema>;
export type DiaryEntry = typeof diaryEntries.$inferSelect;

export const protocols = pgTable("protocols", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  title: text("title").notNull(),
  status: text("status").notNull().default("draft"),
  createdAt: text("created_at"),
  updatedAt: text("updated_at"),
  items: jsonb("items").$type<{
    id: string;
    type: string;
    name: string;
    dosage?: string;
    frequency?: string;
    duration?: string;
    notes?: string;
  }[]>().default([]),
});

export const insertProtocolSchema = createInsertSchema(protocols).omit({ id: true });
export type InsertProtocol = z.infer<typeof insertProtocolSchema>;
export type Protocol = typeof protocols.$inferSelect;

export const protocolTemplates = pgTable("protocol_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  items: jsonb("items").$type<{
    id: string;
    type: string;
    name: string;
    dosage?: string;
    frequency?: string;
    duration?: string;
    notes?: string;
  }[]>().default([]),
});

export const insertProtocolTemplateSchema = createInsertSchema(protocolTemplates).omit({ id: true, createdAt: true });
export type InsertProtocolTemplate = z.infer<typeof insertProtocolTemplateSchema>;
export type ProtocolTemplate = typeof protocolTemplates.$inferSelect;

export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  start: timestamp("start").notNull(),
  end: timestamp("end_time").notNull(),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  price: integer("price"),
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true });
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;

export const labResults = pgTable("lab_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  date: text("date").notNull(),
  name: text("name").notNull(),
  status: text("status").notNull().default("pending"),
  url: text("url").notNull(),
  biomarkerValues: jsonb("biomarker_values").$type<{
    name: string;
    value: number;
    unit: string;
    normalMin?: number;
    normalMax?: number;
  }[]>().default([]),
});

export const insertLabResultSchema = createInsertSchema(labResults).omit({ id: true });
export type InsertLabResult = z.infer<typeof insertLabResultSchema>;
export type LabResult = typeof labResults.$inferSelect;

export const lessons = pgTable("lessons", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  category: text("category").notNull(),
  content: text("content").notNull().default(""),
  videoUrl: text("video_url"),
  audioUrl: text("audio_url"),
  files: jsonb("files").$type<{ name: string; url: string }[]>().default([]),
});

export const insertLessonSchema = createInsertSchema(lessons).omit({ id: true });
export type InsertLesson = z.infer<typeof insertLessonSchema>;
export type Lesson = typeof lessons.$inferSelect;

export const clientNotes = pgTable("client_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  type: text("type").notNull().default("public"),
  text: text("text").notNull(),
  date: text("date").notNull(),
  author: text("author").notNull(),
});

export const insertClientNoteSchema = createInsertSchema(clientNotes).omit({ id: true });
export type InsertClientNote = z.infer<typeof insertClientNoteSchema>;
export type ClientNote = typeof clientNotes.$inferSelect;

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  type: text("type").notNull().default("info"),
  title: text("title").notNull(),
  message: text("message").notNull(),
  read: boolean("read").notNull().default(false),
  link: text("link"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;

export const signedDocuments = pgTable("signed_documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  docType: text("doc_type").notNull(),
  signedAt: timestamp("signed_at").defaultNow(),
  ipAddress: text("ip_address"),
});

export const insertSignedDocumentSchema = createInsertSchema(signedDocuments).omit({ id: true, signedAt: true });
export type InsertSignedDocument = z.infer<typeof insertSignedDocumentSchema>;
export type SignedDocument = typeof signedDocuments.$inferSelect;

export const appSettings = pgTable("app_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type AppSetting = typeof appSettings.$inferSelect;

export * from "./models/chat";
