import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Sessions table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table with Replit Auth fields
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  selectedPrinciples: text("selected_principles").array().notNull().default(sql`ARRAY[]::text[]`),
  isAdmin: text("is_admin").default("false"),
  isPaid: text("is_paid").default("false"),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Settings table for admin payment configuration
export const paymentSettings = pgTable("payment_settings", {
  id: serial("id").primaryKey(),
  paymentsEnabled: text("payments_enabled").default("false"),
  monthlyPrice: text("monthly_price").default("0"), // Stored as string to handle decimals
  analysisLimit: serial("analysis_limit").default(0), // 0 = unlimited
  oneTimePrice: text("one_time_price").default("0"), // One-time payment price
  oneTimeAnalysisCount: serial("one_time_analysis_count").default(100), // Number of analyses for one-time purchase
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const cases = pgTable("cases", {
  id: serial("id").primaryKey(),
  caseId: text("case_id").notNull().unique(),
  userId: text("user_id").notNull(),
  title: text("title").notNull(),
  issueType: text("issue_type").notNull(),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  overallVerdict: text("overall_verdict").notNull(),
  text: text("text").notNull(),
  analysis: jsonb("analysis").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCaseSchema = createInsertSchema(cases).omit({
  id: true,
  createdAt: true,
});

export type InsertCase = z.infer<typeof insertCaseSchema>;
export type Case = typeof cases.$inferSelect;
