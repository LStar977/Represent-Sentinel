import { type User, type UpsertUser, type Case, type InsertCase, cases, users } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserPrinciples(userId: string, principleIds: string[]): Promise<User | undefined>;
  
  getAllCases(): Promise<Case[]>;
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

  async getAllCases(): Promise<Case[]> {
    const result = await db.select().from(cases).orderBy(desc(cases.createdAt));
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
