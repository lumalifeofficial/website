import React from 'react';
import {
  FileText,
  HelpCircle,
  Home,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { BRAND_LOGO_URL } from '../data/products';
import { Lang, PageView } from '../types';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  activeView: PageView;
  onNavigate: (view: PageView) => void;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  activeView,
  onNavigate,
}) => {
  const copy = UI_COPY[lang];

  const items: Array<{ view: PageView; label: string; icon: React.ReactNode }> = [
    { view: 'home', label: copy.navHome, icon: <Home className="w-4 h-4" /> },
    { view: 'merch', label: copy.navMerch, icon: <Store className="w-4 h-4" /> },
    { view: 'catalog', label: copy.ddCatalog, icon: <SlidersHorizontal className="w-4 h-4" /> },
    { view: 'about', label: copy.navAbout, icon: <Sparkles className="w-4 h-4" /> },
    { view: 'collaborators', label: copy.navCreators, icon: <ShieldCheck className="w-4 h-4" /> },
    { view: 'socials', label: copy.navSocials, icon: <MessageSquare className="w-4 h-4" /> },
    { view: 'policies', label: copy.entryTcBtn, icon: <FileText className="w-4 h-4" /> },
    { view: 'faq', label: copy.entryFaqBtn, icon: <HelpCircle className="w-4 h-4" /> },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        className="fixed inset-0 bg-[#1E1B15]/45 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative w-72 max-w-[85vw] h-full bg-light-surface-container-lowest shadow-2xl flex flex-col justify-between p-5 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-light-outline-variant/40">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND_LOGO_URL}
                alt="LUMAA LIFE"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-xl object-contain border border-light-outline-variant/40"
              />
              <div>
                <p className="font-headline text-title-md text-light-on-surface leading-tight">
                  LUMAA LIFE
                </p>
                <p className="font-label text-[11px] text-light-secondary">by LUMAA GROUP</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="w-8 h-8 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {items.map((item) => {
              const active = activeView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => {
                    onNavigate(item.view);
                    onClose();
                  }}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-label text-label-lg text-left transition-colors cursor-pointer ${
                    active
                      ? 'lumaa-ribbon-gradient text-light-on-primary shadow-sm'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-6 border-t border-light-outline-variant/40 text-label-sm text-light-secondary">
          <p>Carry a Smile ♡</p>
          <p className="mt-1">WhatsApp: 019-868 8608</p>
        </div>
      </aside>
    </div>
  );
};
