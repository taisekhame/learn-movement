import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import { eq, and } from "drizzle-orm";
import * as schema from "@shared/schema";
import type { User, InsertUser, LessonProgress, InsertLessonProgress } from "@shared/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool, { schema });

export interface IStorage {
  // User methods
  getUserByPrivyId(privyId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Progress methods
  getUserProgress(userId: string): Promise<LessonProgress[]>;
  getLessonProgress(userId: string, lessonId: string): Promise<LessonProgress | undefined>;
  updateLessonProgress(userId: string, lessonId: string, completed: boolean): Promise<LessonProgress>;
}

export class DatabaseStorage implements IStorage {
  async getUserByPrivyId(privyId: string): Promise<User | undefined> {
    const result = await db.select().from(schema.users).where(eq(schema.users.privyId, privyId)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(schema.users).values(insertUser).returning();
    return result[0];
  }

  async getUserProgress(userId: string): Promise<LessonProgress[]> {
    return db.select().from(schema.lessonProgress).where(eq(schema.lessonProgress.userId, userId));
  }

  async getLessonProgress(userId: string, lessonId: string): Promise<LessonProgress | undefined> {
    const result = await db
      .select()
      .from(schema.lessonProgress)
      .where(
        and(
          eq(schema.lessonProgress.userId, userId),
          eq(schema.lessonProgress.lessonId, lessonId)
        )
      )
      .limit(1);
    return result[0];
  }

  async updateLessonProgress(userId: string, lessonId: string, completed: boolean): Promise<LessonProgress> {
    const existing = await this.getLessonProgress(userId, lessonId);

    if (existing) {
      const result = await db
        .update(schema.lessonProgress)
        .set({ completed, lastAccessedAt: new Date() })
        .where(eq(schema.lessonProgress.id, existing.id))
        .returning();
      return result[0];
    } else {
      const result = await db
        .insert(schema.lessonProgress)
        .values({ userId, lessonId, completed })
        .returning();
      return result[0];
    }
  }
}

export const storage = new DatabaseStorage();
