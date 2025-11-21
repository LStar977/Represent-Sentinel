import { type User, type UpsertUser, type Case, type InsertCase, cases, users, paymentSettings } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserPrinciples(userId: string, principleIds: string[]): Promise<User | undefined>;
  updateUserStripeInfo(userId: string, stripeCustomerId: string, stripeSubscriptionId: string): Promise<User | undefined>;
  setUserPaid(userId: string, isPaid: boolean): Promise<User | undefined>;
  
  getPaymentSettings(): Promise<any>;
  updatePaymentSettings(paymentsEnabled: boolean, monthlyPrice: string, analysisLimit: number, oneTimePrice?: string, oneTimeAnalysisCount?: number): Promise<any>;
  
  getCasesByUserId(userId: string): Promise<Case[]>;
  getCaseByCaseId(caseId: string): Promise<Case | undefined>;
  createCase(caseData: InsertCase): Promise<Case>;
  deleteCase(caseId: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const result = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result[0];
  }

  async updateUserPrinciples(userId: string, principleIds: string[]): Promise<User | undefined> {
    const result = await db
      .update(users)
      .set({ selectedPrinciples: principleIds, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  }

  async updateUserStripeInfo(userId: string, stripeCustomerId: string, stripeSubscriptionId: string): Promise<User | undefined> {
    const result = await db
      .update(users)
      .set({ stripeCustomerId, stripeSubscriptionId, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  }

  async setUserPaid(userId: string, isPaid: boolean): Promise<User | undefined> {
    const result = await db
      .update(users)
      .set({ isPaid: isPaid ? "true" : "false", updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  }

  async hasAdmin(): Promise<boolean> {
    const result = await db.select().from(users).where(eq(users.isAdmin, "true")).limit(1);
    return result.length > 0;
  }

  async setUserAsAdmin(userId: string): Promise<User | undefined> {
    const result = await db
      .update(users)
      .set({ isAdmin: "true", updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async getAllUsers(): Promise<User[]> {
    const result = await db.select().from(users).orderBy(users.createdAt);
    return result;
  }

  async getCasesCount(): Promise<number> {
    const result = await db.select({ count: cases.id }).from(cases);
    return result.length;
  }

  async getPaymentSettings(): Promise<any> {
    const result = await db.select().from(paymentSettings).limit(1);
    return result[0] || null;
  }

  async updatePaymentSettings(paymentsEnabled: boolean, monthlyPrice: string, analysisLimit: number, oneTimePrice?: string, oneTimeAnalysisCount?: number): Promise<any> {
    const existing = await this.getPaymentSettings();
    const updateData: any = { 
      paymentsEnabled: paymentsEnabled ? "true" : "false", 
      monthlyPrice, 
      analysisLimit, 
      updatedAt: new Date() 
    };
    if (oneTimePrice !== undefined) updateData.oneTimePrice = oneTimePrice;
    if (oneTimeAnalysisCount !== undefined) updateData.oneTimeAnalysisCount = oneTimeAnalysisCount;

    if (existing) {
      const result = await db
        .update(paymentSettings)
        .set(updateData)
        .where(eq(paymentSettings.id, existing.id))
        .returning();
      return result[0];
    } else {
      const result = await db
        .insert(paymentSettings)
        .values({ paymentsEnabled: paymentsEnabled ? "true" : "false", monthlyPrice, analysisLimit, oneTimePrice, oneTimeAnalysisCount })
        .returning();
      return result[0];
    }
  }

  async getCasesByUserId(userId: string): Promise<Case[]> {
    const result = await db.select().from(cases).where(eq(cases.userId, userId)).orderBy(desc(cases.createdAt));
    return result;
  }

  async getCaseByCaseId(caseId: string): Promise<Case | undefined> {
    const result = await db.select().from(cases).where(eq(cases.caseId, caseId)).limit(1);
    return result[0];
  }

  async createCase(caseData: InsertCase): Promise<Case> {
    const result = await db.insert(cases).values(caseData).returning();
    return result[0];
  }

  async deleteCase(caseId: string): Promise<boolean> {
    const result = await db.delete(cases).where(eq(cases.caseId, caseId)).returning();
    return result.length > 0;
  }
}

export const storage = new DbStorage();
