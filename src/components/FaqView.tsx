import React from 'react';
import { getText } from '../data/i18n';
import { Language } from '../types/lumaa';

interface FaqViewProps {
  lang: Language;
  onBack: () => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ lang, onBack }) => {
  const t = (key: Parameters<typeof getText>[1]) => getText(lang, key);

  const faqs = [
    { q: t('faq_1_q'), a: t('faq_1_a'), defaultOpen: true },
    { q: t('faq_2_q'), a: t('faq_2_a') },
    { q: t('faq_3_q'), a: t('faq_3_a') },
    { q: t('faq_4_q'), a: t('faq_4_a') },
    { q: t('faq_5_q'), a: t('faq_5_a') },
    { q: t('faq_6_q'), a: t('faq_6_a') },
    { q: t('faq_7_q'), a: t('faq_7_a') },
    { q: t('faq_8_q'), a: t('faq_8_a') },
    { q: t('faq_9_q'), a: t('faq_9_a') },
    { q: t('faq_10_q'), a: t('faq_10_a') },
  ];

  return (
    <section
      id="faq"
      className="view-stage py-14 lg:py-16 bg-light-surface-container-low border-t border-light-outline-variant/30"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>{t('back_home')}</span>
          </button>
          <p className="font-label text-label-lg text-light-primary mb-1">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {t('faq_title')}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">{t('faq_desc')}</p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {faqs.map((item) => (
            <details
              key={item.q}
              open={item.defaultOpen}
              className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md"
            >
              <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">{item.q}</span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-nav-sticky"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div
                className="pt-3 mt-3 border-t border-light-outline-variant/30 font-body text-body-md text-light-on-surface-variant space-y-1.5"
                dangerouslySetInnerHTML={{ __html: item.a }}
              />
            </details>
          ))}
        </div>

        {/* Legal Basis Notice */}
        <div className="mt-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md reveal-item is-visible">
          <p className="font-label text-label-lg text-light-on-surface mb-1">{t('faq_legal_title')}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">{t('faq_legal_body')}</p>
        </div>
      </div>
    </section>
  );
};
