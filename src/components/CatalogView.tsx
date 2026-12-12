import React from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import type { CatalogFilterState, Lang } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  lang: Lang;
  filterState: CatalogFilterState;
  searchTerm: string;
  onChangeFilterState: (next: CatalogFilterState) => void;
  wishlist: string[];
  onBack: () => void;
  onOpenDetail: (id: string) => void;
  onAddToCart: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  isMobile: boolean;
}

const IP_OPTIONS = [
  { value: 'all', labelKey: 'cat_ip_all' as const },
  { value: 'Mochi Bear IP', label: 'Mochi Bear IP' },
  { value: 'Studio Butter', label: 'Studio Butter' },
  { value: 'LUMAA Studio', label: 'LUMAA Studio' },
  { value: 'LUMAA & Friends', label: 'LUMAA & Friends' },
];

const PRICE_PRESETS = [
  { value: 'all', labelKey: 'cat_price_all' as const },
  { value: '0-15', labelKey: 'cat_price_1' as const },
  { value: '15-25', label: 'RM 15 – 25' },
  { value: '25-999', labelKey: 'cat_price_3' as const },
];

const CAT_OPTIONS = [
  { value: 'all', labelKey: 'cat_cat_all' as const },
  { value: '饰品挂件', labelKey: 'filter_acc' as const },
  { value: '包袋收纳', labelKey: 'filter_bag' as const },
  { value: '桌面文具', labelKey: 'filter_stat' as const },
];

export const CatalogView: React.FC<CatalogViewProps> = ({
  lang,
  filterState,
  searchTerm,
  onChangeFilterState,
  wishlist,
  onBack,
  onOpenDetail,
  onAddToCart,
  onToggleWishlist,
  isMobile,
}) => {
  const dict = I18N[lang];

  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (normalizedSearch) {
      const searchable = [p.name, p.en, p.sku, p.category, p.categoryEn, p.designer]
        .join(' ')
        .toLocaleLowerCase();
      if (!searchable.includes(normalizedSearch)) return false;
    }
    if (filterState.ip !== 'all' && p.designer !== filterState.ip) return false;
    if (filterState.category !== 'all' && p.category !== filterState.category) return false;
    if (filterState.minPrice !== null && p.price < filterState.minPrice) return false;
    if (filterState.maxPrice !== null && p.price > filterState.maxPrice) return false;
    return true;
  });

  if (filterState.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  else if (filterState.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

  const activePreset = (() => {
    if (filterState.minPrice === null && filterState.maxPrice === null) return 'all';
    if (filterState.minPrice === 0 && filterState.maxPrice === 15) return '0-15';
    if (filterState.minPrice === 15 && filterState.maxPrice === 25) return '15-25';
    if (filterState.minPrice === 25 && filterState.maxPrice === null) return '25-999';
    return '';
  })();

  const handleReset = () => {
    onChangeFilterState({
      ip: 'all',
      category: 'all',
      minPrice: null,
      maxPrice: null,
      sort: 'default',
    });
  };

  const handlePresetClick = (preset: string) => {
    if (preset === 'all') {
      onChangeFilterState({ ...filterState, minPrice: null, maxPrice: null });
    } else {
      const [minV, maxV] = preset.split('-').map(Number);
      onChangeFilterState({
        ...filterState,
        minPrice: minV,
        maxPrice: maxV >= 999 ? null : maxV,
      });
    }
  };

  return (
    <section id="catalog" className="view-stage py-10 sm:py-14 lg:py-16 lumaa-merch-gradient">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{dict.back_home}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md pb-5 sm:pb-6 border-b border-light-outline-variant/40 mb-6 sm:mb-8">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">
              ALL MERCHANDISE CATALOG
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {dict.cat_title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {searchTerm.trim() && (
              <span className="max-w-[180px] truncate rounded-full bg-brand-blush/25 px-3 py-1 font-label text-label-sm text-light-secondary">
                {lang === 'en' ? `Search: ${searchTerm}` : `搜索：${searchTerm}`}
              </span>
            )}
            <span className="font-mono text-mono-md text-light-secondary">
              {dict.cat_count(list.length)}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-sm cursor-pointer"
            >
              {dict.cat_reset}
            </button>
          </div>
        </div>

        {/* Filter Control Panel */}
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 sm:p-6 mb-6 sm:mb-8 flex flex-col gap-5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{dict.cat_ip_label}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={dict.cat_ip_label}>
                {IP_OPTIONS.map((opt) => {
                  const active = filterState.ip === opt.value;
                  const label = opt.labelKey ? dict[opt.labelKey] : opt.label;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeFilterState({ ...filterState, ip: opt.value })}
                      className={
                        active
                          ? 'ip-chip px-3.5 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer'
                          : 'ip-chip px-3.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm cursor-pointer'
                      }
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{dict.cat_price_label}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={dict.cat_price_label}>
                {PRICE_PRESETS.map((preset) => {
                  const active = activePreset === preset.value;
                  const label = preset.labelKey ? dict[preset.labelKey] : preset.label;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handlePresetClick(preset.value)}
                      className={
                        active
                          ? 'price-chip px-3.5 py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer'
                          : 'price-chip px-3.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm cursor-pointer'
                      }
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <label
                  htmlFor="price-min-input"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  {dict.cat_price_custom}
                </label>
                <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                  <input
                    type="number"
                    id="price-min-input"
                    inputMode="decimal"
                    min={0}
                    max={200}
                    value={filterState.minPrice === null ? '' : filterState.minPrice}
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      onChangeFilterState({
                        ...filterState,
                        minPrice: val === '' ? null : Number(val),
                      });
                    }}
                    placeholder={dict.cat_min_ph}
                    className="min-w-0 flex-1 max-w-[120px] min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface"
                  />
                  <span className="font-mono text-mono-md text-light-on-surface-variant shrink-0">—</span>
                  <input
                    type="number"
                    id="price-max-input"
                    inputMode="decimal"
                    min={0}
                    max={200}
                    value={filterState.maxPrice === null ? '' : filterState.maxPrice}
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      onChangeFilterState({
                        ...filterState,
                        maxPrice: val === '' ? null : Number(val),
                      });
                    }}
                    placeholder={dict.cat_max_ph}
                    className="min-w-0 flex-1 max-w-[120px] min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category filter">
              <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
                {dict.cat_cat_label}
              </span>
              {CAT_OPTIONS.map((opt) => {
                const active = filterState.category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeFilterState({ ...filterState, category: opt.value })}
                    className={
                      active
                        ? 'cat-chip min-h-[40px] px-3.5 py-1.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer'
                        : 'cat-chip min-h-[40px] px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm cursor-pointer'
                    }
                  >
                    {dict[opt.labelKey]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <label
                htmlFor="catalog-sort-select"
                className="font-label text-label-sm text-light-on-surface-variant shrink-0"
              >
                {dict.cat_sort_label}
              </label>
              <select
                id="catalog-sort-select"
                value={filterState.sort}
                onChange={(e) =>
                  onChangeFilterState({
                    ...filterState,
                    sort: e.target.value as CatalogFilterState['sort'],
                  })
                }
                className="flex-1 sm:flex-initial min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant px-4 py-1.5 font-label text-label-sm text-light-on-surface cursor-pointer"
              >
                <option value="default">{dict.sort_default}</option>
                <option value="price-asc">{dict.sort_asc}</option>
                <option value="price-desc">{dict.sort_desc}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid or Empty State */}
        <div
          className={`lumaa-catalog-grid ${
            isMobile
              ? 'grid grid-cols-2 gap-2.5 items-stretch'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch'
          }`}
        >
          {list.length === 0 ? (
            <div className="lumaa-slide-in-right col-span-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 py-14 px-6 flex flex-col items-center text-center gap-3">
              <span className="material-symbols-outlined text-[40px] text-light-secondary">
                search_off
              </span>
              <p className="font-title text-title-lg text-light-on-surface">{dict.cat_empty_title}</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {dict.cat_empty_desc}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="lumaa-hover-btn mt-2 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
              >
                {dict.cat_empty_reset}
              </button>
            </div>
          ) : (
            list.map((p, idx) => (
              <ProductCard
                key={`${p.id}-${filterState.ip}-${filterState.category}-${filterState.sort}`}
                product={p}
                lang={lang}
                wished={wishlist.includes(p.id)}
                onOpenDetail={onOpenDetail}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                enterClass="lumaa-slide-in-right"
                animationDelayMs={Math.min(idx, 6) * 28}
                useCategorySub
                compactMobile={isMobile}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};
