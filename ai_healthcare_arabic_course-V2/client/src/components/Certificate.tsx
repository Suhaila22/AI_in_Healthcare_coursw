import { useRef } from 'react';
import { Printer, Download, X } from 'lucide-react';

interface CertificateProps {
  studentName: string;
  score: number;
  completionDate: string;
  onClose: () => void;
}

const CERT_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663719349233/nud9xcjxYqhSXCtM4vpZRm/certificate_bg-XD9uv8Qtwj4QRae8NQzJWd.webp';

export default function Certificate({ studentName, score, completionDate, onClose }: CertificateProps) {
  const certRef = useRef<HTMLDivElement>(null);

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('ar-SA', {
        year: 'numeric', month: 'long', day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" dir="rtl">
      <div className="w-full max-w-4xl">
        {/* Controls */}
        <div className="flex justify-between items-center mb-4 no-print">
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold transition-all hover:opacity-90"
              style={{ fontFamily: 'Cairo', background: 'linear-gradient(135deg, #1e3a5f, #2d5282)' }}
            >
              <Printer size={16} />
              طباعة الشهادة
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Certificate */}
        <div ref={certRef} className="certificate-container" id="certificate-print">
          <div
            className="relative"
            style={{
              backgroundImage: `url(${CERT_BG})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              minHeight: '600px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '3rem',
              textAlign: 'center',
            }}
          >
            {/* Overlay for readability */}
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.15)', borderRadius: '1.5rem' }} />

            <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
              {/* Header */}
              <div className="mb-6">
                <p className="text-sm font-semibold tracking-widest mb-2" style={{ fontFamily: 'Cairo', color: '#b8860b', letterSpacing: '0.2em' }}>
                  شهادة إتمام
                </p>
                <div style={{ width: '80px', height: '3px', background: 'linear-gradient(90deg, #b8860b, #ffd700)', margin: '0 auto 1rem' }} />
                <h1 className="text-4xl font-black" style={{ fontFamily: 'Tajawal', color: '#1e3a5f', lineHeight: 1.3 }}>
                  الذكاء الاصطناعي في الرعاية الصحية
                </h1>
                <p className="text-lg mt-2" style={{ fontFamily: 'Cairo', color: '#4a5568' }}>
                  اتخاذ القرار المبني على البيانات للأطباء والمهندسين
                </p>
              </div>

              {/* Divider */}
              <div style={{ width: '200px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8860b, transparent)', margin: '1.5rem auto' }} />

              {/* This certifies */}
              <p className="text-base mb-3" style={{ fontFamily: 'Cairo', color: '#6b7280' }}>
                يُشهد بأن المتدرب/ة
              </p>

              {/* Student Name */}
              <div className="mb-4">
                <h2 className="text-5xl font-black" style={{ fontFamily: 'Tajawal', color: '#1e3a5f', textShadow: '0 2px 4px rgba(30,58,95,0.1)' }}>
                  {studentName || 'اسم المتدرب'}
                </h2>
              </div>

              <div style={{ width: '200px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8860b, transparent)', margin: '1rem auto' }} />

              <p className="text-base mb-6 leading-relaxed" style={{ fontFamily: 'Cairo', color: '#4a5568', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
                قد أتمّ/أتمّت بنجاح جميع وحدات هذه الدورة التدريبية الإلكترونية المتكاملة
                المكوّنة من <strong>11 وحدة تعليمية</strong> تشمل التعلم الآلي، التصوير الطبي،
                معالجة اللغة الطبيعية، وأخلاقيات الذكاء الاصطناعي في الرعاية الصحية.
              </p>

              {/* Score & Date */}
              <div className="flex items-center justify-center gap-12 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-black" style={{ fontFamily: 'Tajawal', color: '#10b981' }}>
                    {score}%
                  </div>
                  <div className="text-sm" style={{ fontFamily: 'Cairo', color: '#6b7280' }}>نسبة النجاح</div>
                </div>
                <div style={{ width: '1px', height: '50px', background: 'rgba(30,58,95,0.2)' }} />
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ fontFamily: 'Tajawal', color: '#1e3a5f' }}>
                    {formatDate(completionDate)}
                  </div>
                  <div className="text-sm" style={{ fontFamily: 'Cairo', color: '#6b7280' }}>تاريخ الإتمام</div>
                </div>
              </div>

              {/* Signatures */}
              <div className="flex items-end justify-center gap-16">
                <div className="text-center">
                  <div
                    className="text-2xl mb-1"
                    style={{ fontFamily: 'Dancing Script, cursive', color: '#1e3a5f', borderBottom: '2px solid #1e3a5f', paddingBottom: '4px', minWidth: '140px' }}
                  >
                    د.م. سهيلة محيي الدين
                  </div>
                  <p className="text-xs" style={{ fontFamily: 'Cairo', color: '#6b7280' }}>مؤلفة الكتاب والدورة</p>
                </div>
                <div className="text-center">
                  <div
                    className="text-2xl mb-1"
                    style={{ fontFamily: 'Dancing Script, cursive', color: '#10b981', borderBottom: '2px solid #10b981', paddingBottom: '4px', minWidth: '140px' }}
                  >
                    المنصة التعليمية
                  </div>
                  <p className="text-xs" style={{ fontFamily: 'Cairo', color: '#6b7280' }}>منصة التعلم الإلكتروني</p>
                </div>
              </div>

              {/* Certificate ID */}
              <div className="mt-6">
                <p className="text-xs" style={{ fontFamily: 'Cairo', color: '#9ca3af' }}>
                  رقم الشهادة: AI-HC-{Date.now().toString(36).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body * { visibility: hidden; }
          #certificate-print, #certificate-print * { visibility: visible; }
          #certificate-print { position: fixed; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
}
