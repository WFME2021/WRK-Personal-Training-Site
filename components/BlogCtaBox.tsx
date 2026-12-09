import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackAssessmentCtaClick, trackGlp1ToolkitClick } from '../utils/analytics';

export interface BlogCtaBoxProps {
  eyebrow: string;
  headline: string;
  body: string;
  ctaText: string;
  ctaHref: string;
}

export const BlogCtaBox: React.FC<BlogCtaBoxProps> = ({
  eyebrow,
  headline,
  body,
  ctaText,
  ctaHref,
}) => {
  return (
    <aside
      aria-label={headline}
      className="my-10 rounded-2xl bg-[#1E3B2F] text-[#FAF8F5] p-6 sm:p-8 border border-[#C6E24A]/25 shadow-sm"
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6E24A] block mb-2.5">
        {eyebrow}
      </span>
      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAF8F5] leading-snug mb-3">
        {headline}
      </h3>
      <p className="text-sm sm:text-base text-[#FAF8F5]/90 leading-relaxed mb-5 max-w-2xl">
        {body}
      </p>
      <Link
        to={ctaHref}
        onClick={() => {
          if (ctaHref === '/assessment') trackAssessmentCtaClick();
          if (ctaHref === '/toolkit') trackGlp1ToolkitClick();
        }}
        className="inline-flex items-center gap-2 bg-[#C6E24A] hover:brightness-95 text-[#18181B] font-semibold text-xs sm:text-sm px-5 py-3 rounded-lg transition-all shadow-xs"
      >
        <span>{ctaText}</span>
        <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </aside>
  );
};
