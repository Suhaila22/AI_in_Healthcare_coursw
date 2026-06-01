import { useState } from 'react';
import { ChevronDown, ChevronUp, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import type { Lesson } from '@/lib/courseData';

interface LessonContentProps {
  lesson: Lesson;
}

function FlipCardComponent({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`flip-card cursor-pointer`}
      onClick={() => setFlipped(!flipped)}
      title="انقر للقلب"
    >
      <div className={`flip-card-inner ${flipped ? 'rotate-y-180' : ''}`}
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)', transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)', transformStyle: 'preserve-3d', position: 'relative', width: '100%', height: '100%' }}>
        <div className="flip-card-front" style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}>
          <div className="text-center">
            <div className="text-3xl mb-2">🃏</div>
            <p className="font-bold text-sm leading-relaxed" style={{ fontFamily: 'Tajawal' }}>{front}</p>
            <p className="text-xs mt-2 opacity-70" style={{ fontFamily: 'Cairo' }}>انقر للكشف</p>
          </div>
        </div>
        <div className="flip-card-back" style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0, transform: 'rotateY(180deg)' }}>
          <p className="text-sm leading-relaxed" style={{ fontFamily: 'Cairo' }}>{back}</p>
        </div>
      </div>
    </div>
  );
}

function AccordionComponent({ items }: { items: { title: string; content: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div key={idx} className="accordion-item">
          <button
            className={`accordion-header ${openIdx === idx ? 'open' : ''}`}
            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
          >
            <span style={{ fontFamily: 'Tajawal' }}>{item.title}</span>
            {openIdx === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          <div className={`accordion-content ${openIdx === idx ? 'open' : ''}`}>
            <p className="whitespace-pre-line leading-relaxed" style={{ fontFamily: 'Cairo', fontSize: '0.9rem' }}>{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function TimelineComponent({ items }: { items: { era: string; tech: string; example: string }[] }) {
  return (
    <div className="timeline">
      {items.map((item, idx) => (
        <div key={idx} className="timeline-item animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
          <div className="module-card p-4">
            <div className="flex items-start gap-3">
              <div>
                <span className="badge badge-blue mb-2 inline-block" style={{ fontFamily: 'Cairo' }}>{item.era}</span>
                <h4 className="font-bold text-gray-800 mb-1" style={{ fontFamily: 'Tajawal', fontSize: '0.95rem' }}>{item.tech}</h4>
                <p className="text-gray-500 text-sm" style={{ fontFamily: 'Cairo' }}>مثال: {item.example}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TableComponent({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="course-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{ fontFamily: 'Tajawal' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} style={{ fontFamily: 'Cairo', fontSize: '0.875rem' }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScenarioComponent({ scenario }: { scenario: NonNullable<Lesson['scenario']> }) {
  const [chosen, setChosen] = useState<number | null>(null);
  return (
    <div className="scenario-card">
      <div className="scenario-header">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🏥</span>
          <span className="font-bold text-sm opacity-80" style={{ fontFamily: 'Cairo' }}>سيناريو اتخاذ القرار</span>
        </div>
        <p className="leading-relaxed" style={{ fontFamily: 'Cairo', fontSize: '0.95rem' }}>{scenario.situation}</p>
      </div>
      <div className="p-4">
        <p className="font-bold mb-3 text-gray-700" style={{ fontFamily: 'Tajawal' }}>ما هو قرارك؟</p>
        {scenario.choices.map((choice, idx) => (
          <div key={idx}>
            <button
              className={`scenario-choice ${chosen !== null ? (choice.isGood ? 'good' : 'bad') : ''}`}
              onClick={() => setChosen(idx)}
              style={{ fontFamily: 'Cairo' }}
            >
              {choice.text}
            </button>
            {chosen !== null && (
              <div
                className={`p-3 rounded-lg mb-2 text-sm animate-fade-in ${choice.isGood ? 'success-box' : 'bg-red-50 border-r-4 border-red-400 text-red-800'}`}
                style={{ fontFamily: 'Cairo' }}
              >
                {choice.outcome}
              </div>
            )}
          </div>
        ))}
        {chosen !== null && (
          <button
            onClick={() => setChosen(null)}
            className="text-sm text-blue-600 hover:underline mt-2"
            style={{ fontFamily: 'Cairo' }}
          >
            إعادة المحاولة
          </button>
        )}
      </div>
    </div>
  );
}

function HighlightBox({ type, title, content }: { type: 'info' | 'warning' | 'success'; title: string; content: string }) {
  const config = {
    info: { className: 'highlight-box', icon: <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />, titleColor: '#1d4ed8' },
    warning: { className: 'warning-box', icon: <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />, titleColor: '#92400e' },
    success: { className: 'success-box', icon: <CheckCircle size={18} className="text-green-600 flex-shrink-0 mt-0.5" />, titleColor: '#065f46' },
  }[type];

  return (
    <div className={config.className}>
      <div className="flex items-start gap-3">
        {config.icon}
        <div>
          <p className="font-bold mb-1" style={{ fontFamily: 'Tajawal', color: config.titleColor }}>{title}</p>
          <p className="text-sm leading-relaxed" style={{ fontFamily: 'Cairo' }}>{content}</p>
        </div>
      </div>
    </div>
  );
}

export default function LessonContent({ lesson }: LessonContentProps) {
  return (
    <div className="space-y-6 animate-fade-in-up" dir="rtl">
      {/* Main Content */}
      <div className="module-card p-6">
        <p className="leading-loose text-gray-700" style={{ fontFamily: 'Cairo', fontSize: '1rem', lineHeight: '2' }}>
          {lesson.content}
        </p>
      </div>

      {/* Key Points */}
      {lesson.keyPoints && lesson.keyPoints.length > 0 && (
        <div className="module-card p-6">
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-bold">✦</span>
            النقاط الرئيسية
          </h4>
          <ul className="space-y-3">
            {lesson.keyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${idx * 0.08}s` }}>
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span style={{ fontFamily: 'Cairo', fontSize: '0.95rem', color: '#374151' }}>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Highlight Box */}
      {lesson.highlightBox && (
        <HighlightBox
          type={lesson.highlightBox.type}
          title={lesson.highlightBox.title}
          content={lesson.highlightBox.content}
        />
      )}

      {/* Flip Cards */}
      {lesson.flipCards && lesson.flipCards.length > 0 && (
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-700 text-sm">🃏</span>
            بطاقات المفاهيم التفاعلية
          </h4>
          <p className="text-sm text-gray-500 mb-3" style={{ fontFamily: 'Cairo' }}>انقر على البطاقة لكشف التعريف</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.flipCards.map((card) => (
              <FlipCardComponent key={card.id} front={card.front} back={card.back} />
            ))}
          </div>
        </div>
      )}

      {/* Timeline */}
      {lesson.timeline && lesson.timeline.length > 0 && (
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 text-sm">📅</span>
            الخط الزمني
          </h4>
          <TimelineComponent items={lesson.timeline} />
        </div>
      )}

      {/* Accordion */}
      {lesson.accordionItems && lesson.accordionItems.length > 0 && (
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-700 text-sm">📂</span>
            تفاصيل إضافية
          </h4>
          <AccordionComponent items={lesson.accordionItems} />
        </div>
      )}

      {/* Table */}
      {lesson.table && (
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700 text-sm">📊</span>
            جدول مقارنة
          </h4>
          <TableComponent headers={lesson.table.headers} rows={lesson.table.rows} />
        </div>
      )}

      {/* Scenario */}
      {lesson.scenario && (
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-700 text-sm">🎯</span>
            سيناريو تفاعلي
          </h4>
          <ScenarioComponent scenario={lesson.scenario} />
        </div>
      )}

      {/* Code Example */}
      {lesson.codeExample && (
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
            <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-green-400 text-sm">{'</>'}</span>
            {lesson.codeExample.title}
          </h4>
          <pre><code>{lesson.codeExample.code}</code></pre>
        </div>
      )}
    </div>
  );
}
