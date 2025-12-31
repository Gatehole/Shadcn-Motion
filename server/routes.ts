import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsletterSchema, signupSchema, loginSchema } from "@shared/schema";

declare module "express-session" {
  interface SessionData {
    userId: string;
    zkId: string;
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const result = signupSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: result.error.flatten()
        });
      }

      const user = await storage.createUser(result.data.password);
      
      req.session.userId = user.id;
      req.session.zkId = user.zkId;
      
      return res.status(201).json({ 
        message: "Account created successfully",
        zkId: user.zkId
      });
    } catch (error) {
      console.error("Signup error:", error);
      return res.status(500).json({ 
        error: "Failed to create account" 
      });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const result = loginSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: result.error.flatten()
        });
      }

      const user = await storage.getUserByZkId(result.data.zkId);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid ZK ID or password" });
      }

      const isValid = await storage.verifyPassword(result.data.password, user.password);
      
      if (!isValid) {
        return res.status(401).json({ error: "Invalid ZK ID or password" });
      }

      req.session.userId = user.id;
      req.session.zkId = user.zkId;
      
      return res.status(200).json({ 
        message: "Login successful",
        zkId: user.zkId
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ 
        error: "Failed to login" 
      });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.clearCookie("connect.sid");
      return res.status(200).json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    return res.status(200).json({ 
      userId: req.session.userId,
      zkId: req.session.zkId
    });
  });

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
