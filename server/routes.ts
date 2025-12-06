import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertLessonProgressSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth: Link Privy user to our database
  app.post("/api/auth/link-user", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existing = await storage.getUserByPrivyId(userData.privyId);
      if (existing) {
        return res.json(existing);
      }
      
      // Create new user
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error) {
      console.error("Error linking user:", error);
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Get user's progress
  app.get("/api/progress", async (req, res) => {
    try {
      const privyId = req.query.privyId as string;
      if (!privyId) {
        return res.status(400).json({ error: "privyId required" });
      }

      const user = await storage.getUserByPrivyId(privyId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const progress = await storage.getUserProgress(user.id);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update lesson progress
  app.post("/api/progress/:lessonId", async (req, res) => {
    try {
      const { lessonId } = req.params;
      const { privyId, completed } = req.body;

      if (!privyId) {
        return res.status(400).json({ error: "privyId required" });
      }

      const user = await storage.getUserByPrivyId(privyId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const progress = await storage.updateLessonProgress(
        user.id,
        lessonId,
        completed ?? false
      );

      res.json(progress);
    } catch (error) {
      console.error("Error updating progress:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
