import { useState, useEffect, useCallback } from 'react';

export interface CourseProgress {
  completedModules: string[];
  completedQuizzes: Record<string, { score: number; total: number; passed: boolean }>;
  currentModule: string | null;
  currentLesson: string | null;
  preAssessmentDone: boolean;
  preAssessmentScore: number;
  finalAssessmentDone: boolean;
  finalAssessmentScore: number;
  studentName: string;
  startDate: string | null;
  completionDate: string | null;
  totalProgress: number;
}

const STORAGE_KEY = 'ai_healthcare_course_progress';

const defaultProgress: CourseProgress = {
  completedModules: [],
  completedQuizzes: {},
  currentModule: null,
  currentLesson: null,
  preAssessmentDone: false,
  preAssessmentScore: 0,
  finalAssessmentDone: false,
  finalAssessmentScore: 0,
  studentName: '',
  startDate: null,
  completionDate: null,
  totalProgress: 0,
};

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultProgress, ...JSON.parse(saved) };
      }
    } catch {}
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  const completeModule = useCallback((moduleId: string) => {
    setProgress(prev => {
      const completed = prev.completedModules.includes(moduleId)
        ? prev.completedModules
        : [...prev.completedModules, moduleId];
      const totalProgress = Math.round((completed.length / 11) * 100);
      const completionDate = totalProgress === 100 ? new Date().toISOString() : prev.completionDate;
      return { ...prev, completedModules: completed, totalProgress, completionDate };
    });
  }, []);

  const completeQuiz = useCallback((moduleId: string, score: number, total: number) => {
    const passed = (score / total) >= 0.7;
    setProgress(prev => ({
      ...prev,
      completedQuizzes: {
        ...prev.completedQuizzes,
        [moduleId]: { score, total, passed }
      }
    }));
    if (passed) completeModule(moduleId);
  }, [completeModule]);

  const setCurrentModule = useCallback((moduleId: string | null) => {
    setProgress(prev => {
      const updates: Partial<CourseProgress> = { currentModule: moduleId };
      if (moduleId && !prev.startDate) {
        updates.startDate = new Date().toISOString();
      }
      return { ...prev, ...updates };
    });
  }, []);

  const setCurrentLesson = useCallback((lessonId: string | null) => {
    setProgress(prev => ({ ...prev, currentLesson: lessonId }));
  }, []);

  const setStudentName = useCallback((name: string) => {
    setProgress(prev => ({ ...prev, studentName: name }));
  }, []);

  const completePreAssessment = useCallback((score: number) => {
    setProgress(prev => ({ ...prev, preAssessmentDone: true, preAssessmentScore: score }));
  }, []);

  const completeFinalAssessment = useCallback((score: number) => {
    setProgress(prev => ({
      ...prev,
      finalAssessmentDone: true,
      finalAssessmentScore: score,
      completionDate: new Date().toISOString()
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const isModuleCompleted = useCallback((moduleId: string) => {
    return progress.completedModules.includes(moduleId);
  }, [progress.completedModules]);

  const getQuizResult = useCallback((moduleId: string) => {
    return progress.completedQuizzes[moduleId] || null;
  }, [progress.completedQuizzes]);

  return {
    progress,
    completeModule,
    completeQuiz,
    setCurrentModule,
    setCurrentLesson,
    setStudentName,
    completePreAssessment,
    completeFinalAssessment,
    resetProgress,
    isModuleCompleted,
    getQuizResult,
  };
}
