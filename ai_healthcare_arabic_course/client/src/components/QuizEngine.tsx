import { useState } from 'react';
import { CheckCircle, XCircle, ChevronLeft, Award, RotateCcw } from 'lucide-react';
import type { QuizQuestion } from '@/lib/courseData';

interface QuizEngineProps {
  questions: QuizQuestion[];
  moduleTitle: string;
  onComplete: (score: number, total: number) => void;
  onClose?: () => void;
}

export default function QuizEngine({ questions, moduleTitle, onComplete, onClose }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  const handleSelect = (idx: number) => {
    if (showFeedback) return;
    setSelectedAnswer(idx);
  };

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
      onComplete(finalScore, questions.length);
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

  if (completed) {
    return (
      <div className="animate-fade-in-up" dir="rtl">
        <div className="text-center py-8">
          <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl ${passed ? 'bg-green-100' : 'bg-red-100'}`}>
            {passed ? '🎉' : '📚'}
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            {passed ? 'أحسنت! اجتزت الاختبار' : 'حاول مرة أخرى'}
          </h2>
          <p className="text-gray-500 mb-6" style={{ fontFamily: 'Cairo' }}>
            {moduleTitle}
          </p>

          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="text-center">
              <div className={`text-4xl font-black ${passed ? 'text-green-600' : 'text-red-500'}`} style={{ fontFamily: 'Tajawal' }}>
                {percentage}%
              </div>
              <div className="text-sm text-gray-500" style={{ fontFamily: 'Cairo' }}>النتيجة</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-blue-700" style={{ fontFamily: 'Tajawal' }}>
                {score}/{questions.length}
              </div>
              <div className="text-sm text-gray-500" style={{ fontFamily: 'Cairo' }}>الإجابات الصحيحة</div>
            </div>
          </div>

          <div className={`p-4 rounded-xl mb-6 text-sm ${passed ? 'bg-green-50 text-green-800' : 'bg-orange-50 text-orange-800'}`} style={{ fontFamily: 'Cairo' }}>
            {passed
              ? '✅ ممتاز! لقد أثبتت فهمك لمحتوى هذه الوحدة. يمكنك الانتقال للوحدة التالية.'
              : '💡 لا بأس! راجع محتوى الوحدة وحاول مرة أخرى. تحتاج 70% للنجاح.'}
          </div>

          <div className="flex gap-3 justify-center flex-wrap">
            {!passed && (
              <button
                onClick={handleRetry}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-blue-200 text-blue-700 hover:bg-blue-50 transition-all"
                style={{ fontFamily: 'Cairo', fontWeight: 600 }}
              >
                <RotateCcw size={16} />
                إعادة المحاولة
              </button>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-white transition-all"
                style={{ fontFamily: 'Cairo', fontWeight: 600, background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
              >
                <ChevronLeft size={16} />
                {passed ? 'متابعة الدورة' : 'العودة للمحتوى'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" dir="rtl">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500" style={{ fontFamily: 'Cairo' }}>
            السؤال {currentIndex + 1} من {questions.length}
          </span>
          <span className="badge badge-blue" style={{ fontFamily: 'Cairo' }}>
            {current.type === 'truefalse' ? 'صح أو خطأ' : 'اختيار من متعدد'}
          </span>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 leading-relaxed" style={{ fontFamily: 'Tajawal' }}>
          {current.question}
        </h3>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {current.options.map((option, idx) => {
          let className = 'quiz-option';
          if (showFeedback) {
            className += ' disabled';
            if (idx === current.correctIndex) className += ' correct';
            else if (idx === selectedAnswer && idx !== current.correctIndex) className += ' wrong';
          } else if (idx === selectedAnswer) {
            className += ' selected';
          }

          return (
            <button
              key={idx}
              className={className}
              onClick={() => handleSelect(idx)}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: showFeedback && idx === current.correctIndex
                    ? '#10b981'
                    : showFeedback && idx === selectedAnswer && idx !== current.correctIndex
                    ? '#ef4444'
                    : idx === selectedAnswer
                    ? '#3b82f6'
                    : '#e2e8f0',
                  color: (showFeedback && (idx === current.correctIndex || (idx === selectedAnswer && idx !== current.correctIndex))) || idx === selectedAnswer
                    ? 'white'
                    : '#6b7280'
                }}
              >
                {showFeedback && idx === current.correctIndex ? (
                  <CheckCircle size={14} />
                ) : showFeedback && idx === selectedAnswer && idx !== current.correctIndex ? (
                  <XCircle size={14} />
                ) : (
                  String.fromCharCode(0x0041 + idx)
                )}
              </span>
              <span style={{ fontFamily: 'Cairo' }}>{option}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {showFeedback && (
        <div
          className={`p-4 rounded-xl mb-6 animate-fade-in-up ${
            selectedAnswer === current.correctIndex ? 'success-box' : 'bg-red-50 border-r-4 border-red-400'
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-lg flex-shrink-0">
              {selectedAnswer === current.correctIndex ? '✅' : '❌'}
            </span>
            <div>
              <p className="font-bold mb-1" style={{ fontFamily: 'Tajawal', color: selectedAnswer === current.correctIndex ? '#065f46' : '#991b1b' }}>
                {selectedAnswer === current.correctIndex ? 'إجابة صحيحة!' : 'إجابة خاطئة'}
              </p>
              <p className="text-sm leading-relaxed" style={{ fontFamily: 'Cairo', color: selectedAnswer === current.correctIndex ? '#065f46' : '#991b1b' }}>
                {current.explanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          {questions.map((_, idx) => (
            <div
              key={idx}
              className="w-2 h-2 rounded-full transition-all"
              style={{
                background: idx < currentIndex
                  ? (answers[idx] === questions[idx].correctIndex ? '#10b981' : '#ef4444')
                  : idx === currentIndex
                  ? '#3b82f6'
                  : '#e2e8f0'
              }}
            />
          ))}
        </div>

        {!showFeedback ? (
          <button
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            className="px-6 py-2.5 rounded-xl text-white font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              fontFamily: 'Cairo',
              background: selectedAnswer !== null ? 'linear-gradient(135deg, #1e3a5f, #2d5282)' : '#9ca3af'
            }}
          >
            تحقق من الإجابة
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl text-white font-semibold transition-all flex items-center gap-2"
            style={{ fontFamily: 'Cairo', background: 'linear-gradient(135deg, #10b981, #059669)' }}
          >
            {isLast ? (
              <>
                <Award size={16} />
                عرض النتيجة
              </>
            ) : (
              <>
                <ChevronLeft size={16} />
                السؤال التالي
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
