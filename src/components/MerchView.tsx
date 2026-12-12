import React, { useEffect, useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import type { Lang, PageView } from '../types';
import { ProductCard } from './ProductCard';

interface MerchViewProps {
  lang: Lang;
  activeFilter: string;
  onChangeFilter: (filter: string) => void;
  wishlist: string[];
  onBack: () => void;
  onNavigate: (view: PageView) => void;
  onOpenDetail: (id: string) => void;
  onAddToCart: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  isMobile: boolean;
}

const FILTERS = [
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
  onAddToCart,
  onToggleWishlist,
  isMobile,
}) => {
  const dict = I18N[lang];
  const [visibleCount, setVisibleCount] = useState(6);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    setVisibleCount(activeFilter === 'all' ? 6 : PRODUCTS.length);
  }, [activeFilter]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => (prev < filtered.length ? filtered.length : prev));
        }
      },
      { rootMargin: `${window.innerHeight || 900}px 0px` }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [filtered.length]);

  const list = filtered.slice(0, visibleCount);
  const enterCls = slideDir >= 0 ? 'lumaa-slide-in-right' : 'lumaa-slide-in-left';

  const handleFilterClick = (nextFilter: string, nextIdx: number) => {
    if (nextFilter === activeFilter) return;
    const prevIdx = FILTERS.findIndex((f) => f.value === activeFilter);
    setSlideDir(nextIdx >= prevIdx ? 1 : -1);
    onChangeFilter(nextFilter);
  };

  return (
    <section id="merch" className="view-stage py-10 sm:py-14 lg:py-20 lumaa-merch-gradient border-b border-light-outline-variant/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 sm:mb-6 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{dict.back_home}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md mb-7 sm:mb-10">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">PRE-ORDER COLLECTION</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {dict.ch3_title}
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-balance">
            {dict.ch3_desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-6 sm:mb-8" role="group" aria-label="Category filter">
          {FILTERS.map((f, idx) => {
            const active = activeFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterClick(f.value, idx)}
                className={
                  active
                    ? 'filter-chip min-h-[42px] px-4 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm sm:text-label-lg cursor-pointer shadow-sm'
                    : 'filter-chip min-h-[42px] px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container font-label text-label-sm sm:text-label-lg cursor-pointer'
                }
              >
                {dict[f.key]}
              </button>
            );
          })}
        </div>

        <div
          key={activeFilter}
          className={`lumaa-catalog-grid ${
            isMobile
              ? 'grid grid-cols-2 gap-2.5 items-stretch'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch'
          }`}
        >
          {list.map((p, idx) => (
            <ProductCard
              key={p.id}
              product={p}
              lang={lang}
              wished={wishlist.includes(p.id)}
              onOpenDetail={onOpenDetail}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              enterClass={enterCls}
              animationDelayMs={Math.min(idx, 6) * 28}
              compactMobile={isMobile}
            />
          ))}
        </div>

        <div ref={sentinelRef} className="h-4 w-full" aria-hidden="true" />

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="lumaa-hover-btn w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg shadow-sm cursor-pointer text-center"
          >
            <span>{dict.ch3_catalog_cta}</span>
            <span className="material-symbols-outlined text-[18px] text-light-primary shrink-0" aria-hidden="true">
              tune
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
