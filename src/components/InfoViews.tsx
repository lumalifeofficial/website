import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Cog,
  ExternalLink,
  Home as HomeIcon,
  KeyRound,
  PackageSearch,
  Palette,
  PenLine,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { FAQS, POLICIES, UI_COPY } from '../data/i18n';
import { BRAND_LOGO_URL } from '../data/products';
import { SOCIAL_CHANNELS } from '../data/socials';
import { Lang } from '../types';
import { SocialIcon } from './SocialIcons';
import { SpotlightCard } from './SpotlightCard';

interface SimpleBackProps {
  lang: Lang;
  onBack: () => void;
}

export const AboutView: React.FC<SimpleBackProps> = ({ lang, onBack }) => {
  const copy = UI_COPY[lang];
  return (
    <section className="view-enter py-14 lg:py-20 bg-gradient-to-b from-light-surface via-light-surface-container-low/50 to-light-surface">
      <div className="max-w-[1200px] mx-auto px-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.backHome}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-0.5 rounded-full bg-light-primary inline-block" />
              <p className="font-label text-label-lg text-light-primary tracking-wider">
                ABOUT US · BRAND STORY
              </p>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface tracking-tight">
              {copy.aboutTitle}
            </h2>
            <p className="font-title text-title-md text-light-secondary leading-snug">
              {copy.aboutSubtitle}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-white border border-light-outline-variant/40 px-3.5 py-3 flex items-center gap-2.5 shadow-sm">
                <span className="w-8 h-8 rounded-xl bg-light-primary-container/20 text-light-primary inline-flex items-center justify-center shrink-0">
                  <Smile className="w-4 h-4" />
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  {copy.aboutTag1}
                </span>
              </div>
              <div className="rounded-2xl bg-white border border-light-outline-variant/40 px-3.5 py-3 flex items-center gap-2.5 shadow-sm">
                <span className="w-8 h-8 rounded-xl bg-brand-butter/60 text-light-on-tertiary-container inline-flex items-center justify-center shrink-0">
                  <PenLine className="w-4 h-4" />
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  {copy.aboutTag2}
                </span>
              </div>
              <div className="rounded-2xl bg-white border border-light-outline-variant/40 px-3.5 py-3 flex items-center gap-2.5 shadow-sm">
                <span className="w-8 h-8 rounded-xl bg-light-secondary-container/70 text-light-secondary inline-flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4" />
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  {copy.aboutTag3}
                </span>
              </div>
              <div className="rounded-2xl bg-white border border-light-outline-variant/40 px-3.5 py-3 flex items-center gap-2.5 shadow-sm">
                <span className="w-8 h-8 rounded-xl bg-light-primary-container/20 text-light-primary inline-flex items-center justify-center shrink-0">
                  <HomeIcon className="w-4 h-4" />
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  {copy.aboutTag4}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] p-1 bg-gradient-to-br from-light-primary/25 via-light-outline-variant/40 to-brand-butter/70 shadow-md">
              <div className="rounded-[24px] bg-white p-6 lg:p-10 flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <img
                      src={BRAND_LOGO_URL}
                      alt="LUMAA LIFE"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-xl object-contain border border-light-outline-variant/40"
                    />
                    <span className="font-mono text-mono-md text-light-secondary tracking-wide">
                      LUMAA GROUP ENTERPRISE
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-brand-cream border border-light-outline-variant/40 font-mono text-mono-md text-light-primary">
                    CARRY A SMILE ♡
                  </span>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="pl-1">
                    <p className="font-mono text-mono-md text-light-primary/80 mb-1.5">
                      01. ORIGIN
                    </p>
                    <p className="font-body text-body-lg text-light-on-surface leading-relaxed">
                      {copy.aboutP1}
                    </p>
                  </div>
                  <div className="pl-1 pt-4 border-t border-light-outline-variant/30">
                    <p className="font-mono text-mono-md text-light-secondary mb-1.5">
                      02. PHILOSOPHY
                    </p>
                    <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                      {copy.aboutP2}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-mono-md text-light-secondary">
                    MALAYSIA · ORIGINAL DESIGN
                  </span>
                  <span className="font-label text-label-sm text-light-primary">
                    {copy.aboutMotto}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CollaboratorsView: React.FC<SimpleBackProps> = ({ lang, onBack }) => {
  const copy = UI_COPY[lang];
  return (
    <section className="view-enter py-14 lg:py-20 lumaa-dark-gradient text-dark-on-surface min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-surface-container-high border border-dark-outline-variant/50 text-dark-on-surface font-label text-label-sm hover:bg-dark-surface-container-highest cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.backHome}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-label text-label-lg text-dark-tertiary mb-1">
              IP CREATORS &amp; PRE-ORDER FLOW
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              {copy.ch2Title}
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
            {copy.ch2Desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SpotlightCard className="rounded-2xl p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-4">
            <div>
              <div className="w-11 h-11 rounded-xl bg-dark-surface-container-high flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-dark-tertiary" />
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                {copy.ip1Title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                {copy.ip1Desc}
              </p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">CO-CREATE · 01</span>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-4">
            <div>
              <div className="w-11 h-11 rounded-xl bg-dark-surface-container-high flex items-center justify-center mb-4">
                <Cog className="w-6 h-6 text-dark-primary" />
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                {copy.ip2Title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                {copy.ip2Desc}
              </p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">PRODUCTION · 02</span>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-4">
            <div>
              <div className="w-11 h-11 rounded-xl bg-dark-surface-container-high flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-dark-secondary" />
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                {copy.ip3Title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                {copy.ip3Desc}
              </p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">TRUST · LUMAA GROUP</span>
          </SpotlightCard>
        </div>

        <div className="mt-10 pt-8 border-t border-dark-outline-variant/30 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-5">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{copy.step1Eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{copy.step1Title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant">{copy.step1Desc}</p>
          </div>
          <div className="rounded-2xl bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-5">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{copy.step2Eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{copy.step2Title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant">{copy.step2Desc}</p>
          </div>
          <div className="rounded-2xl bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-5">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{copy.step3Eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{copy.step3Title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant">{copy.step3Desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const SocialsView: React.FC<SimpleBackProps> = ({ lang, onBack }) => {
  const copy = UI_COPY[lang];
  const [trackingNo, setTrackingNo] = useState('');
  const cleaned = trackingNo.trim();
  const trackingUrl = cleaned
    ? `https://www.tracking.my/track/${encodeURIComponent(cleaned)}`
    : 'https://www.tracking.my/';

  return (
    <section className="view-enter py-14 lg:py-20 lumaa-social-gradient min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-12">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{copy.backHome}</span>
          </button>

          <div className="mb-8">
            <p className="font-label text-label-lg text-light-primary mb-1">
              OFFICIAL CHANNELS &amp; SUPPORT
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {copy.ch4Title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOCIAL_CHANNELS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lumaa-social-card rounded-2xl bg-white border border-light-outline-variant/50 p-5 flex items-center gap-4 shadow-sm"
              >
                <div
                  className="lumaa-social-logo w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm text-white"
                  style={{ background: social.bgStyle }}
                >
                  <SocialIcon id={social.id} className={social.id === 'xhs' ? 'w-8 h-8' : 'w-6 h-6'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {lang === 'en' ? social.nameEn : social.nameZh}
                  </p>
                  <p className="font-label text-label-sm text-light-secondary truncate">
                    {lang === 'en' ? social.descEn : social.descZh}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-light-primary lumaa-social-arrow shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Parcel Tracking Redirect Card */}
        <div className="rounded-[28px] bg-gradient-to-br from-white via-light-surface-container-low to-brand-butter/30 border border-light-outline-variant/60 p-6 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 text-light-primary">
              <PackageSearch className="w-5 h-5" />
              <span className="font-label text-label-lg">{copy.trackEyebrow}</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {copy.trackTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {copy.trackDesc}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={trackingNo}
                onChange={(e) => setTrackingNo(e.target.value)}
                placeholder={copy.trackPlaceholder}
                className="flex-1 rounded-full bg-white border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/15"
              />
              <a
                href={trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lumaa-hover-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg whitespace-nowrap"
              >
                <span>{copy.trackBtn}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {copy.trackQuick}
              </span>
              <a
                href="https://www.tracking.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
              >
                Tracking.my
              </a>
              <a
                href="https://www.jtexpress.my/tracking"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
              >
                J&amp;T Express
              </a>
              <a
                href="https://tracking.pos.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-white border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
              >
                PosLaju
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const PoliciesView: React.FC<SimpleBackProps> = ({ lang, onBack }) => {
  const copy = UI_COPY[lang];
  const policies = POLICIES[lang];

  return (
    <section className="view-enter py-14 lg:py-16 bg-light-surface min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{copy.backHome}</span>
          </button>
          <p className="font-label text-label-lg text-light-primary mb-1">TERMS &amp; CONDITIONS</p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {copy.tcTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            {copy.tcDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {policies.map((policy, idx) => (
            <article
              key={policy.title}
              className={`lumaa-hover-card rounded-2xl border border-light-outline-variant/50 p-6 ${
                idx === policies.length - 1
                  ? 'md:col-span-2 bg-light-surface-container-low'
                  : 'bg-white'
              }`}
            >
              <h3 className="font-title text-title-md text-light-primary mb-2">{policy.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {policy.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FaqView: React.FC<SimpleBackProps> = ({ lang, onBack }) => {
  const copy = UI_COPY[lang];
  const faqs = FAQS[lang];
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="view-enter py-14 lg:py-16 bg-light-surface-container-low min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{copy.backHome}</span>
          </button>
          <p className="font-label text-label-lg text-light-primary mb-1">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {copy.faqTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">{copy.faqDesc}</p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-white border border-light-outline-variant/50 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-light-surface-container-low/40 transition-colors"
                >
                  <span className="font-title text-title-md text-light-on-surface">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-light-primary' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-light-outline-variant/30 font-body text-body-md text-light-on-surface-variant space-y-2 leading-relaxed">
                    {faq.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl bg-white border border-light-outline-variant/50 p-5">
          <p className="font-label text-label-lg text-light-on-surface mb-1">
            {copy.faqLegalTitle}
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {copy.faqLegalBody}
          </p>
        </div>
      </div>
    </section>
  );
};
