import React from 'react';
import { I18N } from '../data/i18n';
import { LUMAA_LOGO_URL } from '../data/products';
import type { Lang } from '../types';
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XhsFooterIcon,
} from './SocialIcons';

export const Footer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const dict = I18N[lang];
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-3">
            <img
              src={LUMAA_LOGO_URL}
              alt="LUMAA LIFE"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-DEFAULT object-cover"
            />
            <div>
              <p className="font-headline text-title-lg">LUMAA LIFE</p>
              <p className="font-label text-label-sm opacity-80">{dict.footer_sub}</p>
            </div>
          </div>
          <p className="font-body text-body-md opacity-85 max-w-sm">{dict.footer_desc}</p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-title text-title-md mb-1">{dict.footer_social}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://www.instagram.com/lumaalife?igsh=MXVydGF4aHMwc3N3ZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/20 font-label text-label-sm transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/share/1Dte1ddjKg/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/20 font-label text-label-sm transition-colors"
            >
              <FacebookIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Facebook</span>
            </a>
            <a
              href="https://xhslink.com/m/3S6djVTHWs7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/20 font-label text-label-sm transition-colors"
            >
              <XhsFooterIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{dict.soc_xhs_title}</span>
            </a>
            <a
              href="https://www.tiktok.com/@lumaa.life?_r=1&_t=ZS-97w75Xfuvdx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/20 font-label text-label-sm transition-colors"
            >
              <TikTokIcon className="w-3.5 h-3.5 shrink-0" />
              <span>TikTok</span>
            </a>
            <a
              href="https://t.me/LUMAALIFE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/20 font-label text-label-sm transition-colors"
            >
              <TelegramIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Telegram</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <p className="font-title text-title-md mb-1">{dict.footer_contact}</p>
          <a
            href="https://wa.me/60198688608"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-body-md hover:underline"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" style={{ color: '#25D366' }} />
            <span>WhatsApp: 0198688608</span>
          </a>
          <a
            href="mailto:LUMAALIFE@GMAIL.COM"
            className="inline-flex items-center gap-2 font-body text-body-md hover:underline"
          >
            <span className="material-symbols-outlined text-[18px]">mail</span>
            <span>LUMAALIFE@GMAIL.COM</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
