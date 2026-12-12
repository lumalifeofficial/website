import React, { useEffect, useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { LUMAA_LOGO_URL } from '../data/products';
import type { Lang, PageView } from '../types';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  onJumpToMerchFilter: (filter: string) => void;
  wishlistCount: number;
  cartCount: number;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  isSticky: boolean;
  isMobile: boolean;
  onSearchProducts: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  currentView,
  onNavigate,
  onJumpToMerchFilter,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
  isSticky,
  isMobile,
  onSearchProducts,
}) => {
  const dict = I18N[lang];
  const [openMenu, setOpenMenu] = useState<'merch' | 'about' | 'help' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const cartBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Close mobile drawer automatically if switching from mobile to desktop viewport
  useEffect(() => {
    if (!isMobile) {
      setMobileMenuOpen(false);
    }
  }, [isMobile]);

  // Magnetic hover effect on Cart CTA (fine pointer devices only)
  useEffect(() => {
    const btn = cartBtnRef.current;
    if (!btn) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches || isMobile) {
      btn.style.transform = '';
      return;
    }
    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const triggerRadius = Math.max(rect.width, rect.height) / 2 + 80;
      if (dist < triggerRadius) {
        const tx = Math.max(-12, Math.min(12, dx * 0.3));
        const ty = Math.max(-12, Math.min(12, dy * 0.3));
        btn.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      } else {
        btn.style.transform = 'translate3d(0, 0, 0)';
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  const scheduleOpen = (menu: 'merch' | 'about' | 'help') => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    openTimerRef.current = window.setTimeout(() => {
      setOpenMenu(menu);
    }, 120);
  };

  const scheduleClose = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 300);
  };

  const isMerchActive =
    currentView === 'merch' || currentView === 'catalog' || currentView === 'product-detail';
  const isAboutActive = currentView === 'about' || currentView === 'collaborators';
  const isHelpActive =
    currentView === 'policies' || currentView === 'faq' || currentView === 'socials';

  const handleNavClick = (view: PageView) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className={`bg-light-primary text-light-on-primary ${isMobile ? 'py-1.5 px-3' : 'py-2 px-gutter-lg'} text-center`}>
        <p className={`font-label ${isMobile ? 'text-[11px] leading-snug' : 'text-label-sm'} tracking-wide`}>
          {dict.announcement}
        </p>
      </div>

      {/* Sticky Navbar */}
      <header
        id="site-header"
        className={`site-navbar sticky top-0 z-40 w-full border-b border-light-outline-variant/30 ${
          isSticky ? 'is-sticky' : ''
        }`}
      >
        <div
          className={`max-w-[1200px] mx-auto ${
            isMobile ? 'px-3 gap-1.5' : 'px-gutter-lg gap-gutter-sm'
          } h-full flex items-center justify-between`}
        >
          {/* Left: Mobile Menu Button (mobile) + Brand Mark */}
          <div className="flex items-center gap-2 min-w-0">
            {isMobile && (
              <button
                type="button"
                id="open-mobile-nav-btn"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={lang === 'en' ? 'Open navigation menu' : '打开导航菜单'}
                aria-expanded={mobileMenuOpen}
                className="w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 inline-flex items-center justify-center text-light-on-surface cursor-pointer shrink-0 active:scale-95 transition-transform"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>
            )}

            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className={`group flex items-center ${isMobile ? 'gap-2 min-w-0' : 'gap-gutter-sm shrink-0'}`}
            >
              <img
                src={LUMAA_LOGO_URL}
                alt="LUMAA LIFE Logo"
                referrerPolicy="no-referrer"
                className={`${
                  isMobile ? 'w-8 h-8' : 'w-10 h-10'
                } rounded-DEFAULT object-cover border border-light-outline-variant/40 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105 shrink-0`}
              />
              {isMobile ? (
                <span className="font-headline text-title-md text-light-on-surface tracking-tight leading-none truncate">
                  LUMAA LIFE
                </span>
              ) : (
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-title-md text-light-on-surface tracking-tight leading-tight whitespace-nowrap">
                    LUMAA LIFE
                  </span>
                  <span className="font-label text-label-sm text-light-secondary leading-tight whitespace-nowrap">
                    by LUMAA GROUP
                  </span>
                </div>
              )}
            </a>
          </div>

          {/* Desktop Navigation */}
          {!isMobile && (
            <nav ref={navRef} aria-label="Main Navigation" className="hidden lg:flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`page-nav-btn px-2.5 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                currentView === 'home'
                  ? 'text-light-primary bg-light-surface-container-low'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              {dict.nav_home}
            </button>

            {/* Merch Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => scheduleOpen('merch')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => handleNavClick('merch')}
                aria-haspopup="true"
                aria-expanded={openMenu === 'merch'}
                className={`page-nav-btn inline-flex items-center gap-0.5 px-2.5 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isMerchActive
                    ? 'text-light-primary bg-light-surface-container-low'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{dict.nav_merch}</span>
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel ${
                  openMenu === 'merch' ? 'is-open' : ''
                } absolute left-0 top-full w-64 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('catalog')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-label text-label-sm text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                      tune
                    </span>
                    <span>{dict.dd_catalog}</span>
                  </button>
                </li>
                <li className="my-1 border-t border-light-outline-variant/30" role="separator" />
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onJumpToMerchFilter('all');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {dict.dd_all}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onJumpToMerchFilter('饰品挂件');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {dict.dd_acc}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onJumpToMerchFilter('包袋收纳');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {dict.dd_bag}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onJumpToMerchFilter('桌面文具');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {dict.dd_stat}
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
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((prev) => (prev === 'about' ? null : 'about'));
                }}
                aria-haspopup="true"
                aria-expanded={openMenu === 'about'}
                className={`page-nav-btn inline-flex items-center gap-0.5 px-2.5 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isAboutActive
                    ? 'text-light-primary bg-light-surface-container-low'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{dict.nav_about_group}</span>
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel ${
                  openMenu === 'about' ? 'is-open' : ''
                } absolute left-0 top-full w-56 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('about')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      auto_awesome
                    </span>
                    <span>{dict.nav_about}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('collaborators')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      verified
                    </span>
                    <span>{dict.nav_creators}</span>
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
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((prev) => (prev === 'help' ? null : 'help'));
                }}
                aria-haspopup="true"
                aria-expanded={openMenu === 'help'}
                className={`page-nav-btn inline-flex items-center gap-0.5 px-2.5 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isHelpActive
                    ? 'text-light-primary bg-light-surface-container-low'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{dict.nav_help}</span>
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>

              <ul
                role="menu"
                className={`lumaa-dropdown-panel ${
                  openMenu === 'help' ? 'is-open' : ''
                } absolute right-0 top-full w-60 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl py-2 z-50`}
              >
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('socials')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      forum
                    </span>
                    <span>{dict.nav_socials}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('policies')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      policy
                    </span>
                    <span>{dict.entry_tc_btn}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => handleNavClick('faq')}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      help
                    </span>
                    <span>{dict.entry_faq_btn}</span>
                  </button>
                </li>
              </ul>
            </div>
          </nav>
          )}

          {/* Header Actions */}
          <div className={`flex items-center ${isMobile ? 'gap-1.5' : 'gap-2'} shrink-0`}>
            <button
              type="button"
              id="lang-toggle-btn"
              onClick={onToggleLang}
              aria-label="切换语言 Switch Language"
              className={`inline-flex items-center justify-center gap-1 ${
                isMobile ? 'min-h-[38px] px-2.5 py-1.5' : 'min-h-[40px] px-2.5 py-2'
              } rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0 font-label text-label-sm whitespace-nowrap`}
            >
              <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                translate
              </span>
              <span id="lang-toggle-label">{lang === 'en' ? '中文' : 'EN'}</span>
            </button>

            <button
              type="button"
              id="open-wishlist-btn"
              onClick={onOpenWishlist}
              aria-label={dict.btn_wishlist}
              className={`relative inline-flex items-center justify-center ${
                isMobile ? 'gap-1 min-h-[38px] px-2.5 py-1.5' : 'gap-1.5 min-h-[40px] px-3 py-2'
              } rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0`}
            >
              <span className="material-symbols-outlined text-[20px] text-light-primary">favorite</span>
              {!isMobile && (
                <span className="hidden sm:inline font-label text-label-sm whitespace-nowrap">
                  {dict.btn_wishlist}
                </span>
              )}
              <span
                id="wishlist-count"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-butter text-light-on-tertiary-container font-mono text-mono-md tabular-nums"
              >
                {wishlistCount}
              </span>
            </button>

            <button
              ref={cartBtnRef}
              type="button"
              id="open-cart-btn"
              onClick={onOpenCart}
              aria-label={dict.btn_cart}
              className={`lumaa-magnetic inline-flex items-center justify-center ${
                isMobile ? 'gap-1.5 min-h-[38px] px-3 py-1.5' : 'gap-2 min-h-[40px] px-4 py-2'
              } rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-sm cursor-pointer shrink-0`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              {!isMobile && (
                <span className="hidden sm:inline font-label text-label-lg whitespace-nowrap">
                  {dict.btn_cart}
                </span>
              )}
              <span
                id="cart-count"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-butter text-light-on-tertiary-container font-mono text-mono-md tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            {!isMobile && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 text-light-on-surface cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {mobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Tablet-width desktop fallback panel */}
        {!isMobile && mobileMenuOpen && (
          <div className="lg:hidden border-b border-light-outline-variant/40 bg-light-surface-container-lowest/98 backdrop-blur-md px-4 py-4 shadow-xl max-h-[calc(100dvh-64px)] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2.5">
              {(
                [
                  { view: 'home' as const, label: dict.nav_home, icon: 'home' },
                  { view: 'merch' as const, label: dict.nav_merch, icon: 'storefront' },
                  { view: 'catalog' as const, label: dict.nav_catalog, icon: 'tune' },
                  { view: 'about' as const, label: dict.nav_about, icon: 'auto_awesome' },
                  { view: 'collaborators' as const, label: dict.nav_creators, icon: 'verified' },
                  { view: 'socials' as const, label: dict.nav_socials, icon: 'forum' },
                  { view: 'policies' as const, label: dict.nav_tc, icon: 'policy' },
                  { view: 'faq' as const, label: dict.nav_faq, icon: 'help' },
                ] as const
              ).map((item) => {
                const active = currentView === item.view;
                return (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => handleNavClick(item.view)}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT text-left font-label text-label-sm inline-flex items-center gap-2 transition-colors ${
                      active
                        ? 'lumaa-ribbon-gradient text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/30'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        active ? 'text-light-on-primary' : 'text-light-primary'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Mobile brand lockup and product search */}
      {isMobile && (
        <section
          className="mobile-brand-search border-b border-light-outline-variant/35 bg-light-background px-4 pt-3 pb-4"
          aria-label={lang === 'en' ? 'Brand and product search' : '品牌与商品搜索'}
        >
          <div className="mx-auto flex w-full max-w-[420px] flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="block w-full max-w-[260px] border-0 bg-transparent p-0 cursor-pointer"
              aria-label={lang === 'en' ? 'Go to LUMAA LIFE home' : '返回 LUMAA LIFE 首页'}
            >
              <img
                src="/lumaa-brand-header.webp"
                alt="LUMAA LIFE — Carry a Smile"
                className="mobile-brand-artwork block h-auto w-full object-contain"
                fetchPriority="high"
              />
            </button>
            <form
              className="mobile-product-search flex min-h-[46px] w-full items-center gap-2 rounded-full border border-light-outline-variant/70 bg-white/90 px-4 shadow-sm"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                onSearchProducts(searchInput.trim());
              }}
            >
              <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">search</span>
              <input
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder={lang === 'en' ? 'Search products, SKU...' : '搜索商品名称、SKU...'}
                aria-label={lang === 'en' ? 'Search products' : '搜索商品'}
                className="min-w-0 flex-1 border-0 bg-transparent py-2 text-[14px] text-light-on-surface outline-none placeholder:text-light-secondary/75"
              />
              <button
                type="submit"
                className="inline-flex min-h-[34px] shrink-0 items-center justify-center rounded-full bg-light-primary px-4 text-[12px] font-semibold text-white active:scale-95"
              >
                {lang === 'en' ? 'Search' : '搜索'}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Dedicated Mobile Left Slide-Out Navigation Drawer */}
      {isMobile && (
        <div
          id="mobile-nav-backdrop"
          className={`mobile-nav-backdrop fixed inset-0 z-50 flex ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-hidden={!mobileMenuOpen}
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <aside
            id="mobile-nav-drawer"
            aria-label={lang === 'en' ? 'Mobile Navigation' : '手机端主导航'}
            className="mobile-nav-panel w-[300px] max-w-[85vw] h-full bg-light-surface-container-lowest border-r border-light-outline-variant/50 shadow-2xl flex flex-col justify-between p-5 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-light-outline-variant/30 mb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={LUMAA_LOGO_URL}
                    alt="LUMAA LIFE"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant/40"
                  />
                  <div>
                    <p className="font-headline text-title-md text-light-on-surface">LUMAA LIFE</p>
                    <p className="font-mono text-[11px] text-light-secondary">by LUMAA GROUP</p>
                  </div>
                </div>
                <button
                  type="button"
                  id="close-mobile-nav-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={lang === 'en' ? 'Close menu' : '关闭菜单'}
                  className="w-8 h-8 rounded-full bg-light-surface-container-low inline-flex items-center justify-center text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>

              <nav className="flex flex-col gap-1.5" aria-label={lang === 'en' ? 'Mobile Sections' : '手机导航栏目'}>
                {(
                  [
                    { view: 'home' as const, label: dict.nav_home, icon: 'home', delay: '40ms' },
                    { view: 'merch' as const, label: dict.nav_merch, icon: 'storefront', delay: '75ms' },
                    { view: 'catalog' as const, label: dict.dd_catalog, icon: 'tune', delay: '110ms' },
                  ] as const
                ).map((item) => {
                  const active = currentView === item.view;
                  return (
                    <button
                      key={item.view}
                      type="button"
                      onClick={() => handleNavClick(item.view)}
                      style={{ transitionDelay: item.delay }}
                      className={`mobile-nav-item w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-lg cursor-pointer ${
                        active
                          ? 'bg-light-primary/10 text-light-primary'
                          : 'text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px] text-light-primary">
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}

                <div className="my-1.5 border-t border-light-outline-variant/30" />

                {(
                  [
                    { view: 'about' as const, label: dict.nav_about, icon: 'auto_awesome', delay: '145ms' },
                    { view: 'collaborators' as const, label: dict.nav_creators, icon: 'verified', delay: '180ms' },
                    { view: 'socials' as const, label: dict.nav_socials, icon: 'forum', delay: '215ms' },
                    { view: 'policies' as const, label: dict.entry_tc_btn, icon: 'policy', delay: '250ms' },
                    { view: 'faq' as const, label: dict.entry_faq_btn, icon: 'help', delay: '285ms' },
                  ] as const
                ).map((item) => {
                  const active = currentView === item.view;
                  return (
                    <button
                      key={item.view}
                      type="button"
                      onClick={() => handleNavClick(item.view)}
                      style={{ transitionDelay: item.delay }}
                      className={`mobile-nav-item w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-body text-body-md cursor-pointer ${
                        active
                          ? 'bg-light-primary/10 text-light-primary font-semibold'
                          : 'text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[19px] ${
                          active ? 'text-light-primary' : 'text-light-secondary'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-light-outline-variant/30 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-light-secondary">SSM REGISTERED · MY</span>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-butter/80 font-label text-label-sm text-light-on-tertiary-container">
                {lang === 'en' ? 'Free Shipping RM50+' : '满 RM50 包邮'}
              </span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
