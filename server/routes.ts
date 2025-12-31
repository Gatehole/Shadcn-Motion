import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/newsletter", async (req, res) => {
    try {
      const result = insertNewsletterSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid email address",
          details: result.error.flatten()
        });
      }

      const existingSubscriber = await storage.getNewsletterByEmail(result.data.email);
      if (existingSubscriber) {
        return res.status(409).json({ 
          error: "Email already subscribed" 
        });
      }

      const subscriber = await storage.createNewsletterSubscriber(result.data);
      return res.status(201).json({ 
        message: "Successfully subscribed",
        subscriber: { email: subscriber.email }
      });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      return res.status(500).json({ 
        error: "Failed to subscribe" 
      });
    }
  });

  return httpServer;
}
