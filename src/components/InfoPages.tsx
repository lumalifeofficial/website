import React, { useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { LUMAA_LOGO_URL } from '../data/products';
import type { Lang } from '../types';
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XhsIcon,
} from './SocialIcons';

export const AboutView: React.FC<{ lang: Lang; onBack: () => void }> = ({ lang, onBack }) => {
  const dict = I18N[lang];
  return (
    <section
      id="about"
      className="view-stage py-10 sm:py-14 lg:py-20 bg-gradient-to-b from-light-surface via-light-surface-container-low/50 to-light-surface border-b border-light-outline-variant/30"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 sm:mb-6 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{dict.back_home}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-0.5 rounded-full bg-light-primary inline-block" aria-hidden="true" />
              <p className="font-label text-label-lg text-light-primary tracking-wider">{dict.about_eyebrow}</p>
            </div>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface tracking-tight">
              {dict.about_title}
            </h2>

            <p className="font-title text-title-md text-light-secondary leading-snug">{dict.about_subtitle}</p>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2">
              {[
                { icon: 'toys', label: dict.about_tag_1, bg: 'bg-light-primary-container/60 text-light-primary' },
                { icon: 'edit_note', label: dict.about_tag_2, bg: 'bg-brand-butter/60 text-light-on-tertiary-container' },
                { icon: 'key', label: dict.about_tag_3, bg: 'bg-light-secondary-container/70 text-light-secondary' },
                { icon: 'cottage', label: dict.about_tag_4, bg: 'bg-light-primary-container/60 text-light-primary' },
              ].map((pillar) => (
                <div
                  key={pillar.icon}
                  className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/40 px-3 py-2.5 sm:px-3.5 sm:py-3 flex items-center gap-2 sm:gap-2.5 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className={`w-8 h-8 rounded-DEFAULT ${pillar.bg} inline-flex items-center justify-center shrink-0`}>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {pillar.icon}
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface leading-tight">{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl p-1 bg-gradient-to-br from-light-primary/25 via-light-outline-variant/40 to-brand-butter/70 shadow-md">
              <div className="rounded-xl bg-light-surface-container-lowest p-4 sm:p-gutter-lg lg:p-10 flex flex-col gap-5 sm:gap-6">
                <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-light-outline-variant/30">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <img
                      src={LUMAA_LOGO_URL}
                      alt="LUMAA LIFE"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant/40 shrink-0"
                    />
                    <span className="font-mono text-[12px] sm:text-mono-md text-light-secondary tracking-wide truncate">
                      LUMAA GROUP ENTERPRISE
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-brand-cream border border-light-outline-variant/40 font-mono text-[12px] sm:text-mono-md text-light-primary shrink-0">
                    CARRY A SMILE ♡
                  </span>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="border-l-2 border-light-primary/35 pl-5">
                    <p className="font-mono text-mono-md text-light-primary/80 mb-1.5">01 · ORIGIN</p>
                    <p className="font-body text-body-lg text-light-on-surface leading-relaxed">{dict.about_p1}</p>
                  </div>

                  <div className="border-l-2 border-brand-butter pl-5">
                    <p className="font-mono text-mono-md text-light-secondary mb-1.5">02 · PHILOSOPHY</p>
                    <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                      {dict.about_p2}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-mono-md text-light-secondary">MALAYSIA · ORIGINAL DESIGN</span>
                  <span className="font-label text-label-sm text-light-primary">{dict.about_motto}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CollaboratorsView: React.FC<{ lang: Lang; onBack: () => void }> = ({ lang, onBack }) => {
  const dict = I18N[lang];
  const gridRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);
    });
  };

  const handleMouseLeave = () => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
      card.style.setProperty('--card-mouse-x', '-500px');
      card.style.setProperty('--card-mouse-y', '-500px');
    });
  };

  return (
    <section id="collaborators" className="view-stage py-10 sm:py-14 lg:py-20 lumaa-dark-gradient text-dark-on-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 sm:mb-6 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-surface-container-high border border-dark-outline-variant/50 text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-highest cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{dict.back_home}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md mb-7 sm:mb-10">
          <div>
            <p className="font-label text-label-lg text-dark-tertiary mb-1">IP CREATORS &amp; PRE-ORDER FLOW</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              {dict.ch2_title}
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">{dict.ch2_desc}</p>
        </div>

        <div
          ref={gridRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg"
        >
          <article className="spotlight-card rounded-md p-gutter-lg border border-dark-outline-variant/40 flex flex-col justify-between gap-gutter-md">
            <div>
              <div className="w-11 h-11 rounded-DEFAULT bg-dark-surface-container-high flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[24px] text-dark-tertiary">palette</span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{dict.ip1_title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">{dict.ip1_desc}</p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">CO-CREATE · 01</span>
          </article>

          <article className="spotlight-card rounded-md p-gutter-lg border border-dark-outline-variant/40 flex flex-col justify-between gap-gutter-md">
            <div>
              <div className="w-11 h-11 rounded-DEFAULT bg-dark-surface-container-high flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[24px] text-dark-primary">
                  precision_manufacturing
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{dict.ip2_title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">{dict.ip2_desc}</p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">PRODUCTION · 02</span>
          </article>

          <article className="spotlight-card rounded-md p-gutter-lg border border-dark-outline-variant/40 flex flex-col justify-between gap-gutter-md">
            <div>
              <div className="w-11 h-11 rounded-DEFAULT bg-dark-surface-container-high flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[24px] text-dark-secondary">verified_user</span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{dict.ip3_title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">{dict.ip3_desc}</p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">TRUST · LUMAA GROUP</span>
          </article>
        </div>

        <div className="mt-10 pt-8 border-t border-dark-outline-variant/30 grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="rounded-md bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-gutter-md">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{dict.step1_eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{dict.step1_title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">{dict.step1_desc}</p>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-gutter-md">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{dict.step2_eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{dict.step2_title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">{dict.step2_desc}</p>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/90 border border-dark-outline-variant/30 p-gutter-md">
            <p className="font-mono text-mono-md text-dark-tertiary mb-1">{dict.step3_eyebrow}</p>
            <p className="font-title text-title-md text-dark-on-surface mb-1">{dict.step3_title}</p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">{dict.step3_desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const SocialsView: React.FC<{ lang: Lang; onBack: () => void }> = ({ lang, onBack }) => {
  const dict = I18N[lang];
  const [trackingCode, setTrackingCode] = useState('');
  const trackAnchorRef = useRef<HTMLAnchorElement>(null);

  const trackingUrl = trackingCode.trim()
    ? `https://www.tracking.my/track/${encodeURIComponent(trackingCode.trim())}`
    : 'https://www.tracking.my/';

  return (
    <section id="socials" className="view-stage py-10 sm:py-14 lg:py-20 lumaa-social-gradient border-b border-light-outline-variant/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg flex flex-col gap-8 sm:gap-12">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-5 sm:mb-6 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>{dict.back_home}</span>
          </button>

          <div className="mb-6 sm:mb-8">
            <p className="font-label text-label-lg text-light-primary mb-1">OFFICIAL CHANNELS &amp; SUPPORT</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {dict.ch4_title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-gutter-md">
            <a
              href="https://www.instagram.com/lumaalife?igsh=MXVydGF4aHMwc3N3ZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex items-center gap-4"
            >
              <div
                className="lumaa-social-logo w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 shadow-sm"
                style={{ background: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)' }}
              >
                <InstagramIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">Instagram</p>
                <p className="font-label text-label-sm text-light-secondary truncate">{dict.soc_ig}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-primary lumaa-social-arrow shrink-0">
                arrow_outward
              </span>
            </a>

            <a
              href="https://www.facebook.com/share/1Dte1ddjKg/"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex items-center gap-4"
            >
              <div
                className="lumaa-social-logo w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: '#1877F2' }}
              >
                <FacebookIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">Facebook</p>
                <p className="font-label text-label-sm text-light-secondary truncate">{dict.soc_fb}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-primary lumaa-social-arrow shrink-0">
                arrow_outward
              </span>
            </a>

            <a
              href="https://xhslink.com/m/3S6djVTHWs7"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex items-center gap-4"
            >
              <div
                className="lumaa-social-logo w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: '#FF2442' }}
              >
                <XhsIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">{dict.soc_xhs_title}</p>
                <p className="font-label text-label-sm text-light-secondary truncate">{dict.soc_xhs}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-primary lumaa-social-arrow shrink-0">
                arrow_outward
              </span>
            </a>

            <a
              href="https://www.tiktok.com/@lumaa.life?_r=1&_t=ZS-97w75Xfuvdx"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex items-center gap-4"
            >
              <div
                className="lumaa-social-logo w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: '#111111' }}
              >
                <TikTokIcon className="w-6 h-6" multicolor />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">TikTok</p>
                <p className="font-label text-label-sm text-light-secondary truncate">{dict.soc_tt}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-primary lumaa-social-arrow shrink-0">
                arrow_outward
              </span>
            </a>

            <a
              href="https://t.me/LUMAALIFE"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex items-center gap-4"
            >
              <div
                className="lumaa-social-logo w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: '#229ED9' }}
              >
                <TelegramIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">Telegram</p>
                <p className="font-label text-label-sm text-light-secondary truncate">{dict.soc_tg}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-primary lumaa-social-arrow shrink-0">
                arrow_outward
              </span>
            </a>

            <a
              href="https://wa.me/60198688608"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex items-center gap-4"
            >
              <div
                className="lumaa-social-logo w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: '#25D366' }}
              >
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">WhatsApp</p>
                <p className="font-label text-label-sm text-light-secondary truncate">{dict.soc_wa}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-primary lumaa-social-arrow shrink-0">
                arrow_outward
              </span>
            </a>
          </div>
        </div>

        {/* Parcel Tracking Redirect Card */}
        <div
          id="tracking"
          className="rounded-xl bg-gradient-to-br from-light-surface-container-lowest via-light-surface-container-low to-brand-butter/30 border border-light-outline-variant/60 p-5 sm:p-gutter-lg lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-center"
        >
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-2 text-light-primary">
              <span className="material-symbols-outlined text-[20px]">package_2</span>
              <span className="font-label text-label-lg">{dict.track_eyebrow}</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {dict.track_title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">{dict.track_desc}</p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                trackAnchorRef.current?.click();
              }}
              className="flex flex-col sm:flex-row gap-gutter-sm"
            >
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder={dict.track_placeholder}
                className="flex-1 min-h-[46px] rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
              />
              <a
                ref={trackAnchorRef}
                href={trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lumaa-hover-btn min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg whitespace-nowrap"
              >
                <span>{dict.track_btn}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-body-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">{dict.track_quick}</span>
              <a
                href="https://www.tracking.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
              >
                Tracking.my
              </a>
              <a
                href="https://www.jtexpress.my/tracking"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
              >
                J&amp;T Express
              </a>
              <a
                href="https://tracking.pos.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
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

export const PoliciesView: React.FC<{ lang: Lang; onBack: () => void }> = ({ lang, onBack }) => {
  const dict = I18N[lang];
  return (
    <section id="policies" className="view-stage py-10 sm:py-14 lg:py-16 bg-light-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>{dict.back_home}</span>
          </button>
          <p className="font-label text-label-lg text-light-primary mb-1">TERMS &amp; CONDITIONS</p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {dict.tc_title}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">{dict.tc_desc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-gutter-md">
          {dict.tc_items.map((item, idx) => (
            <article
              key={item.title}
              className={`lumaa-hover-card rounded-md border border-light-outline-variant/50 p-4 sm:p-gutter-lg ${
                idx === dict.tc_items.length - 1
                  ? 'md:col-span-2 bg-light-surface-container-low'
                  : 'bg-light-surface-container-lowest'
              }`}
            >
              <h3 className="font-title text-title-md text-light-primary mb-2">{item.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FaqView: React.FC<{ lang: Lang; onBack: () => void }> = ({ lang, onBack }) => {
  const dict = I18N[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="view-stage py-10 sm:py-14 lg:py-16 bg-light-surface-container-low border-t border-light-outline-variant/30"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>{dict.back_home}</span>
          </button>
          <p className="font-label text-label-lg text-light-primary mb-1">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-2">
            {dict.faq_title}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">{dict.faq_desc}</p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {dict.faq_items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-3.5 sm:p-gutter-md"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full min-h-[44px] flex items-center justify-between gap-gutter-md cursor-pointer text-left"
                >
                  <span className="font-title text-title-md text-light-on-surface">{item.q}</span>
                  <span
                    className={`material-symbols-outlined text-light-on-surface-variant transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-3 mt-3 border-t border-light-outline-variant/30 font-body text-body-md text-light-on-surface-variant space-y-1.5">
                    {item.a.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md">
          <p className="font-label text-label-lg text-light-on-surface mb-1">{dict.faq_legal_title}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">{dict.faq_legal_body}</p>
        </div>
      </div>
    </section>
  );
};
