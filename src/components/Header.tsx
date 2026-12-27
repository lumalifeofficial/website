import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  FileText,
  Globe,
  Heart,
  HelpCircle,
  Menu,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { BRAND_LOGO_URL } from '../data/products';
import { CategoryFilter, Lang, PageView } from '../types';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  activeView: PageView;
  onNavigate: (view: PageView) => void;
  onJumpCategory: (category: CategoryFilter) => void;
  cartCount: number;
  wishCount: number;
  cartPopKey: number;
  wishPopKey: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenMobileNav: () => void;
  cartBtnRef: React.RefObject<HTMLButtonElement | null>;
  wishBtnRef: React.RefObject<HTMLButtonElement | null>;
}

type DropdownId = 'merch' | 'about' | 'help' | null;

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  activeView,
  onNavigate,
  onJumpCategory,
  cartCount,
  wishCount,
  cartPopKey,
  wishPopKey,
  onOpenCart,
  onOpenWishlist,
  onOpenMobileNav,
  cartBtnRef,
  wishBtnRef,
}) => {
  const copy = UI_COPY[lang];
  const [isSticky, setIsSticky] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const clearTimers = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  };

  useEffect(() => clearTimers, []);

  const scheduleOpen = (id: DropdownId) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    if (openDropdown === id) return;
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    openTimerRef.current = window.setTimeout(() => setOpenDropdown(id), 100);
  };

  const scheduleClose = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenDropdown(null), 240);
  };

  const handleNav = (view: PageView) => {
    setOpenDropdown(null);
    onNavigate(view);
  };

  const handleCat = (category: CategoryFilter) => {
    setOpenDropdown(null);
    onJumpCategory(category);
  };

  const isMerchActive = activeView === 'merch' || activeView === 'catalog' || activeView === 'product-detail';
  const isAboutActive = activeView === 'about' || activeView === 'collaborators';
  const isHelpActive = activeView === 'socials' || activeView === 'policies' || activeView === 'faq';

  return (
    <>
      <div className="bg-light-primary text-light-on-primary py-2 px-4 text-center">
        <p className="font-label text-label-sm tracking-wide">{copy.announcement}</p>
      </div>

      <header
        className={`site-navbar sticky top-0 z-40 w-full border-b border-light-outline-variant/30 ${
          isSticky ? 'is-sticky' : ''
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2">
          {/* Brand & Mobile Menu */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label={lang === 'zh' ? '打开导航菜单' : 'Open navigation menu'}
              className="lg:hidden w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 inline-flex items-center justify-center text-light-on-surface cursor-pointer shrink-0 active:scale-95 transition-transform"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="group flex items-center gap-2 min-w-0 shrink-0 cursor-pointer text-left"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="LUMAA LIFE"
                referrerPolicy="no-referrer"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-contain border border-light-outline-variant/40 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-md text-light-on-surface tracking-tight whitespace-nowrap leading-tight">
                  LUMAA LIFE
                </span>
                <span className="hidden sm:block font-label text-[11px] text-light-secondary leading-tight whitespace-nowrap">
                  by LUMAA GROUP
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`px-3 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeView === 'home'
                  ? 'text-light-primary bg-light-surface-container-low'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              {copy.navHome}
            </button>

            {/* Merch Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => scheduleOpen('merch')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'merch'}
                onClick={() => handleNav('merch')}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isMerchActive
                    ? 'text-light-primary bg-light-surface-container-low'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{copy.navMerch}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'merch' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel absolute left-0 top-full w-64 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50 ${
                  openDropdown === 'merch' ? 'is-open' : ''
                }`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNav('catalog')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-label text-label-sm text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <SlidersHorizontal className="w-4 h-4 shrink-0" />
                    <span>{copy.ddCatalog}</span>
                  </button>
                </li>
                <li className="my-1 border-t border-light-outline-variant/30" role="separator" />
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleCat('all')}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {copy.ddAll}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleCat('饰品挂件')}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {copy.ddAcc}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleCat('包袋收纳')}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {copy.ddBag}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleCat('桌面文具')}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {copy.ddStat}
                  </button>
                </li>
              </ul>
            </div>

            {/* About Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => scheduleOpen('about')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'about'}
                onClick={() => handleNav('about')}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isAboutActive
                    ? 'text-light-primary bg-light-surface-container-low'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{copy.navAboutGroup}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel absolute left-0 top-full w-56 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50 ${
                  openDropdown === 'about' ? 'is-open' : ''
                }`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNav('about')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-light-primary shrink-0" />
                    <span>{copy.navAbout}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNav('collaborators')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-light-primary shrink-0" />
                    <span>{copy.navCreators}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Help & T&C Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => scheduleOpen('help')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'help'}
                onClick={() => handleNav('policies')}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isHelpActive
                    ? 'text-light-primary bg-light-surface-container-low'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{copy.navHelp}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'help' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel absolute right-0 top-full w-60 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50 ${
                  openDropdown === 'help' ? 'is-open' : ''
                }`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNav('socials')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-light-primary shrink-0" />
                    <span>{copy.navSocials}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNav('policies')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-light-primary shrink-0" />
                    <span>{copy.entryTcBtn}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNav('faq')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-light-primary shrink-0" />
                    <span>{copy.entryFaqBtn}</span>
                  </button>
                </li>
              </ul>
            </div>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0 font-label text-label-sm whitespace-nowrap"
            >
              <Globe className="w-4 h-4 text-light-primary" />
              <span>{lang === 'zh' ? 'EN' : '中文'}</span>
            </button>

            <button
              ref={wishBtnRef}
              type="button"
              onClick={onOpenWishlist}
              aria-label={copy.btnWishlist}
              className="relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0 whitespace-nowrap"
            >
              <Heart className="w-4 h-4 text-light-primary" />
              <span className="hidden sm:inline font-label text-label-sm">{copy.btnWishlist}</span>
              <span
                key={`wish-${wishPopKey}`}
                className="lumaa-jelly-pop inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-butter text-light-on-tertiary-container font-mono text-[12px] font-medium tabular-nums"
              >
                {wishCount}
              </span>
            </button>

            <button
              ref={cartBtnRef}
              type="button"
              onClick={onOpenCart}
              aria-label={copy.btnCart}
              className="lumaa-hover-btn inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-sm cursor-pointer shrink-0 whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-label text-label-lg">{copy.btnCart}</span>
              <span
                key={`cart-${cartPopKey}`}
                className="lumaa-jelly-pop inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-butter text-light-on-tertiary-container font-mono text-[12px] font-medium tabular-nums"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
