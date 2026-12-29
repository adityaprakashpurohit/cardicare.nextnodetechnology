import { useEffect } from 'react';
import { ArrowRight, Check, Phone, X } from 'lucide-react';
import { ArticleItem, ServiceItem } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function ModalShell({ title, onClose, children }: ModalShellProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050D1A]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (departmentValue: string) => void;
}

export function ServiceModal({ service, onClose, onBookService }: ServiceModalProps) {
  if (!service) return null;

  return (
    <ModalShell title={service.title} onClose={onClose}>
      <div className="p-7 sm:p-9 space-y-6">
        <div className="pr-10">
          <p className="text-xs font-semibold text-[#C81E1E] tabular-nums">
            Service {service.number}
            <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
            {service.typicalDuration}
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-2 tracking-tight">
            {service.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
            {service.overview}
          </p>
        </div>

        <div className="pt-5 border-t border-slate-100">
          <h4 className="font-[Outfit] text-base font-semibold text-[#0F172A] mb-3">
            What Is Included
          </h4>
          <ul className="space-y-2.5">
            {service.procedures.map((proc) => (
              <li key={proc} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{proc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-sm text-slate-600 leading-relaxed">
          <span className="font-semibold text-[#0F172A]">Preparation Note: </span>
          {service.preparationNote}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          {service.isEmergency ? (
            <a
              href="tel:+18002273461"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A51717] rounded-lg transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call +1 (800) CARDIO</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onBookService(service.departmentValue)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A51717] rounded-lg transition-colors cursor-pointer"
            >
              <span>Book {service.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
  onBookClick: () => void;
}

export function ArticleModal({ article, onClose, onBookClick }: ArticleModalProps) {
  if (!article) return null;

  return (
    <ModalShell title={article.title} onClose={onClose}>
      <div>
        <div className="aspect-[16/9] bg-slate-200 overflow-hidden rounded-t-2xl">
          <SafeImage
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={article.category}
          />
        </div>
        <div className="p-7 sm:p-9 space-y-5">
          <div>
            <p className="text-xs text-slate-500">
              <span>{article.category}</span>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              <span>{article.author}</span>
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-2 leading-tight tracking-tight">
              {article.title}
            </h3>
          </div>

          <div className="space-y-4 text-[15px] text-slate-700 leading-relaxed">
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5">
            <h4 className="font-[Outfit] text-sm font-semibold text-[#0F172A] mb-3">
              Key Clinical Takeaways
            </h4>
            <ul className="space-y-2">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">Have questions about your symptoms?</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A51717] rounded-lg transition-colors cursor-pointer"
              >
                Schedule Consultation
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

interface NoticeModalProps {
  notice: { title: string; body: string } | null;
  onClose: () => void;
}

export function NoticeModal({ notice, onClose }: NoticeModalProps) {
  if (!notice) return null;

  return (
    <ModalShell title={notice.title} onClose={onClose}>
      <div className="p-7 sm:p-8 space-y-4">
        <h3 className="text-2xl font-bold text-[#0F172A] pr-8 tracking-tight">{notice.title}</h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{notice.body}</p>
        <div className="pt-3 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
