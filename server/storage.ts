import { type User, type InsertUser, type NewsletterSubscriber, type InsertNewsletter, users, newsletterSubscribers } from "@shared/schema";
import { randomBytes } from "crypto";
import { db } from "./db";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByZkId(zkId: string): Promise<User | undefined>;
  createUser(password: string): Promise<User>;
  verifyPassword(password: string, hash: string): Promise<boolean>;
  getNewsletterByEmail(email: string): Promise<NewsletterSubscriber | undefined>;
  createNewsletterSubscriber(data: InsertNewsletter): Promise<NewsletterSubscriber>;
}

function generateZkId(): string {
  return `zk_${randomBytes(16).toString("hex")}`;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByZkId(zkId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.zkId, zkId));
    return user;
  }

  async createUser(password: string): Promise<User> {
    const zkId = generateZkId();
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [user] = await db.insert(users).values({
      zkId,
      password: hashedPassword,
    }).returning();
    
    return user;
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async getNewsletterByEmail(email: string): Promise<NewsletterSubscriber | undefined> {
    const [subscriber] = await db.select().from(newsletterSubscribers).where(eq(newsletterSubscribers.email, email));
    return subscriber;
  }

  async createNewsletterSubscriber(data: InsertNewsletter): Promise<NewsletterSubscriber> {
    const [subscriber] = await db.insert(newsletterSubscribers).values(data).returning();
    return subscriber;
  }
}

export const storage = new DatabaseStorage();
