import { useState } from 'react';
import { ChevronLeft, Brain, X } from 'lucide-react';
import type { QuizQuestion } from '@/lib/courseData';

interface PreAssessmentProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
  onSkip: () => void;
}

export default function PreAssessment({ questions, onComplete, onSkip }: PreAssessmentProps) {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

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

  if (!started) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl animate-scale-in text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4 text-3xl">
            <Brain className="text-blue-700" size={32} />
          </div>
          <h2 className="text-2xl font-black mb-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            التقييم القبلي
          </h2>
          <p className="text-gray-500 mb-6 leading-relaxed" style={{ fontFamily: 'Cairo' }}>
            قبل البدء، دعنا نقيّم معرفتك الحالية بالذكاء الاصطناعي في الرعاية الصحية.
            هذا التقييم لا يؤثر على نتيجتك النهائية.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={onSkip}
              className="px-5 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all text-sm"
              style={{ fontFamily: 'Cairo' }}
            >
              تخطي
            </button>
            <button
              onClick={() => setStarted(true)}
              className="px-6 py-2.5 rounded-xl text-white font-semibold transition-all text-sm"
              style={{ fontFamily: 'Cairo', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
            >
              ابدأ التقييم ({questions.length} أسئلة)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (completed) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl animate-scale-in text-center">
          <div className="text-4xl mb-4">{pct >= 70 ? '🎯' : '📚'}</div>
          <h2 className="text-2xl font-black mb-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            نتيجة التقييم القبلي
          </h2>
          <div className="text-5xl font-black my-4" style={{ fontFamily: 'Tajawal', color: pct >= 70 ? '#10b981' : '#f59e0b' }}>
            {pct}%
          </div>
          <p className="text-gray-500 mb-6 leading-relaxed" style={{ fontFamily: 'Cairo' }}>
            {pct >= 70
              ? 'لديك معرفة جيدة بالمجال! ستستفيد كثيراً من التفاصيل المتقدمة في هذه الدورة.'
              : 'هذه الدورة مصممة لك! ستبني معرفة متينة من الأساس إلى الاحتراف.'}
          </p>
          <button
            onClick={() => onComplete(pct)}
            className="w-full py-3 rounded-xl text-white font-bold transition-all"
            style={{ fontFamily: 'Tajawal', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
          >
            ابدأ الدورة الآن
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in" dir="rtl">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            التقييم القبلي — السؤال {currentIndex + 1}/{questions.length}
          </h3>
          <button onClick={onSkip} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="progress-bar-container mb-6">
          <div className="progress-bar-fill" style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
        </div>

        <p className="text-lg font-bold text-gray-800 mb-5 leading-relaxed" style={{ fontFamily: 'Tajawal' }}>
          {current.question}
        </p>

        <div className="space-y-3 mb-5">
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
              <button key={idx} className={className} onClick={() => !showFeedback && setSelectedAnswer(idx)}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: showFeedback && idx === current.correctIndex ? '#10b981'
                      : showFeedback && idx === selectedAnswer && idx !== current.correctIndex ? '#ef4444'
                      : idx === selectedAnswer ? '#3b82f6' : '#e2e8f0',
                    color: 'white'
                  }}>
                  {String.fromCharCode(0x0041 + idx)}
                </span>
                <span style={{ fontFamily: 'Cairo' }}>{option}</span>
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div className={`p-3 rounded-xl mb-4 text-sm animate-fade-in ${selectedAnswer === current.correctIndex ? 'success-box' : 'bg-red-50 border-r-4 border-red-400 text-red-800'}`} style={{ fontFamily: 'Cairo' }}>
            {current.explanation}
          </div>
        )}

        <div className="flex justify-end">
          {!showFeedback ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="px-6 py-2.5 rounded-xl text-white font-semibold disabled:opacity-40 transition-all"
              style={{ fontFamily: 'Cairo', background: '#1e3a5f' }}
            >
              تحقق
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold transition-all"
              style={{ fontFamily: 'Cairo', background: '#10b981' }}
            >
              <ChevronLeft size={16} />
              {isLast ? 'عرض النتيجة' : 'التالي'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
