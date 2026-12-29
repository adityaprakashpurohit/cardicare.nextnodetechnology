import { Activity, ArrowRight, BookOpen, Calendar, Rss, Salad } from 'lucide-react';
import { ArticleItem, ARTICLES } from '../data/clinicData';

interface InsightsSectionProps {
  onReadArticle: (article: ArticleItem) => void;
}

export function InsightsSection({ onReadArticle }: InsightsSectionProps) {
  const articleByIndex = (idx: number) => ARTICLES[idx] ?? ARTICLES[0];

  return (
    <section id="blog" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <Rss className="w-3.5 h-3.5" aria-hidden="true" />
            Health Blog
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
            Heart Health Insights
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Expert articles on cardiology, preventive care, healthy living, and the latest in heart
            health research.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article className="blog-card">
            <div className="blog-img h-48 bg-gradient-to-br from-red-500 to-red-700 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="rgba(255,255,255,0.2)" aria-hidden="true">
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </div>
              <div className="absolute top-3 left-3 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Heart Health
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                May 15, 2026
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2 leading-tight">
                10 Early Warning Signs of Heart Disease You Shouldn&apos;t Ignore
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Learn the subtle symptoms that could indicate cardiovascular issues and when to seek
                immediate medical attention.
              </p>
              <button
                type="button"
                onClick={() => onReadArticle(articleByIndex(0))}
                className="text-red-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
              >
                Read Article <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="blog-card">
            <div className="blog-img h-48 bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity
                  style={{ width: '80px', height: '80px', stroke: 'rgba(255,255,255,0.2)' }}
                  aria-hidden="true"
                />
              </div>
              <div className="absolute top-3 left-3 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Preventive Care
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                April 28, 2026
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2 leading-tight">
                How to Lower Your Blood Pressure Naturally: A Cardiologist&apos;s Guide
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Evidence-based lifestyle changes that can significantly reduce blood pressure without
                relying solely on medication.
              </p>
              <button
                type="button"
                onClick={() => onReadArticle(articleByIndex(1))}
                className="text-red-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
              >
                Read Article <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="blog-card">
            <div className="blog-img h-48 bg-gradient-to-br from-green-500 to-green-700 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Salad
                  style={{ width: '80px', height: '80px', stroke: 'rgba(255,255,255,0.2)' }}
                  aria-hidden="true"
                />
              </div>
              <div className="absolute top-3 left-3 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Healthy Living
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                April 10, 2026
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2 leading-tight">
                The Mediterranean Diet &amp; Heart Health: What the Science Says
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Exploring decades of research on how the Mediterranean eating pattern protects against
                cardiovascular disease.
              </p>
              <button
                type="button"
                onClick={() => onReadArticle(articleByIndex(2))}
                className="text-red-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
              >
                Read Article <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => onReadArticle(articleByIndex(0))}
            className="btn-outline-dark"
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}
