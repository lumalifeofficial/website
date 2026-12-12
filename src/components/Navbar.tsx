import React, { useEffect, useRef, useState } from 'react';
import { getText } from '../data/i18n';
import { LUMAA_LOGO_URL } from '../data/products';
import { Language, PageView } from '../types/lumaa';

interface NavbarProps {
  lang: Language;
  currentView: PageView;
  isSticky: boolean;
  cartCount: number;
  wishlistCount: number;
  onToggleLang: () => void;
  onNavigate: (view: PageView) => void;
  onFilterJump: (category: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentView,
  isSticky,
  cartCount,
  wishlistCount,
  onToggleLang,
  onNavigate,
  onFilterJump,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [openMenu, setOpenMenu] = useState<'merch' | 'about' | 'help' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const cartBtnRef = useRef<HTMLButtonElement | null>(null);

  const t = (key: Parameters<typeof getText>[1]) => getText(lang, key);

  const clearTimers = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  };

  const handleWrapperEnter = (menu: 'merch' | 'about' | 'help') => {
    clearTimers();
    openTimerRef.current = window.setTimeout(() => {
      setOpenMenu(menu);
    }, 120);
  };

  const handleWrapperLeave = () => {
    clearTimers();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 300);
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => {
      document.removeEventListener('click', onDocClick);
      clearTimers();
    };
  }, []);

  // Magnetic effect for the cart button (80px radius, 30% offset, max 12px)
  useEffect(() => {
    const btn = cartBtnRef.current;
    if (!btn) return;
    const onMove = (e: MouseEvent) => {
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
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const isHomeActive = currentView === 'home';
  const isMerchActive = currentView === 'merch' || currentView === 'catalog' || currentView === 'product-detail';
  const isAboutActive = currentView === 'about' || currentView === 'collaborators';
  const isHelpActive = currentView === 'policies' || currentView === 'faq' || currentView === 'socials';

  const navBtnClass = (active: boolean) =>
    `page-nav-btn inline-flex items-center gap-0.5 px-2.5 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
      active
        ? 'text-light-primary bg-light-surface-container-low'
        : 'text-light-on-surface hover:bg-light-surface-container-low'
    }`;

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-2 px-gutter-lg text-center">
        <p className="font-label text-label-sm tracking-wide">{t('announcement')}</p>
      </div>

      {/* Sticky Navbar */}
      <header
        id="site-header"
        className={`site-navbar sticky top-0 z-40 w-full border-b border-light-outline-variant/30 ${
          isSticky ? 'is-sticky' : ''
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-gutter-lg h-full flex items-center justify-between gap-gutter-sm">
          {/* Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-gutter-sm shrink-0"
          >
            {logoError ? (
              <div className="w-10 h-10 rounded-DEFAULT bg-brand-butter border border-light-outline-variant/40 flex items-center justify-center font-headline text-light-primary text-sm">
                LL
              </div>
            ) : (
              <img
                src={LUMAA_LOGO_URL}
                alt="LUMAA LIFE Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant/40 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105"
              />
            )}
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface tracking-tight">LUMAA LIFE</span>
              <span className="font-label text-label-sm text-light-secondary">by LUMAA GROUP</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav ref={navRef} aria-label="主导航" className="hidden lg:flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onNavigate('home');
              }}
              className={navBtnClass(isHomeActive)}
            >
              <span>{t('nav_home')}</span>
            </button>

            {/* Merch Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => handleWrapperEnter('merch')}
              onMouseLeave={handleWrapperLeave}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'merch'}
                onClick={() => {
                  setOpenMenu(null);
                  onNavigate('merch');
                }}
                className={navBtnClass(isMerchActive)}
              >
                <span>{t('nav_merch')}</span>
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
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('catalog');
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-label text-label-sm text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                      tune
                    </span>
                    <span>{t('dd_catalog')}</span>
                  </button>
                </li>
                <li className="my-1 border-t border-light-outline-variant/30" role="separator" />
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onFilterJump('all');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t('dd_all')}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onFilterJump('饰品挂件');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t('dd_acc')}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onFilterJump('包袋收纳');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t('dd_bag')}
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onFilterJump('桌面文具');
                    }}
                    className="w-full text-left block px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {t('dd_stat')}
                  </button>
                </li>
              </ul>
            </div>

            {/* About & Collab Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => handleWrapperEnter('about')}
              onMouseLeave={handleWrapperLeave}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'about'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((prev) => (prev === 'about' ? null : 'about'));
                }}
                className={navBtnClass(isAboutActive)}
              >
                <span>{t('nav_about_group')}</span>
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
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('about');
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      auto_awesome
                    </span>
                    <span>{t('nav_about')}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('collaborators');
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      verified
                    </span>
                    <span>{t('nav_creators')}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Help & T&C Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => handleWrapperEnter('help')}
              onMouseLeave={handleWrapperLeave}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'help'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((prev) => (prev === 'help' ? null : 'help'));
                }}
                className={navBtnClass(isHelpActive)}
              >
                <span>{t('nav_help')}</span>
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
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('socials');
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      forum
                    </span>
                    <span>{t('nav_socials')}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('policies');
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      policy
                    </span>
                    <span>{t('entry_tc_btn')}</span>
                  </button>
                </li>
                <li role="menuitem">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('faq');
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-light-primary" aria-hidden="true">
                      help
                    </span>
                    <span>{t('entry_faq_btn')}</span>
                  </button>
                </li>
              </ul>
            </div>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="lang-toggle-btn"
              onClick={onToggleLang}
              aria-label="切换语言 Switch Language"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0 font-label text-label-sm whitespace-nowrap"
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
              aria-label="打开心愿单"
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/50 hover:bg-light-surface-container cursor-pointer transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px] text-light-primary">favorite</span>
              <span className="hidden sm:inline font-label text-label-sm">{t('btn_wishlist')}</span>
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
              aria-label="打开预购清单"
              className="lumaa-magnetic inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-sm cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="hidden sm:inline font-label text-label-lg whitespace-nowrap">{t('btn_cart')}</span>
              <span
                id="cart-count"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-butter text-light-on-tertiary-container font-mono text-mono-md tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 text-light-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">{mobileOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-light-surface-container-lowest border-b border-light-outline-variant/40 shadow-lg px-gutter-lg py-4 flex flex-col gap-1.5">
            {(
              [
                ['home', t('nav_home')],
                ['merch', t('nav_merch')],
                ['catalog', t('nav_catalog')],
                ['about', t('nav_about')],
                ['collaborators', t('nav_creators')],
                ['socials', t('nav_socials')],
                ['policies', t('entry_tc_btn')],
                ['faq', t('entry_faq_btn')],
              ] as [PageView, string][]
            ).map(([view, label]) => (
              <button
                key={view}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(view);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-DEFAULT font-label text-label-lg cursor-pointer ${
                  currentView === view
                    ? 'bg-light-primary/10 text-light-primary'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
};
