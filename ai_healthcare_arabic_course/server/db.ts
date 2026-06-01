import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, exercises, userExerciseProgress } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get all exercises
 */
export async function getAllExercises() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(exercises).orderBy(exercises.order);
}

/**
 * Get exercise by ID
 */
export async function getExerciseById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(exercises).where(eq(exercises.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get exercises by category
 */
export async function getExercisesByCategory(category: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(exercises)
    .where(eq(exercises.category, category))
    .orderBy(exercises.order);
}

/**
 * Get user's exercise progress
 */
export async function getUserExerciseProgress(userId: number, exerciseId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(userExerciseProgress)
    .where(and(eq(userExerciseProgress.userId, userId), eq(userExerciseProgress.exerciseId, exerciseId)))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get all user's exercise progress
 */
export async function getUserAllExerciseProgress(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userExerciseProgress).where(eq(userExerciseProgress.userId, userId));
}

/**
 * Update or create user exercise progress
 */
export async function updateUserExerciseProgress(
  userId: number,
  exerciseId: number,
  data: {
    completed?: number;
    attempts?: number;
    lastAttemptCode?: string;
    score?: number;
    completedAt?: Date;
  }
) {
  const db = await getDb();
  if (!db) return;

  const existing = await getUserExerciseProgress(userId, exerciseId);

  if (existing) {
    return db
      .update(userExerciseProgress)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(userExerciseProgress.userId, userId),
          eq(userExerciseProgress.exerciseId, exerciseId)
        )
      );
  } else {
    return db.insert(userExerciseProgress).values({
      userId,
      exerciseId,
      ...data,
    });
  }
}


