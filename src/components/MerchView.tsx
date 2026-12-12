import React, { useEffect, useRef, useState } from 'react';
import { getText } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { Language, PageView } from '../types/lumaa';
import { ProductCard } from './ProductCard';

interface MerchViewProps {
  lang: Language;
  activeFilter: string;
  onChangeFilter: (filter: string) => void;
  wishlist: string[];
  onBack: () => void;
  onNavigate: (view: PageView) => void;
  onOpenDetail: (id: string, imgEl: HTMLImageElement | null) => void;
  onAddCart: (id: string, sourceEl: HTMLElement) => void;
  onToggleWish: (id: string, sourceEl: HTMLElement) => void;
}

const FILTER_OPTIONS = [
  { value: 'all', key: 'filter_all' as const },
  { value: '饰品挂件', key: 'filter_acc' as const },
  { value: '包袋收纳', key: 'filter_bag' as const },
  { value: '桌面文具', key: 'filter_stat' as const },
];

export const MerchView: React.FC<MerchViewProps> = ({
  lang,
  activeFilter,
  onChangeFilter,
  wishlist,
  onBack,
  onNavigate,
  onOpenDetail,
  onAddCart,
  onToggleWish,
}) => {
  const t = (key: Parameters<typeof getText>[1]) => getText(lang, key);
  const [visibleCount, setVisibleCount] = useState(6);
  const [animState, setAnimState] = useState<'idle' | 'out-left' | 'out-right' | 'in-right' | 'in-left'>('idle');
  const [displayedFilter, setDisplayedFilter] = useState(activeFilter);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Sync external filter jumps (e.g. from Navbar dropdown)
  useEffect(() => {
    if (activeFilter !== displayedFilter) {
      setDisplayedFilter(activeFilter);
      setVisibleCount(activeFilter === 'all' ? 6 : PRODUCTS.length);
    }
  }, [activeFilter, displayedFilter]);

  const filteredProducts =
    displayedFilter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === displayedFilter);
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // Prefetch remaining items before reaching bottom
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => (prev < filteredProducts.length ? filteredProducts.length : prev));
        }
      },
      { rootMargin: `${window.innerHeight || 900}px 0px` }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [filteredProducts.length]);

  const handleSelectFilter = (nextFilter: string, nextIdx: number) => {
    if (nextFilter === activeFilter) return;
    const prevIdx = FILTER_OPTIONS.findIndex((o) => o.value === activeFilter);
    const dir = nextIdx >= prevIdx ? 1 : -1;
    onChangeFilter(nextFilter);
    setAnimState(dir >= 0 ? 'out-left' : 'out-right');

    window.setTimeout(() => {
      setDisplayedFilter(nextFilter);
      setVisibleCount(nextFilter === 'all' ? 6 : PRODUCTS.length);
      setAnimState(dir >= 0 ? 'in-right' : 'in-left');
    }, 145);
  };

  const gridSwitchClass =
    animState === 'out-left'
      ? 'is-switching-left'
      : animState === 'out-right'
        ? 'is-switching-right'
        : '';

  const cardEnterClass =
    animState === 'in-right'
      ? 'lumaa-slide-in-right'
      : animState === 'in-left'
        ? 'lumaa-slide-in-left'
        : '';

  return (
    <section id="merch" className="view-stage py-14 lg:py-20 lumaa-merch-gradient border-b border-light-outline-variant/30">
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{t('back_home')}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10 reveal-item is-visible">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">PRE-ORDER COLLECTION</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {t('ch3_title')}
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-balance">{t('ch3_desc')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-8 reveal-item is-visible" role="group" aria-label="文创品类筛选">
          {FILTER_OPTIONS.map((opt, idx) => {
            const active = activeFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectFilter(opt.value, idx)}
                className={
                  active
                    ? 'filter-chip px-4 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg cursor-pointer shadow-sm'
                    : 'filter-chip px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container font-label text-label-lg cursor-pointer'
                }
              >
                {t(opt.key)}
              </button>
            );
          })}
        </div>

        <div
          id="product-grid"
          className={`lumaa-catalog-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch ${gridSwitchClass}`}
        >
          {visibleProducts.map((p, idx) => (
            <ProductCard
              key={`${displayedFilter}-${p.id}`}
              product={p}
              lang={lang}
              isWished={wishlist.includes(p.id)}
              onOpenDetail={onOpenDetail}
              onAddCart={onAddCart}
              onToggleWish={onToggleWish}
              enterClassName={cardEnterClass}
              enterDelayMs={cardEnterClass ? Math.min(idx, 6) * 28 : undefined}
            />
          ))}
        </div>

        <div ref={sentinelRef} id="merch-prefetch-sentinel" className="h-4 w-full" aria-hidden="true" />

        <div className="mt-8 flex justify-center reveal-item is-visible">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="lumaa-hover-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg shadow-sm cursor-pointer"
          >
            <span>{t('ch3_catalog_cta')}</span>
            <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
              tune
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
