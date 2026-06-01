/**
 * Design Philosophy: "الأكاديمية الطبية الحديثة"
 * - Deep medical blue (#1e3a5f) as primary, emerald green for progress, amber for highlights
 * - Tajawal for headings, Cairo for body text — full RTL support
 * - Asymmetric sidebar layout inspired by Coursera/LinkedIn Learning
 * - Smooth entrance animations, flip cards, accordion, quiz engine
 */

import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useCourseProgress } from '@/hooks/useCourseProgress';
import { courseData } from '@/lib/courseData';
import type { Module, Lesson } from '@/lib/courseData';
import QuizEngine from '@/components/QuizEngine';
import LessonContent from '@/components/LessonContent';
import Certificate from '@/components/Certificate';
import PreAssessment from '@/components/PreAssessment';
import CourseStats from '@/components/CourseStats';
import FinalAssessment from '@/components/FinalAssessment';
import {
  BookOpen, Award, Clock, ChevronLeft,
  CheckCircle, Play, Lock, Star, BarChart2, Target,
  Home as HomeIcon, FileText, Code
} from 'lucide-react';

const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663719349233/nud9xcjxYqhSXCtM4vpZRm/hero_ai_healthcare-VJW8TqPZcco6s2SV3FbUyc.webp';

type View = 'landing' | 'dashboard' | 'module' | 'lesson' | 'quiz' | 'certificate';

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const {
    progress,
    completeModule,
    completeQuiz,
    setCurrentModule,
    setStudentName,
    isModuleCompleted,
    getQuizResult,
    completePreAssessment,
    completeFinalAssessment,
  } = useCourseProgress();

  const [view, setView] = useState<View>('landing');
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [showNameModal, setShowNameModal] = useState(false);
  const [showPreAssessment, setShowPreAssessment] = useState(false);
  const [showFinalAssessment, setShowFinalAssessment] = useState(false);

  useEffect(() => {
    if (progress.studentName) setNameInput(progress.studentName);
  }, [progress.studentName]);

  const handleStartCourse = () => {
    if (!progress.studentName) {
      setShowNameModal(true);
    } else {
      setView('dashboard');
    }
  };

  const handleNameSubmit = () => {
    if (nameInput.trim()) {
      setStudentName(nameInput.trim());
      setShowNameModal(false);
      if (!progress.preAssessmentDone) {
        setShowPreAssessment(true);
      } else {
        setView('dashboard');
      }
    }
  };

  const handlePreAssessmentComplete = (score: number) => {
    completePreAssessment(score);
    setShowPreAssessment(false);
    setView('dashboard');
  };

  const handleFinalAssessmentComplete = (score: number) => {
    completeFinalAssessment(score);
    setShowFinalAssessment(false);
    setShowCertificate(true);
  };

  const handleOpenModule = (mod: Module) => {
    setActiveModule(mod);
    setCurrentModule(mod.id);
    setView('module');
    setSidebarOpen(false);
  };

  const handleOpenLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setView('lesson');
  };

  const handleOpenQuiz = () => {
    setView('quiz');
  };

  const handleQuizComplete = (score: number, total: number) => {
    if (activeModule) {
      completeQuiz(activeModule.id, score, total);
    }
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setActiveModule(null);
    setActiveLesson(null);
  };

  const handleBackToModule = () => {
    setView('module');
    setActiveLesson(null);
  };

  const completedCount = progress.completedModules.length;
  const totalModules = courseData.modules.length;
  const progressPct = Math.round((completedCount / totalModules) * 100);

  // ─── LANDING PAGE ───────────────────────────────────────────────────────────
  if (view === 'landing') {
    return (
      <div className="min-h-screen" dir="rtl" style={{ background: '#f8fafc' }}>
        {/* Name Modal */}
        {showNameModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-scale-in">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4 text-3xl">🎓</div>
                <h2 className="text-2xl font-black" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>مرحباً بك في الدورة</h2>
                <p className="text-gray-500 mt-2" style={{ fontFamily: 'Cairo' }}>أدخل اسمك لتظهر على شهادتك</p>
              </div>
              <input
                type="text"
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleNameSubmit()}
                placeholder="الاسم الكامل"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg mb-4 focus:border-blue-500 focus:outline-none transition-colors"
                style={{ fontFamily: 'Cairo', textAlign: 'right' }}
                autoFocus
              />
              <button
                onClick={handleNameSubmit}
                disabled={!nameInput.trim()}
                className="w-full py-3 rounded-xl text-white font-bold text-lg transition-all disabled:opacity-40"
                style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
              >
                ابدأ الدورة
              </button>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <div className="relative overflow-hidden" style={{ minHeight: '100vh' }}>
          {/* Background */}
          <div className="absolute inset-0">
            <img src={HERO_IMAGE} alt="AI Healthcare" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(30,58,95,0.92) 0%, rgba(16,185,129,0.3) 100%)' }} />
          </div>

          {/* Nav */}
          <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">🏥</div>
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Tajawal' }}>AI Healthcare Academy</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/exercises"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all text-sm"
                style={{ fontFamily: 'Cairo' }}
              >
                <Code size={16} />
                تمارين بايثون
              </a>
              {progress.studentName && (
                <button
                  onClick={() => setView('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all text-sm"
                  style={{ fontFamily: 'Cairo' }}
                >
                  <BarChart2 size={16} />
                  لوحة التحكم
                </button>
              )}
            </div>
          </nav>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-2 mb-4">
                  <span className="badge" style={{ background: 'rgba(16,185,129,0.2)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,0.3)', fontFamily: 'Cairo' }}>
                    ⭐ دورة متقدمة
                  </span>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)', fontFamily: 'Cairo' }}>
                    11 وحدة تعليمية
                  </span>
                </div>

                <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4" style={{ fontFamily: 'Tajawal' }}>
                  الذكاء الاصطناعي
                  <br />
                  <span style={{ color: '#6ee7b7' }}>في الرعاية الصحية</span>
                </h1>

                <p className="text-xl text-white/80 mb-8 leading-relaxed" style={{ fontFamily: 'Cairo' }}>
                  {courseData.subtitle}
                </p>

                <div className="flex flex-wrap gap-6 mb-8 text-white/70 text-sm" style={{ fontFamily: 'Cairo' }}>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-green-400" />
                    <span>{courseData.totalDuration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-green-400" />
                    <span>{totalModules} وحدة تعليمية</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-green-400" />
                    <span>{courseData.level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={16} className="text-green-400" />
                    <span>شهادة إتمام</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-green-400 flex items-center justify-center text-white font-bold text-sm">د</div>
                  <div>
                    <p className="text-white font-semibold" style={{ fontFamily: 'Tajawal' }}>{courseData.author}</p>
                    <p className="text-white/60 text-sm" style={{ fontFamily: 'Cairo' }}>مؤلفة الكتاب والمحتوى التعليمي</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={handleStartCourse}
                    className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-lg transition-all hover:scale-105 active:scale-95"
                    style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 8px 32px rgba(16,185,129,0.4)' }}
                  >
                    <Play size={20} className="group-hover:translate-x-1 transition-transform" />
                    {progress.studentName ? 'متابعة الدورة' : 'ابدأ الدورة مجاناً'}
                  </button>
                  <a
                    href="/exercises"
                    className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-lg transition-all hover:scale-105 active:scale-95"
                    style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', boxShadow: '0 8px 32px rgba(139,92,255,0.4)' }}
                  >
                    <Code size={20} className="group-hover:translate-x-1 transition-transform" />
                    تمارين بايثون
                  </a>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4 animate-fade-in-up hidden lg:grid" style={{ animationDelay: '0.2s' }}>
                {[
                  { icon: '🤖', label: 'وحدة تعليمية', value: '11', color: '#3b82f6' },
                  { icon: '📊', label: 'اختبار تفاعلي', value: '11', color: '#10b981' },
                  { icon: '💻', label: 'تمارين بايثون', value: '9', color: '#8b5cf6' },
                  { icon: '🎓', label: 'شهادة إتمام', value: '1', color: '#f59e0b' },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl text-center animate-fade-in-up"
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      animationDelay: `${0.3 + idx * 0.1}s`
                    }}
                  >
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-3xl font-black text-white mb-1" style={{ fontFamily: 'Tajawal', color: stat.color }}>{stat.value}</div>
                    <div className="text-white/70 text-sm" style={{ fontFamily: 'Cairo' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {showPreAssessment && (
          <PreAssessment
            questions={courseData.preAssessment}
            onComplete={handlePreAssessmentComplete}
            onSkip={() => { setShowPreAssessment(false); setView('dashboard'); }}
          />
        )}

        {/* Course Overview */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Target Audience */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>لمن هذه الدورة؟</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {courseData.targetAudience.map((audience, idx) => (
                <div key={idx} className="module-card p-5 text-center hover:shadow-lg transition-all">
                  <div className="text-2xl mb-2">{['🩺', '🔬', '💻', '⚕️'][idx]}</div>
                  <p className="font-semibold text-gray-700" style={{ fontFamily: 'Cairo', fontSize: '0.9rem' }}>{audience}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <CourseStats />

          {/* Modules Preview */}
          <div>
            <h2 className="text-3xl font-black mb-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>محتوى الدورة</h2>
            <p className="text-gray-500 mb-8" style={{ fontFamily: 'Cairo' }}>{totalModules} وحدة تعليمية شاملة</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courseData.modules.map((mod, idx) => (
                <div
                  key={mod.id}
                  className="module-card p-5 cursor-pointer hover:shadow-lg transition-all animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                  onClick={handleStartCourse}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: `${mod.color}15` }}
                    >
                      {mod.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: mod.color, fontFamily: 'Cairo' }}>الوحدة {mod.number}</span>
                        <span className="text-xs text-gray-400" style={{ fontFamily: 'Cairo' }}>{mod.duration}</span>
                      </div>
                      <h3 className="font-bold text-gray-800 text-sm leading-snug" style={{ fontFamily: 'Tajawal' }}>{mod.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── DASHBOARD ───────────────────────────────────────────────────────────────
  if (view === 'dashboard') {
    return (
      <div className="min-h-screen" dir="rtl" style={{ background: '#f1f5f9' }}>
        {/* Top Nav */}
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setView('landing')} className="text-gray-400 hover:text-gray-600 transition-colors">
                <HomeIcon size={20} />
              </button>
              <span className="text-gray-300">/</span>
              <span className="font-bold text-gray-700" style={{ fontFamily: 'Tajawal' }}>لوحة التحكم</span>
            </div>
            <div className="flex items-center gap-3">
              {progressPct === 100 && (
                <button
                  onClick={() => setShowCertificate(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all"
                  style={{ fontFamily: 'Cairo', background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
                >
                  <Award size={16} />
                  شهادتك جاهزة!
                </button>
              )}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                  {progress.studentName?.[0] || '؟'}
                </div>
                <span className="text-sm font-semibold text-gray-700 hidden sm:block" style={{ fontFamily: 'Cairo' }}>
                  {progress.studentName}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Welcome & Progress */}
          <div
            className="rounded-2xl p-6 mb-8 text-white relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5282 60%, #1d4ed8 100%)' }}
          >
            <div className="relative z-10">
              <h1 className="text-2xl font-black mb-1" style={{ fontFamily: 'Tajawal' }}>
                مرحباً، {progress.studentName} 👋
              </h1>
              <p className="text-white/70 mb-6" style={{ fontFamily: 'Cairo' }}>
                {progressPct === 0 ? 'ابدأ رحلتك التعليمية اليوم' : progressPct === 100 ? '🎉 أتممت الدورة بنجاح!' : `أكملت ${completedCount} من ${totalModules} وحدة`}
              </p>

              <div className="flex items-center gap-4 mb-3">
                <div className="flex-1">
                  <div className="progress-bar-container" style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${progressPct}%`, background: 'linear-gradient(90deg, #10b981, #6ee7b7)' }}
                    />
                  </div>
                </div>
                <span className="text-2xl font-black" style={{ fontFamily: 'Tajawal' }}>{progressPct}%</span>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4">
                {[
                  { label: 'الوحدات المكتملة', value: completedCount, icon: <CheckCircle size={16} /> },
                  { label: 'الاختبارات', value: Object.keys(progress.completedQuizzes).length, icon: <FileText size={16} /> },
                  { label: 'الوحدات المتبقية', value: totalModules - completedCount, icon: <Target size={16} /> },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.1)' }}>
                    <div className="flex items-center justify-center gap-1 text-white/70 text-xs mb-1" style={{ fontFamily: 'Cairo' }}>
                      {stat.icon}
                      {stat.label}
                    </div>
                    <div className="text-2xl font-black" style={{ fontFamily: 'Tajawal' }}>{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative */}
            <div className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full opacity-10" style={{ background: '#10b981' }} />
            <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10" style={{ background: '#3b82f6' }} />
          </div>

          {/* Final Assessment CTA */}
          {progressPct === 100 && !progress.finalAssessmentDone && (
            <div
              className="rounded-2xl p-6 mb-6 text-white flex items-center justify-between gap-4"
              style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
            >
              <div>
                <h3 className="text-xl font-black mb-1" style={{ fontFamily: 'Tajawal' }}>🏆 أنت جاهز للاختبار النهائي!</h3>
                <p className="text-white/80 text-sm" style={{ fontFamily: 'Cairo' }}>أكملت جميع الوحدات — اختبر معرفتك الشاملة واحصل على شهادتك</p>
              </div>
              <button
                onClick={() => setShowFinalAssessment(true)}
                className="flex-shrink-0 px-6 py-3 rounded-xl bg-white text-amber-700 font-bold transition-all hover:bg-amber-50"
                style={{ fontFamily: 'Tajawal' }}
              >
                ابدأ الاختبار النهائي
              </button>
            </div>
          )}

          {/* Modules Grid */}
          <h2 className="text-xl font-black mb-4" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>وحدات الدورة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courseData.modules.map((mod, idx) => {
              const completed = isModuleCompleted(mod.id);
              const quizResult = getQuizResult(mod.id);
              const isNext = !completed && completedCount === idx;

              return (
                <div
                  key={mod.id}
                  className={`module-card p-5 cursor-pointer transition-all hover:shadow-lg animate-fade-in-up ${isNext ? 'ring-2 ring-blue-400' : ''}`}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                  onClick={() => handleOpenModule(mod)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: `${mod.color}15` }}
                    >
                      {mod.icon}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {completed ? (
                        <span className="badge" style={{ background: '#dcfce7', color: '#166534', fontFamily: 'Cairo' }}>
                          <CheckCircle size={12} className="inline ml-1" />
                          مكتمل
                        </span>
                      ) : isNext ? (
                        <span className="badge badge-blue" style={{ fontFamily: 'Cairo' }}>التالي</span>
                      ) : (
                        <span className="badge" style={{ background: '#f1f5f9', color: '#94a3b8', fontFamily: 'Cairo' }}>
                          <Lock size={12} className="inline ml-1" />
                          قيد الانتظار
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-1">
                    <span className="text-xs font-bold" style={{ color: mod.color, fontFamily: 'Cairo' }}>الوحدة {mod.number}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2 leading-snug" style={{ fontFamily: 'Tajawal', fontSize: '1rem' }}>{mod.title}</h3>
                  <p className="text-gray-500 text-xs mb-3 leading-relaxed line-clamp-2" style={{ fontFamily: 'Cairo' }}>{mod.description}</p>

                  <div className="flex items-center justify-between text-xs text-gray-400" style={{ fontFamily: 'Cairo' }}>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      {mod.duration}
                    </div>
                    {quizResult && (
                      <div className="flex items-center gap-1" style={{ color: quizResult.passed ? '#10b981' : '#ef4444' }}>
                        <Star size={12} />
                        {Math.round((quizResult.score / quizResult.total) * 100)}%
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {showCertificate && (
          <Certificate
            studentName={progress.studentName}
            score={progress.finalAssessmentScore || progressPct}
            completionDate={progress.completionDate || new Date().toISOString()}
            onClose={() => setShowCertificate(false)}
          />
        )}

        {showFinalAssessment && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <FinalAssessment
              questions={courseData.finalAssessment}
              onComplete={handleFinalAssessmentComplete}
              onClose={() => setShowFinalAssessment(false)}
            />
          </div>
        )}
      </div>
    );
  }

  // ─── MODULE VIEW ─────────────────────────────────────────────────────────────
  if (view === 'module' && activeModule) {
    const quizResult = getQuizResult(activeModule.id);
    const completed = isModuleCompleted(activeModule.id);

    return (
      <div className="min-h-screen" dir="rtl" style={{ background: '#f1f5f9' }}>
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3">
            <button
              onClick={handleBackToDashboard}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
              style={{ fontFamily: 'Cairo' }}
            >
              <ChevronLeft size={18} />
              العودة
            </button>
            <span className="text-gray-300">|</span>
            <span className="font-bold text-gray-700 text-sm" style={{ fontFamily: 'Tajawal' }}>
              {activeModule.icon} {activeModule.title}
            </span>
            {completed && (
              <span className="badge mr-auto" style={{ background: '#dcfce7', color: '#166534', fontFamily: 'Cairo' }}>
                <CheckCircle size={12} className="inline ml-1" />
                مكتملة
              </span>
            )}
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Module Header */}
          <div
            className="rounded-2xl p-8 mb-8 text-white"
            style={{ background: `linear-gradient(135deg, ${activeModule.color}, ${activeModule.color}cc)` }}
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-4xl flex-shrink-0">
                {activeModule.icon}
              </div>
              <div>
                <p className="text-white/70 text-sm mb-1" style={{ fontFamily: 'Cairo' }}>الوحدة {activeModule.number}</p>
                <h1 className="text-2xl font-black mb-2" style={{ fontFamily: 'Tajawal' }}>{activeModule.title}</h1>
                <p className="text-white/80 leading-relaxed" style={{ fontFamily: 'Cairo', fontSize: '0.9rem' }}>{activeModule.description}</p>
                <div className="flex items-center gap-4 mt-3 text-white/70 text-sm" style={{ fontFamily: 'Cairo' }}>
                  <span className="flex items-center gap-1"><Clock size={14} />{activeModule.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen size={14} />{activeModule.lessons.length} دروس</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Lessons */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-black" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>دروس الوحدة</h2>
              {activeModule.lessons.map((lesson, idx) => (
                <div
                  key={lesson.id}
                  className="module-card p-5 cursor-pointer hover:shadow-md transition-all"
                  onClick={() => handleOpenLesson(lesson)}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${activeModule.color}, ${activeModule.color}99)` }}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800" style={{ fontFamily: 'Tajawal', fontSize: '0.95rem' }}>{lesson.title}</h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-400" style={{ fontFamily: 'Cairo' }}>
                        <Clock size={12} />
                        {lesson.duration}
                        {lesson.flipCards && <span>• {lesson.flipCards.length} بطاقات</span>}
                        {lesson.scenario && <span>• سيناريو تفاعلي</span>}
                        {lesson.table && <span>• جدول مقارنة</span>}
                      </div>
                    </div>
                    <ChevronLeft size={18} className="text-gray-400" />
                  </div>
                </div>
              ))}

              {/* Quiz Button */}
              <div
                className={`module-card p-5 cursor-pointer hover:shadow-md transition-all border-2 ${quizResult?.passed ? 'border-green-200' : 'border-blue-200'}`}
                onClick={handleOpenQuiz}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0" style={{ background: quizResult?.passed ? '#10b981' : '#1e3a5f' }}>
                    {quizResult?.passed ? <CheckCircle size={20} /> : <FileText size={20} />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800" style={{ fontFamily: 'Tajawal' }}>اختبار الوحدة</h3>
                    <p className="text-xs text-gray-400 mt-1" style={{ fontFamily: 'Cairo' }}>
                      {quizResult
                        ? `النتيجة: ${Math.round((quizResult.score / quizResult.total) * 100)}% — ${quizResult.passed ? 'نجحت ✅' : 'لم تنجح بعد'}`
                        : `${activeModule.quiz.length} أسئلة — تحتاج 70% للنجاح`}
                    </p>
                  </div>
                  <ChevronLeft size={18} className="text-gray-400" />
                </div>
              </div>
            </div>

            {/* Objectives Sidebar */}
            <div>
              <div className="module-card p-5 sticky top-24">
                <h3 className="font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
                  <Target size={18} />
                  أهداف التعلم
                </h3>
                <ul className="space-y-3">
                  {activeModule.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm" style={{ fontFamily: 'Cairo', color: '#4b5563' }}>
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{idx + 1}</span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── LESSON VIEW ─────────────────────────────────────────────────────────────
  if (view === 'lesson' && activeLesson && activeModule) {
    const lessonIdx = activeModule.lessons.findIndex(l => l.id === activeLesson.id);
    const nextLesson = activeModule.lessons[lessonIdx + 1];

    return (
      <div className="min-h-screen" dir="rtl" style={{ background: '#f1f5f9' }}>
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
            <button
              onClick={handleBackToModule}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
              style={{ fontFamily: 'Cairo' }}
            >
              <ChevronLeft size={18} />
              {activeModule.title}
            </button>
            <span className="text-gray-300">|</span>
            <span className="font-bold text-gray-700 text-sm truncate" style={{ fontFamily: 'Tajawal' }}>
              {activeLesson.title}
            </span>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Lesson Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="badge badge-blue" style={{ fontFamily: 'Cairo' }}>
                الدرس {lessonIdx + 1} من {activeModule.lessons.length}
              </span>
              <span className="text-gray-400 text-xs flex items-center gap-1" style={{ fontFamily: 'Cairo' }}>
                <Clock size={12} />
                {activeLesson.duration}
              </span>
            </div>
            <h1 className="text-2xl font-black" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
              {activeLesson.title}
            </h1>
          </div>

          <LessonContent lesson={activeLesson} />

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleBackToModule}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all text-sm"
              style={{ fontFamily: 'Cairo' }}
            >
              <ChevronLeft size={16} />
              العودة للوحدة
            </button>

            {nextLesson ? (
              <button
                onClick={() => handleOpenLesson(nextLesson)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold transition-all text-sm"
                style={{ fontFamily: 'Cairo', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
              >
                الدرس التالي
                <Play size={16} />
              </button>
            ) : (
              <button
                onClick={handleOpenQuiz}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold transition-all text-sm"
                style={{ fontFamily: 'Cairo', background: 'linear-gradient(135deg, #10b981, #059669)' }}
              >
                <FileText size={16} />
                ابدأ الاختبار
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── QUIZ VIEW ───────────────────────────────────────────────────────────────
  if (view === 'quiz' && activeModule) {
    return (
      <div className="min-h-screen" dir="rtl" style={{ background: '#f1f5f9' }}>
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-3">
            <button
              onClick={handleBackToModule}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
              style={{ fontFamily: 'Cairo' }}
            >
              <ChevronLeft size={18} />
              {activeModule.title}
            </button>
            <span className="text-gray-300">|</span>
            <span className="font-bold text-gray-700 text-sm" style={{ fontFamily: 'Tajawal' }}>اختبار الوحدة</span>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="module-card p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-3">{activeModule.icon}</div>
              <h2 className="text-xl font-black" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
                اختبار: {activeModule.title}
              </h2>
              <p className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Cairo' }}>
                {activeModule.quiz.length} أسئلة — تحتاج 70% للنجاح
              </p>
            </div>
            <QuizEngine
              questions={activeModule.quiz}
              moduleTitle={activeModule.title}
              onComplete={handleQuizComplete}
              onClose={handleBackToModule}
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
