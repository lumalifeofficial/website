import React from 'react';
import { Mail } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { BRAND_LOGO_URL, SUPPORT_EMAIL, WHATSAPP_NUMBER } from '../data/products';
import { SOCIAL_CHANNELS } from '../data/socials';
import { Lang, PageView } from '../types';
import { SocialIcon } from './SocialIcons';

interface FooterProps {
  lang: Lang;
  onNavigate: (view: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const copy = UI_COPY[lang];
  const footerSocials = SOCIAL_CHANNELS.filter((c) => c.id !== 'wa');

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-14">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_LOGO_URL}
              alt="LUMAA LIFE"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-contain"
            />
            <div>
              <p className="font-headline text-title-lg">LUMAA LIFE</p>
              <p className="font-label text-label-sm opacity-80">{copy.footerSub}</p>
            </div>
          </div>
          <p className="font-body text-body-md opacity-85 max-w-sm leading-relaxed">
            {copy.footerDesc}
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-label-sm opacity-80">
            <button
              type="button"
              onClick={() => onNavigate('policies')}
              className="hover:opacity-100 underline underline-offset-4 cursor-pointer"
            >
              {copy.entryTcBtn}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="hover:opacity-100 underline underline-offset-4 cursor-pointer"
            >
              {copy.entryFaqBtn}
            </button>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <p className="font-title text-title-md">{copy.footerSocial}</p>
          <div className="flex flex-wrap gap-2">
            {footerSocials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 font-label text-label-sm transition-colors"
              >
                <SocialIcon id={social.id} className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'en' ? social.nameEn : social.nameZh}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <p className="font-title text-title-md">{copy.footerContact}</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-body-md hover:underline"
          >
            <span style={{ color: '#25D366' }}>
              <SocialIcon id="wa" className="w-4 h-4 shrink-0" />
            </span>
            <span>WhatsApp: 0198688608</span>
          </a>
          <a
            href={`mailto:${SUPPORT_EMAIL.toUpperCase()}`}
            className="inline-flex items-center gap-2 font-body text-body-md hover:underline"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{SUPPORT_EMAIL.toUpperCase()}</span>
          </a>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-label-sm opacity-70">
        <span>© {new Date().getFullYear()} LUMAA LIFE · LUMAA GROUP ENTERPRISE</span>
        <span>Carry a Smile ♡ · Malaysia</span>
      </div>
    </footer>
  );
};
