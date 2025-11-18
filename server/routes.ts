import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/medications", async (req, res) => {
    try {
      const query = req.query.q as string | undefined;
      
      if (query) {
        const medications = await storage.searchMedications(query);
        res.json(medications);
      } else {
        const medications = await storage.getAllMedications();
        res.json(medications);
      }
    } catch (error) {
      console.error("Error fetching medications:", error);
      res.status(500).json({ error: "Failed to fetch medications" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
