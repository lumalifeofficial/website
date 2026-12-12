import React, { useEffect, useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { BESTSELLER_IDS, LUMAA_LOGO_URL, PRODUCTS } from '../data/products';
import type { Lang, PageView } from '../types';
import { smoothScrollToY, triggerJellyPop } from '../utils/animations';
import { ProductCard } from './ProductCard';
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XhsIcon,
} from './SocialIcons';

interface HomeViewProps {
  lang: Lang;
  wishlist: string[];
  onNavigate: (view: PageView) => void;
  onJumpToIp: (ip: string) => void;
  onOpenDetail: (id: string) => void;
  onAddToCart: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  isMobile: boolean;
}

const MOBILE_BESTSELLER_IDS = ['ak-01', 'tb-03', 'cl-04', 'nb-10'];

const MOTTOS = [
  'CARRY A SMILE ♡',
  'MOCHI BEAR SAYS HI ♡',
  '100% ORIGINAL IP ♡',
  'FREE MY SHIPPING RM50+ ♡',
];

const SLIDE_IDS = [
  { id: 'hero', label: '01 Hero' },
  { id: 'home-ip-series', label: '02 IP' },
  { id: 'home-bestsellers', label: '03 Picks' },
  { id: 'home-reviews', label: '04 Reviews' },
  { id: 'home-about', label: '05 Brand' },
  { id: 'home-socials', label: '06 Socials' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  wishlist,
  onNavigate,
  onJumpToIp,
  onOpenDetail,
  onAddToCart,
  onToggleWishlist,
  isMobile,
}) => {
  const dict = I18N[lang];
  const [activeSlide, setActiveSlide] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mottoIdx, setMottoIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const logoCardRef = useRef<HTMLDivElement>(null);
  const logoImgRef = useRef<HTMLImageElement>(null);
  const logoPillRef = useRef<HTMLSpanElement>(null);
  const groupPillRef = useRef<HTMLSpanElement>(null);
  const parallaxBgRef = useRef<HTMLDivElement>(null);
  const parallaxMidRef = useRef<HTMLDivElement>(null);
  const parallaxFgRef = useRef<HTMLDivElement>(null);

  const bestsellerIds = isMobile ? MOBILE_BESTSELLER_IDS : BESTSELLER_IDS;
  const bestsellers = bestsellerIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Scroll progress bar & Hero 3-layer parallax
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(pct);

      const isDesktop = window.innerWidth >= 1024;
      const clamped = Math.min(window.scrollY, 720);
      const layers = [
        { el: parallaxBgRef.current, speed: 0.3, desktopOnly: false },
        { el: parallaxMidRef.current, speed: 0.7, desktopOnly: true },
        { el: parallaxFgRef.current, speed: 1.5, desktopOnly: true },
      ];
      layers.forEach(({ el, speed, desktopOnly }) => {
        if (!el) return;
        if (reducedMotion.matches || (desktopOnly && !isDesktop)) {
          el.style.transform = '';
          return;
        }
        const offset = (1 - speed) * clamped * 0.35;
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // PPT Slides & Reveal Items IntersectionObserver
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll('.reveal-item');
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = `${batchIdx * 90}ms`;
            el.classList.add('is-visible');
            batchIdx++;
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const slides = root.querySelectorAll('.ppt-slide');
    const slideObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-slide-active');
            entry.target.querySelectorAll('.reveal-item').forEach((el, idx) => {
              (el as HTMLElement).style.transitionDelay = `${idx * 90}ms`;
              el.classList.add('is-visible');
            });
            setActiveSlide(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-8% 0px -12% 0px' }
    );
    slides.forEach((s) => slideObs.observe(s));

    return () => {
      revealObs.disconnect();
      slideObs.disconnect();
    };
  }, []);

  // Draggable IP Cards with smooth continuous parabolic spring return
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.ip-drag-card'));
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      let dragging = false;
      let activePointerId: number | null = null;
      let startPointerX = 0;
      let startPointerY = 0;
      let curX = 0;
      let curY = 0;
      let vx = 0;
      let vy = 0;
      let lastMoveTime = 0;
      let lastMoveX = 0;
      let lastMoveY = 0;
      let springRafId: number | null = null;

      const applyTransform = (x: number, y: number, rot: number, scale: number) => {
        card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(
          2
        )}deg) scale(${scale.toFixed(3)})`;
      };

      const onWindowMove = (e: PointerEvent) => {
        if (!dragging || e.pointerId !== activePointerId) return;
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime) / 1000;
        const nextX = e.clientX - startPointerX;
        const nextY = e.clientY - startPointerY;
        vx = (nextX - lastMoveX) / dt;
        vy = (nextY - lastMoveY) / dt;
        lastMoveX = nextX;
        lastMoveY = nextY;
        lastMoveTime = now;
        curX = nextX;
        curY = nextY;
        const rot = Math.max(-10, Math.min(10, curX * 0.045));
        applyTransform(curX, curY, rot, 1.025);
      };

      const onWindowUp = (e: PointerEvent) => {
        if (!dragging || (e.pointerId !== undefined && e.pointerId !== activePointerId)) return;
        dragging = false;
        activePointerId = null;
        window.removeEventListener('pointermove', onWindowMove);
        window.removeEventListener('pointerup', onWindowUp);
        window.removeEventListener('pointercancel', onWindowUp);
        card.classList.remove('is-dragging');

        if (Math.hypot(curX, curY) < 2) {
          curX = 0;
          curY = 0;
          card.style.transform = '';
          return;
        }

        card.classList.add('is-returning');
        vx = Math.max(-900, Math.min(900, vx * 0.25));
        vy = Math.max(-900, Math.min(900, vy * 0.25)) - Math.min(360, Math.abs(curX) * 1.6);

        const stiffness = 175;
        const damping = 18;
        let prevTime = performance.now();

        const springStep = (now: number) => {
          const dt = Math.min(0.032, Math.max(0.004, (now - prevTime) / 1000));
          prevTime = now;
          const ax = -stiffness * curX - damping * vx;
          const ay = -stiffness * curY - damping * vy;
          vx += ax * dt;
          vy += ay * dt;
          curX += vx * dt;
          curY += vy * dt;

          const dist = Math.hypot(curX, curY);
          const speed = Math.hypot(vx, vy);
          const rot = Math.max(-10, Math.min(10, curX * 0.045));
          const sc = 1 + Math.min(0.025, dist * 0.00018);

          if (dist < 0.35 && speed < 3) {
            springRafId = null;
            curX = 0;
            curY = 0;
            vx = 0;
            vy = 0;
            card.style.transform = '';
            card.classList.remove('is-returning');
            return;
          }

          applyTransform(curX, curY, rot, sc);
          springRafId = requestAnimationFrame(springStep);
        };

        springRafId = requestAnimationFrame(springStep);
      };

      const onPointerDown = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        if (e.button !== 0) return;
        if ((e.target as HTMLElement).closest('button, a')) return;
        e.preventDefault();
        if (springRafId) {
          cancelAnimationFrame(springRafId);
          springRafId = null;
        }
        card.classList.remove('is-returning');
        dragging = true;
        activePointerId = e.pointerId;
        startPointerX = e.clientX - curX;
        startPointerY = e.clientY - curY;
        lastMoveX = curX;
        lastMoveY = curY;
        lastMoveTime = performance.now();
        vx = 0;
        vy = 0;
        card.classList.add('is-dragging');
        window.addEventListener('pointermove', onWindowMove);
        window.addEventListener('pointerup', onWindowUp);
        window.addEventListener('pointercancel', onWindowUp);
      };

      const onMouseMoveSpotlight = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);
      };

      const onMouseLeaveSpotlight = () => {
        card.style.setProperty('--card-mouse-x', '-500px');
        card.style.setProperty('--card-mouse-y', '-500px');
      };

      card.addEventListener('pointerdown', onPointerDown);
      card.addEventListener('mousemove', onMouseMoveSpotlight);
      card.addEventListener('mouseleave', onMouseLeaveSpotlight);

      cleanups.push(() => {
        card.removeEventListener('pointerdown', onPointerDown);
        card.removeEventListener('mousemove', onMouseMoveSpotlight);
        card.removeEventListener('mouseleave', onMouseLeaveSpotlight);
        window.removeEventListener('pointermove', onWindowMove);
        window.removeEventListener('pointerup', onWindowUp);
        window.removeEventListener('pointercancel', onWindowUp);
        if (springRafId) cancelAnimationFrame(springRafId);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const triggerLogoReaction = (clientX?: number, clientY?: number) => {
    setMottoIdx((prev) => (prev + 1) % MOTTOS.length);

    if (logoPillRef.current) {
      logoPillRef.current.classList.remove('lumaa-pill-pop');
      void logoPillRef.current.offsetWidth;
      logoPillRef.current.classList.add('lumaa-pill-pop');
    }
    if (groupPillRef.current) {
      groupPillRef.current.classList.remove('lumaa-neighbor-recoil');
      void groupPillRef.current.offsetWidth;
      groupPillRef.current.classList.add('lumaa-neighbor-recoil');
    }
    triggerJellyPop(logoImgRef.current);

    const rect = logoCardRef.current?.getBoundingClientRect();
    const originX = clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const originY = clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
    const icons = ['♡', '✦', '✿', '♡', '★'];
    const colors = ['#960928', '#D97706', '#E11D48', '#805347', '#960928'];
    icons.forEach((char, i) => {
      const sp = document.createElement('span');
      sp.className = 'lumaa-sparkle-pop';
      sp.textContent = char;
      sp.style.left = `${originX}px`;
      sp.style.top = `${originY}px`;
      sp.style.color = colors[i % colors.length];
      sp.style.setProperty('--sx', `${(i - 2) * 26 + (Math.random() * 14 - 7)}px`);
      sp.style.setProperty('--sy', `${-60 - Math.random() * 35}px`);
      sp.style.setProperty('--sr', `${(i - 2) * 18}deg`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 800);
    });
  };

  return (
    <div ref={rootRef} id="home-view" className="view-stage">
      {/* Slide Progress Bar */}
      <div
        id="ppt-progress-bar"
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '3px',
          width: `${scrollProgress.toFixed(1)}%`,
          zIndex: 60,
          background: 'linear-gradient(90deg, #960928 0%, #E11D48 50%, #F59E0B 100%)',
          transition: 'width 120ms ease-out',
          pointerEvents: 'none',
        }}
      />

      {/* Right Slide Rail */}
      <nav
        id="ppt-slide-rail"
        aria-label="Slide Navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 px-2.5 py-3 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/40 shadow-sm"
      >
        {SLIDE_IDS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-current={activeSlide === s.id ? 'true' : 'false'}
            aria-label={s.label}
            onClick={() => {
              const target = document.getElementById(s.id);
              if (!target) return;
              const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 68);
              smoothScrollToY(y, 560);
            }}
            className="ppt-rail-btn group flex items-center gap-2 cursor-pointer"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity font-mono text-[11px] text-light-on-surface bg-light-surface-container-lowest px-2 py-0.5 rounded-full border border-light-outline-variant/40 shadow-sm whitespace-nowrap">
              {s.label}
            </span>
            <span className="ppt-rail-dot w-2.5 h-2 rounded-full bg-light-outline-variant/80" />
          </button>
        ))}
      </nav>

      {/* SECTION 1: HERO BRAND SHOWCASE */}
      <section
        id="hero"
        className={`ppt-slide is-slide-active relative overflow-hidden lumaa-hero-gradient border-b border-light-outline-variant/30 ${
          isMobile ? 'py-6' : 'py-14 lg:py-20'
        }`}
      >
        {/* Parallax Background Layer (0.3x) */}
        <div
          ref={parallaxBgRef}
          aria-hidden="true"
          className="lumaa-parallax-layer pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute -top-24 -left-20 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full opacity-45"
            style={{ background: 'radial-gradient(circle, rgba(255, 223, 153, 0.65) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-28 right-[10%] w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full opacity-40"
            style={{ background: 'radial-gradient(circle, rgba(243, 185, 170, 0.6) 0%, transparent 70%)' }}
          />
        </div>

        {isMobile ? (
          <div className="relative z-10 max-w-[1200px] mx-auto px-3.5 flex flex-col gap-5">
            {/* Top Compact Mobile Brand Showcase Card */}
            <div className="reveal-item is-visible">
              <div
                ref={logoCardRef}
                role="button"
                tabIndex={0}
                aria-label="LUMAA LIFE Interactive Logo"
                onClick={(e) => triggerLogoReaction(e.clientX, e.clientY)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerLogoReaction();
                  }
                }}
                className="lumaa-logo-card relative rounded-xl lumaa-butter-gradient p-2.5 shadow-md border border-light-outline-variant/50"
              >
                <div className="rounded-lg bg-brand-cream px-4 py-3 flex items-center justify-between gap-3 border border-light-outline-variant/30">
                  <img
                    ref={logoImgRef}
                    src={LUMAA_LOGO_URL}
                    alt="LUMAA LIFE 品牌官方标志"
                    referrerPolicy="no-referrer"
                    className="lumaa-logo-img w-[112px] h-[112px] rounded-md object-contain shadow-sm shrink-0"
                  />
                  <div className="flex flex-col items-start gap-2 min-w-0">
                    <span
                      ref={logoPillRef}
                      className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm whitespace-nowrap"
                    >
                      {MOTTOS[mottoIdx]}
                    </span>
                    <span
                      ref={groupPillRef}
                      className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md whitespace-nowrap"
                    >
                      LUMAA GROUP
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Hero Copy & CTAs */}
            <div className="flex flex-col gap-3.5 reveal-item is-visible">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-sm">
                <span className="material-symbols-outlined text-[15px] text-light-primary shrink-0" aria-hidden="true">
                  auto_awesome
                </span>
                <span className="font-label text-label-sm text-light-secondary">{dict.hero_badge}</span>
              </div>

              <h1 className="font-headline text-display-lg-mobile text-light-on-surface tracking-tight text-balance">
                {dict.hero_title_line1}
                <span className="text-light-primary">{dict.hero_title_brand}</span>
                {dict.hero_title_line2}
              </h1>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {dict.hero_desc_prefix}
                <strong>{dict.hero_desc_strong}</strong>
                {dict.hero_desc_suffix}
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('merch')}
                  className="lumaa-hover-btn lumaa-primary-breath w-full justify-center inline-flex items-center gap-2 px-6 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                    storefront
                  </span>
                  <span className="font-label text-label-lg">{dict.hero_cta_merch}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('socials')}
                  className="lumaa-hover-btn lumaa-secondary-muted w-full justify-center inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[19px] text-light-secondary" aria-hidden="true">
                    local_shipping
                  </span>
                  <span className="font-label text-label-lg">{dict.hero_cta_track}</span>
                </button>
              </div>

              {/* Key Brand Promises */}
              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-light-outline-variant/40">
                <div>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">{dict.promise_1_title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{dict.promise_1_desc}</p>
                </div>
                <div>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">{dict.promise_2_title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{dict.promise_2_desc}</p>
                </div>
                <div>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">{dict.promise_3_title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{dict.promise_3_desc}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Parallax Midground Layer (0.7x): Left Copy */}
            <div ref={parallaxMidRef} className="lumaa-parallax-layer lg:col-span-7 flex flex-col gap-gutter-lg reveal-item is-visible">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-sm">
                <span className="material-symbols-outlined text-[16px] text-light-primary shrink-0" aria-hidden="true">
                  auto_awesome
                </span>
                <span className="font-label text-label-sm text-light-secondary">{dict.hero_badge}</span>
              </div>

              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface tracking-tight text-balance">
                {dict.hero_title_line1}
                <br className="hidden sm:inline" />
                <span className="text-light-primary">{dict.hero_title_brand}</span>
                {dict.hero_title_line2}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                {dict.hero_desc_prefix}
                <strong>{dict.hero_desc_strong}</strong>
                {dict.hero_desc_suffix}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('merch')}
                  className="lumaa-hover-btn lumaa-primary-breath inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-md cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    storefront
                  </span>
                  <span className="font-label text-label-lg">{dict.hero_cta_merch}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('socials')}
                  className="lumaa-hover-btn lumaa-secondary-muted inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">
                    local_shipping
                  </span>
                  <span className="font-label text-label-lg">{dict.hero_cta_track}</span>
                </button>
              </div>

              {/* Key Brand Promises */}
              <div className="grid grid-cols-3 gap-gutter-md pt-4 border-t border-light-outline-variant/40 max-w-xl">
                <div>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">{dict.promise_1_title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{dict.promise_1_desc}</p>
                </div>
                <div>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">{dict.promise_2_title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{dict.promise_2_desc}</p>
                </div>
                <div>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">{dict.promise_3_title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{dict.promise_3_desc}</p>
                </div>
              </div>
            </div>

            {/* Parallax Foreground Layer (1.5x): Interactive Logo Showcase */}
            <div ref={parallaxFgRef} className="lumaa-parallax-layer lg:col-span-5 reveal-item is-visible">
              <div
                ref={logoCardRef}
                role="button"
                tabIndex={0}
                aria-label="LUMAA LIFE Interactive Logo"
                onMouseMove={(e) => {
                  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
                  const el = logoCardRef.current;
                  if (!el) return;
                  const rect = el.getBoundingClientRect();
                  const px = (e.clientX - rect.left) / rect.width - 0.5;
                  const py = (e.clientY - rect.top) / rect.height - 0.5;
                  el.style.transform = `perspective(1000px) rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(
                    px * 12
                  ).toFixed(2)}deg) scale(1.015)`;
                }}
                onMouseLeave={() => {
                  if (logoCardRef.current) {
                    logoCardRef.current.style.transform =
                      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                  }
                }}
                onClick={(e) => triggerLogoReaction(e.clientX, e.clientY)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerLogoReaction();
                  }
                }}
                className="lumaa-logo-card relative rounded-xl lumaa-butter-gradient p-gutter-lg shadow-lg border border-light-outline-variant/50"
              >
                <div className="rounded-lg bg-brand-cream p-gutter-lg flex flex-col items-center text-center gap-gutter-md border border-light-outline-variant/30">
                  <img
                    ref={logoImgRef}
                    src={LUMAA_LOGO_URL}
                    alt="LUMAA LIFE 品牌官方标志"
                    referrerPolicy="no-referrer"
                    className="lumaa-logo-img w-full max-w-[320px] rounded-md object-contain shadow-sm"
                  />
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span
                      ref={logoPillRef}
                      className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm whitespace-nowrap"
                    >
                      {MOTTOS[mottoIdx]}
                    </span>
                    <span
                      ref={groupPillRef}
                      className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md whitespace-nowrap"
                    >
                      LUMAA GROUP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: IP SERIES */}
      <section
        id="home-ip-series"
        className={`ppt-slide ${isMobile ? 'py-10' : 'py-16 lg:py-20'} lumaa-dark-gradient text-dark-on-surface`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
          <div className={`flex flex-col md:flex-row md:items-end justify-between gap-gutter-md ${isMobile ? 'mb-6' : 'mb-10'} reveal-item`}>
            <div>
              <p className="font-label text-label-lg text-dark-tertiary mb-1">{dict.home_ip_eyebrow}</p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                {dict.home_ip_title}
              </h2>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">{dict.home_ip_desc}</p>
          </div>

          <div className={isMobile ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 md:grid-cols-3 gap-gutter-lg'}>
            <article
              className={`spotlight-card ip-drag-card ${
                isMobile ? 'rounded-lg p-4 gap-2.5' : 'rounded-xl p-gutter-lg gap-gutter-md'
              } border border-dark-outline-variant/40 flex flex-col justify-between reveal-item`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-surface-container-high font-mono text-mono-md text-dark-tertiary">
                    SERIES 01
                  </span>
                  <span className="material-symbols-outlined text-[24px] text-dark-tertiary" aria-hidden="true">
                    palette
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{dict.home_ip1_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{dict.home_ip1_desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToIp('Mochi Bear IP')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-dark-tertiary hover:underline cursor-pointer"
              >
                <span>{dict.home_ip_cta}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            <article
              className={`spotlight-card ip-drag-card ${
                isMobile ? 'rounded-lg p-4 gap-2.5' : 'rounded-xl p-gutter-lg gap-gutter-md'
              } border border-dark-outline-variant/40 flex flex-col justify-between reveal-item`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-surface-container-high font-mono text-mono-md text-dark-primary">
                    SERIES 02
                  </span>
                  <span className="material-symbols-outlined text-[24px] text-dark-primary" aria-hidden="true">
                    auto_stories
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{dict.home_ip2_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{dict.home_ip2_desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToIp('Studio Butter')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-dark-primary hover:underline cursor-pointer"
              >
                <span>{dict.home_ip_cta}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            <article
              className={`spotlight-card ip-drag-card ${
                isMobile ? 'rounded-lg p-4 gap-2.5' : 'rounded-xl p-gutter-lg gap-gutter-md'
              } border border-dark-outline-variant/40 flex flex-col justify-between reveal-item`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-surface-container-high font-mono text-mono-md text-dark-secondary">
                    SERIES 03
                  </span>
                  <span className="material-symbols-outlined text-[24px] text-dark-secondary" aria-hidden="true">
                    local_mall
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">{dict.home_ip3_title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{dict.home_ip3_desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToIp('LUMAA Studio')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-dark-secondary hover:underline cursor-pointer"
              >
                <span>{dict.home_ip_cta}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: BEST SELLERS */}
      <section
        id="home-bestsellers"
        className={`ppt-slide ${isMobile ? 'py-10' : 'py-16 lg:py-20'} lumaa-merch-gradient border-b border-light-outline-variant/30`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
          <div className={`flex flex-col md:flex-row md:items-end justify-between gap-gutter-md ${isMobile ? 'mb-6' : 'mb-10'} reveal-item`}>
            <div>
              <p className="font-label text-label-lg text-light-primary mb-1">{dict.home_best_eyebrow}</p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {dict.home_best_title}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">{dict.home_best_desc}</p>
          </div>

          <div
            id="bestseller-grid"
            className={
              isMobile
                ? 'grid grid-cols-2 gap-2.5 items-stretch'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch'
            }
          >
            {bestsellers.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                lang={lang}
                wished={wishlist.includes(p.id)}
                onOpenDetail={onOpenDetail}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                compactMobile={isMobile}
              />
            ))}
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-gutter-md reveal-item">
            <button
              type="button"
              onClick={() => onNavigate('merch')}
              className="lumaa-hover-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-6 sm:px-7 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg shadow-sm cursor-pointer text-center"
            >
              <span>{dict.home_best_cta}</span>
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="lumaa-hover-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg shadow-sm cursor-pointer text-center"
            >
              <span>{dict.ch3_catalog_cta}</span>
              <span className="material-symbols-outlined text-[18px] text-light-primary shrink-0" aria-hidden="true">
                tune
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: CUSTOMER REVIEWS */}
      <section id="home-reviews" className="ppt-slide py-10 sm:py-16 lg:py-20 lumaa-social-gradient border-b border-light-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md mb-7 sm:mb-10 reveal-item">
            <div>
              <p className="font-label text-label-lg text-light-primary mb-1">{dict.home_rev_eyebrow}</p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {dict.home_rev_title}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">{dict.home_rev_desc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-gutter-lg mb-4">
            {[
              { stars: 5, rating: '5.0', quote: dict.rev1_quote, author: 'Jia Yi · Kuala Lumpur', item: dict.rev1_item },
              { stars: 4, rating: '4.0', quote: dict.rev2_quote, author: 'Priya · Subang Jaya', item: dict.rev2_item },
              { stars: 3, rating: '3.0', quote: dict.rev3_quote, author: 'Aiman · Shah Alam', item: dict.rev3_item },
              { stars: 5, rating: '5.0', quote: dict.rev4_quote, author: 'Rachel · Kuching', item: dict.rev4_item },
            ].map((rev) => (
              <article
                key={rev.author}
                className="lumaa-hover-card rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 sm:p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md reveal-item"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-0.5 text-light-primary" aria-label={`${rev.stars} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`material-symbols-outlined text-[18px] ${
                            n <= rev.stars ? '' : 'text-light-outline-variant'
                          }`}
                          style={n <= rev.stars ? { fontVariationSettings: "'FILL' 1" } : undefined}
                        >
                          star
                        </span>
                      ))}
                      <span className="ml-1.5 font-mono text-mono-md text-light-primary">{rev.rating}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-butter/70 font-mono text-mono-md text-light-on-tertiary-container">
                      Verified
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface leading-relaxed">{rev.quote}</p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-light-on-surface">{rev.author}</span>
                  <span className="font-label text-label-sm text-light-secondary">{rev.item}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ABOUT US SUMMARY */}
      <section id="home-about" className="ppt-slide py-10 sm:py-14 lg:py-16 bg-light-surface border-b border-light-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 sm:p-gutter-lg lg:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-gutter-lg reveal-item">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                <span className="font-label text-label-sm text-light-primary tracking-wider">
                  {dict.home_about_eyebrow}
                </span>
                <span className="font-mono text-mono-md text-light-secondary">LUMAA GROUP</span>
              </div>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface mb-3">
                {dict.about_title}
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant leading-relaxed">
                {dict.home_about_desc}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-brand-cream border border-light-outline-variant/40 font-mono text-mono-md text-light-secondary">
                SSM REGISTERED · MY
              </span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="lumaa-hover-btn min-h-[44px] px-6 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>{dict.home_about_cta}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OFFICIAL SOCIALS */}
      <section id="home-socials" className="ppt-slide py-10 sm:py-14 lg:py-16 lumaa-merch-gradient border-b border-light-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md mb-6 sm:mb-8 reveal-item">
            <div>
              <p className="font-label text-label-lg text-light-primary mb-1">{dict.home_soc_eyebrow}</p>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface">
                {dict.home_soc_title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('socials')}
              className="self-start md:self-auto min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
            >
              <span>{dict.home_soc_cta}</span>
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md mb-8 reveal-item">
            <a
              href="https://www.instagram.com/lumaalife?igsh=MXVydGF4aHMwc3N3ZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-4 flex items-center gap-3 shadow-sm"
            >
              <span
                className="lumaa-social-logo w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)' }}
              >
                <InstagramIcon className="w-5 h-5 text-white" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface truncate">Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/share/1Dte1ddjKg/"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-4 flex items-center gap-3 shadow-sm"
            >
              <span
                className="lumaa-social-logo w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#1877F2' }}
              >
                <FacebookIcon className="w-5 h-5 text-white" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface truncate">Facebook</span>
            </a>

            <a
              href="https://xhslink.com/m/3S6djVTHWs7"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-4 flex items-center gap-3 shadow-sm"
            >
              <span
                className="lumaa-social-logo w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#FF2442' }}
              >
                <XhsIcon className="w-6 h-6 text-white" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface truncate">{dict.soc_xhs_title}</span>
            </a>

            <a
              href="https://www.tiktok.com/@lumaa.life?_r=1&_t=ZS-97w75Xfuvdx"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-4 flex items-center gap-3 shadow-sm"
            >
              <span
                className="lumaa-social-logo w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#111111' }}
              >
                <TikTokIcon className="w-5 h-5 text-white" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface truncate">TikTok</span>
            </a>

            <a
              href="https://t.me/LUMAALIFE"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-4 flex items-center gap-3 shadow-sm"
            >
              <span
                className="lumaa-social-logo w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#229ED9' }}
              >
                <TelegramIcon className="w-5 h-5 text-white" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface truncate">Telegram</span>
            </a>

            <a
              href="https://wa.me/60198688608"
              target="_blank"
              rel="noopener noreferrer"
              className="lumaa-social-card rounded-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-4 flex items-center gap-3 shadow-sm"
            >
              <span
                className="lumaa-social-logo w-9 h-9 rounded-DEFAULT flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#25D366' }}
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface truncate">WhatsApp</span>
            </a>
          </div>

          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 sm:p-gutter-md flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-gutter-md reveal-item">
            <p className="font-body text-body-md text-light-on-surface-variant">{dict.entry_bar_desc}</p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('policies')}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px] text-light-primary">policy</span>
                <span>{dict.entry_tc_btn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px] text-light-primary">help</span>
                <span>{dict.entry_faq_btn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
