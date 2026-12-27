import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  HelpCircle,
  Palette,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { BESTSELLER_IDS, BRAND_LOGO_URL, PRODUCTS } from '../data/products';
import { CUSTOMER_REVIEWS, SOCIAL_CHANNELS } from '../data/socials';
import { Lang, PageView } from '../types';
import { ProductCard } from './ProductCard';
import { SocialIcon } from './SocialIcons';
import { SpotlightCard } from './SpotlightCard';

interface HomeViewProps {
  lang: Lang;
  wishlist: string[];
  onNavigate: (view: PageView) => void;
  onJumpIp: (ipPrefix: string) => void;
  onOpenDetail: (id: string) => void;
  onToggleWish: (id: string, sourceEl?: HTMLElement | null) => void;
  onAddToCart: (id: string, variantId: string, sourceEl?: HTMLElement | null) => void;
}

const SLIDE_IDS = [
  { id: 'hero', label: '01 Hero' },
  { id: 'home-ip-series', label: '02 IP' },
  { id: 'home-bestsellers', label: '03 Picks' },
  { id: 'home-reviews', label: '04 Reviews' },
  { id: 'home-about', label: '05 Brand' },
  { id: 'home-socials', label: '06 Socials' },
];

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  sx: number;
  sy: number;
  sr: number;
  char: string;
}

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  wishlist,
  onNavigate,
  onJumpIp,
  onOpenDetail,
  onToggleWish,
  onAddToCart,
}) => {
  const copy = UI_COPY[lang];
  const logoCardRef = useRef<HTMLDivElement | null>(null);
  const [logoTilt, setLogoTilt] = useState({ rx: 0, ry: 0 });
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSlide, setActiveSlide] = useState('hero');

  const bestsellers = BESTSELLER_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);

      let current = 'hero';
      for (const slide of SLIDE_IDS) {
        const el = document.getElementById(slide.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = slide.id;
          }
        }
      }
      setActiveSlide(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = logoCardRef.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setLogoTilt({ rx: -y * 12, ry: x * 12 });
  };

  const triggerSparkles = (e: React.MouseEvent<HTMLDivElement>) => {
    const cx = e.clientX;
    const cy = e.clientY;
    const chars = ['♡', '✦', '★', '✿', '✧'];
    const base = Date.now();
    const batch: SparkleParticle[] = chars.map((char, idx) => ({
      id: base + idx,
      x: cx,
      y: cy,
      sx: (idx - 2) * 32 + (Math.random() - 0.5) * 18,
      sy: -52 - Math.random() * 42,
      sr: (Math.random() - 0.5) * 48,
      char,
    }));
    setSparkles((prev) => [...prev, ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setSparkles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 820);
  };

  const scrollToSlide = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="view-enter">
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[3px] z-50 pointer-events-none transition-[width] duration-100"
        style={{
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #960928 0%, #E11D48 50%, #F59E0B 100%)',
        }}
        aria-hidden="true"
      />

      {/* Right-side Slide Navigation Rail */}
      <nav
        aria-label="Section navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 px-2.5 py-3 rounded-full bg-white/85 backdrop-blur-md border border-light-outline-variant/40 shadow-sm"
      >
        {SLIDE_IDS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollToSlide(s.id)}
            aria-current={activeSlide === s.id ? 'true' : 'false'}
            aria-label={s.label}
            className="ppt-rail-btn group flex items-center gap-2 cursor-pointer"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity font-mono text-[11px] text-light-on-surface bg-white px-2 py-0.5 rounded-full border border-light-outline-variant/40 shadow-sm whitespace-nowrap">
              {s.label}
            </span>
            <span className="ppt-rail-dot w-2.5 h-2 rounded-full bg-light-outline-variant/80" />
          </button>
        ))}
      </nav>

      {/* Sparkles burst portal */}
      {sparkles.map((sp) => (
        <span
          key={sp.id}
          className="lumaa-sparkle-pop text-light-primary"
          style={
            {
              left: `${sp.x}px`,
              top: `${sp.y}px`,
              '--sx': `${sp.sx}px`,
              '--sy': `${sp.sy}px`,
              '--sr': `${sp.sr}deg`,
            } as React.CSSProperties
          }
          aria-hidden="true"
        >
          {sp.char}
        </span>
      ))}

      {/* SECTION 1: HERO BRAND SHOWCASE */}
      <section
        id="hero"
        className="relative overflow-hidden lumaa-hero-gradient border-b border-light-outline-variant/30 py-8 sm:py-14 lg:py-20"
      >
        {/* Decorative warm glows */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full opacity-45"
            style={{ background: 'radial-gradient(circle, rgba(255, 223, 153, 0.65) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-28 right-[10%] w-[520px] h-[520px] rounded-full opacity-40"
            style={{ background: 'radial-gradient(circle, rgba(243, 185, 170, 0.6) 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/90 border border-light-outline-variant/60 shadow-sm">
              <Sparkles className="w-4 h-4 text-light-primary shrink-0" />
              <span className="font-label text-label-sm text-light-secondary">
                {copy.heroBadge}
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface tracking-tight text-balance">
              {copy.heroTitleTop}
              <br className="hidden sm:inline" />
              <span className="text-light-primary">{copy.heroTitleAccent}</span>{' '}
              {copy.heroTitleEnd}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose leading-relaxed">
              {copy.heroDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('merch')}
                className="lumaa-hover-btn lumaa-primary-breath inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-md cursor-pointer font-label text-label-lg whitespace-nowrap"
              >
                <Store className="w-5 h-5" />
                <span>{copy.heroCtaMerch}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('socials')}
                className="lumaa-hover-btn inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-white text-light-on-surface border border-light-outline-variant shadow-sm cursor-pointer font-label text-label-lg whitespace-nowrap"
              >
                <Truck className="w-5 h-5 text-light-secondary" />
                <span>{copy.heroCtaTrack}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-light-outline-variant/40 max-w-xl">
              <div>
                <p className="font-title text-title-lg text-light-primary tabular-nums">
                  {copy.promise1Title}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {copy.promise1Desc}
                </p>
              </div>
              <div>
                <p className="font-title text-title-lg text-light-primary tabular-nums">
                  {copy.promise2Title}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {copy.promise2Desc}
                </p>
              </div>
              <div>
                <p className="font-title text-title-lg text-light-primary tabular-nums">
                  {copy.promise3Title}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {copy.promise3Desc}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Brand Logo Card */}
          <div className="order-first lg:order-last lg:col-span-5">
            <div
              ref={logoCardRef}
              role="button"
              tabIndex={0}
              onClick={triggerSparkles}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  const rect = e.currentTarget.getBoundingClientRect();
                  triggerSparkles({
                    clientX: rect.left + rect.width / 2,
                    clientY: rect.top + rect.height / 2,
                  } as React.MouseEvent<HTMLDivElement>);
                }
              }}
              onMouseMove={handleLogoMove}
              onMouseLeave={() => setLogoTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(900px) rotateX(${logoTilt.rx}deg) rotateY(${logoTilt.ry}deg)`,
                transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              aria-label="LUMAA LIFE Interactive Logo"
              className="relative rounded-[28px] lumaa-butter-gradient p-3 sm:p-6 shadow-lg border border-light-outline-variant/50 cursor-pointer select-none"
            >
              <div className="rounded-[20px] bg-brand-cream px-4 py-3 sm:p-6 flex flex-row lg:flex-col items-center justify-between lg:justify-center text-left lg:text-center gap-4 border border-light-outline-variant/30">
                <img
                  src={BRAND_LOGO_URL}
                  alt="LUMAA LIFE"
                  referrerPolicy="no-referrer"
                  className="w-[100px] h-[100px] sm:w-full sm:h-auto sm:max-w-[260px] lg:max-w-[300px] rounded-2xl object-contain shadow-sm shrink-0 transition-transform duration-300 hover:scale-[1.03]"
                />
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm whitespace-nowrap">
                    CARRY A SMILE ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md whitespace-nowrap">
                    LUMAA GROUP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: IP SIGNATURE COLLECTIONS (DARK SPOTLIGHT + DRAGGABLE) */}
      <section
        id="home-ip-series"
        className="scroll-mt-[68px] py-16 lg:py-20 lumaa-dark-gradient text-dark-on-surface"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-label text-label-lg text-dark-tertiary mb-1">
                {copy.homeIpEyebrow}
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                {copy.homeIpTitle}
              </h2>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
              {copy.homeIpDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightCard
              draggable
              className="rounded-[24px] p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-surface-container-high font-mono text-mono-md text-dark-tertiary">
                    SERIES 01
                  </span>
                  <Palette className="w-6 h-6 text-dark-tertiary" />
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  {copy.homeIp1Title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                  {copy.homeIp1Desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpIp('Mochi Bear IP')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-dark-tertiary hover:underline cursor-pointer"
              >
                <span>{copy.homeIpCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SpotlightCard>

            <SpotlightCard
              draggable
              className="rounded-[24px] p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-surface-container-high font-mono text-mono-md text-dark-primary">
                    SERIES 02
                  </span>
                  <BookOpen className="w-6 h-6 text-dark-primary" />
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  {copy.homeIp2Title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                  {copy.homeIp2Desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpIp('Studio Butter')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-dark-primary hover:underline cursor-pointer"
              >
                <span>{copy.homeIpCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SpotlightCard>

            <SpotlightCard
              draggable
              className="rounded-[24px] p-6 border border-dark-outline-variant/40 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-surface-container-high font-mono text-mono-md text-dark-secondary">
                    SERIES 03
                  </span>
                  <ShoppingBag className="w-6 h-6 text-dark-secondary" />
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  {copy.homeIp3Title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                  {copy.homeIp3Desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpIp('LUMAA Studio')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-dark-secondary hover:underline cursor-pointer"
              >
                <span>{copy.homeIpCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* SECTION 3: BEST SELLERS */}
      <section
        id="home-bestsellers"
        className="scroll-mt-[68px] py-16 lg:py-20 lumaa-merch-gradient border-b border-light-outline-variant/30"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-label text-label-lg text-light-primary mb-1">
                {copy.homeBestEyebrow}
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {copy.homeBestTitle}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              {copy.homeBestDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                isWished={wishlist.includes(product.id)}
                onOpenDetail={onOpenDetail}
                onToggleWish={onToggleWish}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('merch')}
              className="lumaa-hover-btn inline-flex items-center gap-2 px-7 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg shadow-sm cursor-pointer"
            >
              <span>{copy.homeBestCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="lumaa-hover-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-lg shadow-sm cursor-pointer"
            >
              <span>{copy.homeBestFilterCta}</span>
              <SlidersHorizontal className="w-4 h-4 text-light-primary" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: CUSTOMER REVIEWS */}
      <section
        id="home-reviews"
        className="scroll-mt-[68px] py-16 lg:py-20 lumaa-social-gradient border-b border-light-outline-variant/30"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-label text-label-lg text-light-primary mb-1">
                {copy.homeRevEyebrow}
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {copy.homeRevTitle}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              {copy.homeRevDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CUSTOMER_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="lumaa-hover-card rounded-[24px] bg-white border border-light-outline-variant/50 p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-0.5 text-light-primary">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < rev.stars
                              ? 'fill-light-primary text-light-primary'
                              : 'text-light-outline-variant'
                          }`}
                        />
                      ))}
                      <span className="ml-1.5 font-mono text-mono-md text-light-primary tabular-nums">
                        {rev.score}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-butter/70 font-mono text-[12px] text-light-on-tertiary-container">
                      Verified
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                    {lang === 'en' ? rev.quoteEn : rev.quoteZh}
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant/30 flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {rev.author}
                  </span>
                  <span className="font-label text-label-sm text-light-secondary">
                    {lang === 'en' ? rev.itemEn : rev.itemZh}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: BRAND INTRO */}
      <section
        id="home-about"
        className="scroll-mt-[68px] py-14 lg:py-16 bg-light-surface border-b border-light-outline-variant/30"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="rounded-[24px] bg-white border border-light-outline-variant/50 p-6 lg:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="font-label text-label-sm text-light-primary tracking-wider">
                  {copy.homeAboutEyebrow}
                </span>
                <span className="font-mono text-mono-md text-light-secondary">LUMAA GROUP</span>
              </div>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface mb-3">
                {copy.aboutTitle}
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant leading-relaxed">
                {copy.homeAboutDesc}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
              <span className="px-3 py-1 rounded-full bg-brand-cream border border-light-outline-variant/40 font-mono text-mono-md text-light-secondary">
                SSM REGISTERED · MY
              </span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="lumaa-hover-btn px-6 py-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>{copy.homeAboutCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OFFICIAL SOCIALS */}
      <section
        id="home-socials"
        className="scroll-mt-[68px] py-14 lg:py-16 lumaa-merch-gradient"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-label text-label-lg text-light-primary mb-1">
                {copy.homeSocEyebrow}
              </p>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface">
                {copy.homeSocTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('socials')}
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer transition-colors"
            >
              <span>{copy.homeSocCta}</span>
              <ArrowRight className="w-4 h-4 text-light-primary" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {SOCIAL_CHANNELS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lumaa-social-card rounded-2xl border border-light-outline-variant/50 bg-white p-4 flex items-center justify-between gap-2 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="lumaa-social-logo w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ background: social.bgStyle }}
                  >
                    <SocialIcon id={social.id} className={social.id === 'xhs' ? 'w-6 h-6' : 'w-5 h-5'} />
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface truncate">
                    {lang === 'en' ? social.nameEn : social.nameZh}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-light-primary lumaa-social-arrow shrink-0 hidden sm:block" />
              </a>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-light-outline-variant/50 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-body-md text-light-on-surface-variant text-center sm:text-left">
              {copy.entryBarDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('policies')}
                className="px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer inline-flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-4 h-4 text-light-primary" />
                <span>{copy.entryTcBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer inline-flex items-center gap-1.5 transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-light-primary" />
                <span>{copy.entryFaqBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
