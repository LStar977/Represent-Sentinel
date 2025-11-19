import { type User, type InsertUser, type Case, type InsertCase, cases } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCases(): Promise<Case[]>;
  getCaseByCaseId(caseId: string): Promise<Case | undefined>;
  createCase(caseData: InsertCase): Promise<Case>;
  deleteCase(caseId: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    return undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    throw new Error("Not implemented");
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
