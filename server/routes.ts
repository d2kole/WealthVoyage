import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Simple health check for MVP
  app.get('/api/health', async (req, res) => {
    const health = await storage.getHealth();
    res.json(health);
  });

  const httpServer = createServer(app);
  return httpServer;
}
