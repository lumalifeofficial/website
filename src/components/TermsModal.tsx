import React, { useEffect, useRef, useState } from 'react';
import { getText } from '../data/i18n';
import { LUMAA_LOGO_URL } from '../data/products';
import { Language } from '../types/lumaa';

interface TermsModalProps {
  lang: Language;
  isOpen: boolean;
  onAccept: () => void;
  onViewPolicies: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ lang, isOpen, onAccept, onViewPolicies }) => {
  const t = (key: Parameters<typeof getText>[1]) => getText(lang, key);
  const [closing, setClosing] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen || closing) return;
    const card = cardRef.current;
    if (!card) return;

    let scale = 0.8;
    let velocity = 0;
    const target = 1;
    const stiffness = 260;
    const damping = 20;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;
      const force = -stiffness * (scale - target) - damping * velocity;
      velocity += force * dt;
      scale += velocity * dt;
      const progress = Math.min(1, Math.max(0, (scale - 0.8) / 0.2));
      card.style.opacity = progress.toFixed(3);
      card.style.transform = `scale(${scale.toFixed(4)})`;

      if (Math.abs(target - scale) > 0.0005 || Math.abs(velocity) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, closing]);

  if (!isOpen && !closing) return null;

  const handleClose = (callback: () => void) => {
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      callback();
    }, 230);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{
        backgroundColor: closing ? 'rgba(30, 27, 21, 0)' : 'rgba(30, 27, 21, 0.45)',
        transition: 'background-color 280ms ease-out',
      }}
    >
      <div
        ref={cardRef}
        className="w-full max-w-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-6 shadow-2xl"
        style={
          closing
            ? {
                transition: 'opacity 220ms ease-out, transform 220ms ease-out',
                opacity: 0,
                transform: 'scale(0.92)',
              }
            : { opacity: 0, transform: 'scale(0.8)', willChange: 'transform, opacity' }
        }
      >
        <div className="flex items-center gap-3 mb-3">
          {logoError ? (
            <div className="w-10 h-10 rounded-DEFAULT bg-brand-butter flex items-center justify-center font-headline text-light-primary text-xs">
              LL
            </div>
          ) : (
            <img
              src={LUMAA_LOGO_URL}
              alt="LUMAA LIFE"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant/40"
            />
          )}
          <div>
            <p className="font-label text-label-sm text-light-primary">USER AGREEMENT</p>
            <h2 id="terms-modal-title" className="font-title text-title-lg text-light-on-surface">
              {t('terms_title')}
            </h2>
          </div>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed mb-5">{t('terms_body')}</p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => handleClose(onViewPolicies)}
            className="px-4 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm cursor-pointer"
          >
            {t('terms_view')}
          </button>
          <button
            type="button"
            onClick={() => handleClose(onAccept)}
            className="px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm shadow-sm cursor-pointer"
          >
            {t('terms_accept')}
          </button>
        </div>
      </div>
    </div>
  );
};
