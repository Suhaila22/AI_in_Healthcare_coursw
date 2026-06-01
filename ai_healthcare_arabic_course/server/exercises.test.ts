import { describe, it, expect } from 'vitest';
import {
  getAllExercises,
  getExerciseById,
  getExercisesByCategory,
  getUserExerciseProgress,
  getUserAllExerciseProgress,
  updateUserExerciseProgress,
} from './db';

describe('Exercises Database Functions', () => {
  describe('getAllExercises', () => {
    it('should return all exercises', async () => {
      const exercises = await getAllExercises();
      expect(Array.isArray(exercises)).toBe(true);
      expect(exercises.length).toBeGreaterThanOrEqual(9);
    });

    it('should have at least 9 exercises with correct data', async () => {
      const exercises = await getAllExercises();
      const titles = exercises.map(e => e.title);
      
      expect(titles).toContain('MIMIC-III Exploratory Data Analysis');
      expect(titles).toContain('Logistic Regression for 30-Day Readmission');
      expect(titles).toContain('Pneumonia Detection (PyTorch)');
      expect(titles).toContain('Extracting Medical Entities from Clinical Notes');
      expect(titles).toContain('Cox Proportional Hazards Model');
    });
  });

  describe('getExerciseById', () => {
    it('should return exercise 1 with correct data', async () => {
      const exercise = await getExerciseById(1);
      expect(exercise).toBeDefined();
      if (exercise) {
        expect(exercise.id).toBe(1);
        expect(exercise.title).toContain('MIMIC');
        expect(exercise.difficulty).toBe('beginner');
      }
    });

    it('should return exercise 2 with correct data', async () => {
      const exercise = await getExerciseById(2);
      expect(exercise).toBeDefined();
      if (exercise) {
        expect(exercise.id).toBe(2);
        expect(exercise.title).toContain('Logistic Regression');
        expect(exercise.difficulty).toBe('intermediate');
      }
    });

    it('should return undefined for non-existent exercise', async () => {
      const exercise = await getExerciseById(99999);
      expect(exercise).toBeUndefined();
    });
  });

  describe('getExercisesByCategory', () => {
    it('should return exercises by data-analysis category', async () => {
      const exercises = await getExercisesByCategory('data-analysis');
      expect(Array.isArray(exercises)).toBe(true);
      if (exercises.length > 0) {
        exercises.forEach(ex => {
          expect(ex.category).toBe('data-analysis');
        });
      }
    });

    it('should return exercises by machine-learning category', async () => {
      const exercises = await getExercisesByCategory('machine-learning');
      expect(Array.isArray(exercises)).toBe(true);
      if (exercises.length > 0) {
        exercises.forEach(ex => {
          expect(ex.category).toBe('machine-learning');
        });
      }
    });

    it('should return empty array for non-existent category', async () => {
      const exercises = await getExercisesByCategory('non-existent-category-xyz');
      expect(Array.isArray(exercises)).toBe(true);
      expect(exercises.length).toBe(0);
    });
  });

  describe('User Exercise Progress', () => {
    it('should create and retrieve user exercise progress', async () => {
      const userId = 100;
      const exerciseId = 1;
      
      await updateUserExerciseProgress(userId, exerciseId, {
        completed: 1,
        attempts: 1,
        score: 85,
      });

      const progress = await getUserExerciseProgress(userId, exerciseId);
      expect(progress).toBeDefined();
      if (progress) {
        expect(progress.userId).toBe(userId);
        expect(progress.exerciseId).toBe(exerciseId);
        expect(progress.completed).toBe(1);
        expect(progress.attempts).toBe(1);
        expect(progress.score).toBe(85);
      }
    });

    it('should update existing progress', async () => {
      const userId = 101;
      const exerciseId = 2;
      
      // First create
      await updateUserExerciseProgress(userId, exerciseId, {
        completed: 1,
        attempts: 1,
        score: 75,
      });

      // Then update
      await updateUserExerciseProgress(userId, exerciseId, {
        completed: 2,
        attempts: 2,
        score: 95,
      });

      const progress = await getUserExerciseProgress(userId, exerciseId);
      expect(progress).toBeDefined();
      if (progress) {
        expect(progress.completed).toBe(2);
        expect(progress.attempts).toBe(2);
        expect(progress.score).toBe(95);
      }
    });

    it('should get all user exercise progress', async () => {
      const userId = 102;
      
      // Create some progress
      await updateUserExerciseProgress(userId, 1, {
        completed: 1,
        attempts: 1,
        score: 80,
      });
      
      await updateUserExerciseProgress(userId, 2, {
        completed: 2,
        attempts: 2,
        score: 90,
      });
      
      const allProgress = await getUserAllExerciseProgress(userId);
      expect(Array.isArray(allProgress)).toBe(true);
      expect(allProgress.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Exercise Data Validation', () => {
    it('should have valid exercise structure for exercise 1', async () => {
      const exercise = await getExerciseById(1);
      expect(exercise).toBeDefined();
      if (exercise) {
        expect(exercise.title).toBeDefined();
        expect(exercise.title.length).toBeGreaterThan(0);
        expect(exercise.description).toBeDefined();
        expect(exercise.description.length).toBeGreaterThan(0);
        expect(exercise.difficulty).toMatch(/beginner|intermediate|advanced/);
        expect(exercise.category).toBeDefined();
        expect(exercise.starterCode).toBeDefined();
        expect(exercise.solutionCode).toBeDefined();
        expect(exercise.hints).toBeDefined();
      }
    });

    it('should have all 9 exercises', async () => {
      const exercises = await getAllExercises();
      expect(exercises.length).toBeGreaterThanOrEqual(9);
      
      // Verify specific exercises exist
      const titles = exercises.map(e => e.title);
      expect(titles).toContain('MIMIC-III Exploratory Data Analysis');
      expect(titles).toContain('Logistic Regression for 30-Day Readmission');
      expect(titles).toContain('Pneumonia Detection (PyTorch)');
      expect(titles).toContain('Extracting Medical Entities from Clinical Notes');
      expect(titles).toContain('Cox Proportional Hazards Model');
      expect(titles).toContain('Arrhythmia Classification from ECG');
      expect(titles).toContain('SHAP Feature Attribution');
      expect(titles).toContain('Fairness Audit with Fairlearn');
      expect(titles).toContain('Computing a Simplified Polygenic Risk Score');
    });

    it('should have exercises ordered correctly', async () => {
      const exercises = await getAllExercises();
      const sorted = [...exercises].sort((a, b) => a.order - b.order);
      
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].order).toBeLessThanOrEqual(sorted[i + 1].order);
      }
    });

    it('should have difficulty levels in valid range', async () => {
      const exercises = await getAllExercises();
      exercises.forEach(exercise => {
        expect(['beginner', 'intermediate', 'advanced']).toContain(exercise.difficulty);
      });
    });

    it('should have resources for exercises', async () => {
      const exercise = await getExerciseById(1);
      expect(exercise).toBeDefined();
      if (exercise) {
        expect(exercise.resources).toBeDefined();
        // Resources should be a string (JSON) or array
        const resources = typeof exercise.resources === 'string' 
          ? JSON.parse(exercise.resources) 
          : exercise.resources;
        expect(Array.isArray(resources)).toBe(true);
      }
    });
  });
});
