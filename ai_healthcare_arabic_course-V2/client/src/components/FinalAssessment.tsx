/**
 * FinalAssessment — Comprehensive final exam covering all 11 modules
 * Design: Medical Academy — RTL, Tajawal/Cairo
 */

import { useState } from 'react';
import { Award, ChevronLeft, RotateCcw, CheckCircle, XCircle, BookOpen } from 'lucide-react';
import type { QuizQuestion } from '@/lib/courseData';

interface FinalAssessmentProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
  onClose: () => void;
}

export default function FinalAssessment({ questions, onComplete, onClose }: FinalAssessmentProps) {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const progressPct = Math.round(((currentIndex + (showFeedback ? 1 : 0)) / questions.length) * 100);

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers];
    newAnswers[currentIndex] = selectedAnswer;
    setAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (isLast) {
      const finalScore = answers.filter((a, i) => a === questions[i].correctIndex).length;
      setScore(finalScore);
      setCompleted(true);
      onComplete(Math.round((finalScore / questions.length) * 100));
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setAnswers(new Array(questions.length).fill(null));
    setCompleted(false);
    setScore(0);
  };

  const percentage = Math.round((score / questions.length) * 100);
  const passed = percentage >= 70;

  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" dir="rtl" style={{ background: '#f1f5f9' }}>
        <div className="max-w-2xl w-full">
          <div
            className="rounded-2xl p-8 text-white mb-6"
            style={{ background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
          >
            <div className="text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h1 className="text-3xl font-black mb-2" style={{ fontFamily: 'Tajawal' }}>
                الاختبار النهائي الشامل
              </h1>
              <p className="text-white/70" style={{ fontFamily: 'Cairo' }}>
                الذكاء الاصطناعي في الرعاية الصحية
              </p>
            </div>
          </div>

          <div className="module-card p-6 mb-4">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
              معلومات الاختبار
            </h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { label: 'عدد الأسئلة', value: questions.length, icon: '❓' },
                { label: 'درجة النجاح', value: '70%', icon: '🎯' },
                { label: 'المحاولات', value: 'غير محدودة', icon: '🔄' },
              ].map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl" style={{ background: '#f8fafc' }}>
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="font-bold text-gray-800" style={{ fontFamily: 'Tajawal' }}>{item.value}</div>
                  <div className="text-xs text-gray-500" style={{ fontFamily: 'Cairo' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="module-card p-6 mb-6">
            <h3 className="font-bold mb-3" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
              الوحدات المشمولة في الاختبار
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                'مقدمة في الذكاء الاصطناعي الطبي',
                'التعلم الآلي للبيانات السريرية',
                'التعلم العميق والتصوير الطبي',
                'معالجة اللغة الطبيعية السريرية',
                'التحليلات التنبؤية',
                'معالجة الإشارات الحيوية',
                'قابلية التفسير والشفافية',
                'أخلاقيات الذكاء الاصطناعي',
                'الأطر التنظيمية',
                'الطب الدقيق والجينوميات',
                'مستقبل الذكاء الاصطناعي',
              ].map((module, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm" style={{ fontFamily: 'Cairo', color: '#374151' }}>
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {idx + 1}
                  </span>
                  {module}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-all"
              style={{ fontFamily: 'Cairo' }}
            >
              العودة
            </button>
            <button
              onClick={() => setStarted(true)}
              className="flex-1 py-3 rounded-xl text-white font-bold transition-all"
              style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
            >
              ابدأ الاختبار
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" dir="rtl" style={{ background: '#f1f5f9' }}>
        <div className="max-w-2xl w-full">
          <div
            className="rounded-2xl p-8 text-white text-center mb-6"
            style={{ background: passed ? 'linear-gradient(135deg, #065f46, #10b981)' : 'linear-gradient(135deg, #7f1d1d, #dc2626)' }}
          >
            <div className="text-6xl mb-4">{passed ? '🏆' : '📚'}</div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: 'Tajawal' }}>
              {passed ? 'تهانينا! اجتزت الاختبار النهائي' : 'لم تنجح هذه المرة'}
            </h1>
            <div className="text-6xl font-black my-4" style={{ fontFamily: 'Tajawal' }}>
              {percentage}%
            </div>
            <p className="text-white/80" style={{ fontFamily: 'Cairo' }}>
              {score} إجابة صحيحة من {questions.length} سؤال
            </p>
          </div>

          <div className="module-card p-6 mb-4">
            <h3 className="font-bold mb-4" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
              تفصيل الأداء
            </h3>
            <div className="space-y-2">
              {questions.map((q, idx) => {
                const isCorrect = answers[idx] === q.correctIndex;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl"
                    style={{ background: isCorrect ? '#f0fdf4' : '#fef2f2' }}
                  >
                    {isCorrect
                      ? <CheckCircle size={18} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      : <XCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ fontFamily: 'Cairo', color: isCorrect ? '#065f46' : '#991b1b' }}>
                        {q.question}
                      </p>
                      {!isCorrect && (
                        <p className="text-xs mt-1" style={{ fontFamily: 'Cairo', color: '#6b7280' }}>
                          الإجابة الصحيحة: {q.options[q.correctIndex]}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3">
            {!passed && (
              <button
                onClick={handleRetry}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-blue-200 text-blue-700 font-semibold hover:bg-blue-50 transition-all"
                style={{ fontFamily: 'Cairo' }}
              >
                <RotateCcw size={16} />
                إعادة المحاولة
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold transition-all"
              style={{ fontFamily: 'Cairo', background: passed ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
            >
              {passed ? <><Award size={16} />الحصول على الشهادة</> : <><BookOpen size={16} />مراجعة المحتوى</>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: '#f1f5f9' }}>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-gray-700" style={{ fontFamily: 'Tajawal' }}>الاختبار النهائي</span>
            <span className="badge badge-blue" style={{ fontFamily: 'Cairo' }}>
              {currentIndex + 1}/{questions.length}
            </span>
          </div>
          <div className="w-32">
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="module-card p-8">
          {/* Question Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-1">
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    background: idx < currentIndex
                      ? (answers[idx] === questions[idx].correctIndex ? '#10b981' : '#ef4444')
                      : idx === currentIndex ? '#3b82f6' : '#e2e8f0'
                  }}
                />
              ))}
            </div>
            <span className="badge" style={{ background: '#eff6ff', color: '#1d4ed8', fontFamily: 'Cairo' }}>
              {current.type === 'truefalse' ? 'صح أو خطأ' : 'اختيار من متعدد'}
            </span>
          </div>

          {/* Question */}
          <h3 className="text-xl font-bold text-gray-800 leading-relaxed mb-6" style={{ fontFamily: 'Tajawal' }}>
            {current.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {current.options.map((option, idx) => {
              let borderColor = '#e2e8f0';
              let bgColor = 'white';
              let textColor = '#374151';

              if (showFeedback) {
                if (idx === current.correctIndex) { borderColor = '#10b981'; bgColor = '#f0fdf4'; textColor = '#065f46'; }
                else if (idx === selectedAnswer) { borderColor = '#ef4444'; bgColor = '#fef2f2'; textColor = '#991b1b'; }
              } else if (idx === selectedAnswer) {
                borderColor = '#3b82f6'; bgColor = '#eff6ff'; textColor = '#1d4ed8';
              }

              return (
                <button
                  key={idx}
                  className="w-full text-right p-4 rounded-xl border-2 transition-all flex items-center gap-3"
                  style={{ borderColor, background: bgColor, color: textColor, fontFamily: 'Cairo' }}
                  onClick={() => !showFeedback && setSelectedAnswer(idx)}
                  disabled={showFeedback}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: showFeedback && idx === current.correctIndex ? '#10b981'
                        : showFeedback && idx === selectedAnswer ? '#ef4444'
                        : idx === selectedAnswer ? '#3b82f6' : '#e2e8f0',
                      color: (showFeedback || idx === selectedAnswer) ? 'white' : '#6b7280'
                    }}
                  >
                    {showFeedback && idx === current.correctIndex ? <CheckCircle size={14} />
                      : showFeedback && idx === selectedAnswer && idx !== current.correctIndex ? <XCircle size={14} />
                      : String.fromCharCode(0x0041 + idx)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div
              className="p-4 rounded-xl mb-6 animate-fade-in"
              style={{
                background: selectedAnswer === current.correctIndex ? '#f0fdf4' : '#fef2f2',
                borderRight: `4px solid ${selectedAnswer === current.correctIndex ? '#10b981' : '#ef4444'}`,
              }}
            >
              <p className="font-bold mb-1" style={{ fontFamily: 'Tajawal', color: selectedAnswer === current.correctIndex ? '#065f46' : '#991b1b' }}>
                {selectedAnswer === current.correctIndex ? '✅ إجابة صحيحة!' : '❌ إجابة خاطئة'}
              </p>
              <p className="text-sm leading-relaxed" style={{ fontFamily: 'Cairo', color: selectedAnswer === current.correctIndex ? '#065f46' : '#991b1b' }}>
                {current.explanation}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end">
            {!showFeedback ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="px-8 py-3 rounded-xl text-white font-bold transition-all disabled:opacity-40"
                style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
              >
                تحقق من الإجابة
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-8 py-3 rounded-xl text-white font-bold transition-all"
                style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #10b981, #059669)' }}
              >
                <ChevronLeft size={18} />
                {isLast ? 'عرض النتيجة النهائية' : 'السؤال التالي'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
