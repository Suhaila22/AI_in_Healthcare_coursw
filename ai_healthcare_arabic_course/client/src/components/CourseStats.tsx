import { useEffect, useRef, useState } from 'react';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  color: string;
}

const stats: StatItem[] = [
  { value: 11, suffix: '', label: 'وحدة تعليمية', icon: '📚', color: '#1e3a5f' },
  { value: 50, suffix: '+', label: 'بطاقة تفاعلية', icon: '🃏', color: '#10b981' },
  { value: 22, suffix: '', label: 'ساعة تعليمية', icon: '⏱️', color: '#f59e0b' },
  { value: 100, suffix: '%', label: 'محتوى عربي', icon: '🌍', color: '#8b5cf6' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const start = Date.now();
          const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCurrent(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {current}{suffix}
    </span>
  );
}

export default function CourseStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="module-card p-6 text-center animate-fade-in-up"
          style={{ animationDelay: `${idx * 0.1}s` }}
        >
          <div className="text-3xl mb-2">{stat.icon}</div>
          <div
            className="text-3xl font-black mb-1"
            style={{ fontFamily: 'Tajawal', color: stat.color }}
          >
            <AnimatedNumber target={stat.value} suffix={stat.suffix} />
          </div>
          <div className="text-sm text-gray-500" style={{ fontFamily: 'Cairo' }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
