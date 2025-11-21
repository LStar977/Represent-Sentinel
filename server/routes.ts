import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCaseSchema } from "@shared/schema";
import { analyzeGovernanceText } from "./lib/analysis";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Auth user endpoint
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user's selected principles
  app.post("/api/user/principles", isAuthenticated, async (req: any, res) => {
    try {
      const { principleIds } = z.object({ principleIds: z.array(z.string()) }).parse(req.body);
      const userId = req.user.claims.sub;
      const user = await storage.updateUserPrinciples(userId, principleIds);
      res.json(user);
    } catch (error) {
      console.error("Error updating principles:", error);
      res.status(500).json({ message: "Failed to update principles" });
    }
  });

  app.get("/api/cases", async (req, res) => {
    try {
      const allCases = await storage.getAllCases();
      res.json(allCases);
    } catch (error) {
      console.error("Error fetching cases:", error);
      res.status(500).json({ error: "Failed to fetch cases" });
    }
  });

  app.get("/api/cases/:caseId", async (req, res) => {
    try {
      const caseItem = await storage.getCaseByCaseId(req.params.caseId);
      if (!caseItem) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.json(caseItem);
    } catch (error) {
      console.error("Error fetching case:", error);
      res.status(500).json({ error: "Failed to fetch case" });
    }
  });

  app.post("/api/cases", async (req, res) => {
    try {
      const validatedData = insertCaseSchema.parse(req.body);
      const newCase = await storage.createCase(validatedData);
      res.status(201).json(newCase);
    } catch (error) {
      console.error("Error creating case:", error);
      res.status(400).json({ error: "Failed to create case" });
    }
  });

  app.delete("/api/cases/:caseId", async (req, res) => {
    try {
      const deleted = await storage.deleteCase(req.params.caseId);
      if (!deleted) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting case:", error);
      res.status(500).json({ error: "Failed to delete case" });
    }
  });

  const analyzeRequestSchema = z.object({
    title: z.string(),
    text: z.string(),
    issueType: z.string(),
  });

  app.post("/api/analyze", async (req, res) => {
    try {
      const validatedData = analyzeRequestSchema.parse(req.body);
      const analysis = await analyzeGovernanceText(validatedData);
      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing text:", error);
      res.status(500).json({ error: "Failed to analyze text" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
