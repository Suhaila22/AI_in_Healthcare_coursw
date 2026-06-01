/**
 * Seed exercises into the database
 * Run with: pnpm tsx server/seed-exercises.ts
 */

import { getDb } from "./db";
import { exercises } from "../drizzle/schema";
import { pythonExercises } from "../shared/pythonExercises";

async function seedExercises() {
  try {
    console.log("🌱 Starting exercise seed...");

    const db = await getDb();
    if (!db) {
      throw new Error("Database connection failed");
    }

    // Insert exercises
    console.log("📝 Inserting exercises...");
    for (const exercise of pythonExercises) {
      try {
        await db.insert(exercises).values({
          title: exercise.title,
          description: exercise.description,
          difficulty: exercise.difficulty,
          category: exercise.category,
          starterCode: exercise.starterCode,
          solutionCode: exercise.solutionCode,
          testCode: exercise.testCode,
          expectedOutput: exercise.expectedOutput,
          hints: JSON.stringify(exercise.hints),
          resources: JSON.stringify(exercise.resources),
          order: exercise.order,
        });
        console.log(`✅ Inserted: ${exercise.title}`);
      } catch (error) {
        console.warn(`⚠️  Skipped (may already exist): ${exercise.title}`);
      }
    }

    console.log("✨ Exercise seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seedExercises();
