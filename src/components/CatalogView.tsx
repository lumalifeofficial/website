import React, { useState } from 'react';
import { getText } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { CatalogFilterState, Language } from '../types/lumaa';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  lang: Language;
  filterState: CatalogFilterState;
  onChangeFilterState: (next: CatalogFilterState) => void;
  wishlist: string[];
  onBack: () => void;
  onOpenDetail: (id: string, imgEl: HTMLImageElement | null) => void;
  onAddCart: (id: string, sourceEl: HTMLElement) => void;
  onToggleWish: (id: string, sourceEl: HTMLElement) => void;
}

const IP_OPTIONS = ['all', 'Mochi Bear IP', 'Studio Butter', 'LUMAA Studio', 'LUMAA & Friends'];
const PRICE_PRESETS = ['all', '0-15', '15-25', '25-999'];
const CAT_OPTIONS = ['all', '饰品挂件', '包袋收纳', '桌面文具'];

export const CatalogView: React.FC<CatalogViewProps> = ({
  lang,
  filterState,
  onChangeFilterState,
  wishlist,
  onBack,
  onOpenDetail,
  onAddCart,
  onToggleWish,
}) => {
  const t = (key: Parameters<typeof getText>[1], arg?: unknown) => getText(lang, key, arg);
  const [activePreset, setActivePreset] = useState<string>(() => {
    if (filterState.minPrice === null && filterState.maxPrice === null) return 'all';
    if (filterState.minPrice === 0 && filterState.maxPrice === 15) return '0-15';
    if (filterState.minPrice === 15 && filterState.maxPrice === 25) return '15-25';
    if (filterState.minPrice === 25 && filterState.maxPrice === null) return '25-999';
    return '';
  });

  let list = PRODUCTS.filter((p) => {
    if (filterState.ip !== 'all' && p.designer !== filterState.ip) return false;
    if (filterState.category !== 'all' && p.category !== filterState.category) return false;
    if (filterState.minPrice !== null && p.price < filterState.minPrice) return false;
    if (filterState.maxPrice !== null && p.price > filterState.maxPrice) return false;
    return true;
  });

  if (filterState.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  else if (filterState.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

  const resetFilters = () => {
    setActivePreset('all');
    onChangeFilterState({ ip: 'all', category: 'all', minPrice: null, maxPrice: null, sort: 'default' });
  };

  const handlePricePreset = (preset: string) => {
    setActivePreset(preset);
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

  const chipClass = (active: boolean, smallPad = false) => {
    const pad = smallPad ? 'px-3.5 py-1.5' : 'px-3.5 py-2';
    return active
      ? `${pad} rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer`
      : `${pad} rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm cursor-pointer`;
  };

  return (
    <section id="catalog" className="view-stage py-14 lg:py-16 lumaa-merch-gradient">
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{t('back_home')}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-6 border-b border-light-outline-variant/40 mb-8">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">CHAPTER 03 · ALL MERCHANDISE CATALOG</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {t('cat_title')}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span id="catalog-count" className="font-mono text-mono-md text-light-secondary">
              {t('cat_count', list.length)}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm cursor-pointer"
            >
              {t('cat_reset')}
            </button>
          </div>
        </div>

        {/* Filter Control Panel */}
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 mb-8 flex flex-col gap-5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{t('cat_ip_label')}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="IP 系列筛选">
                {IP_OPTIONS.map((ip) => {
                  const active = filterState.ip === ip;
                  return (
                    <button
                      key={ip}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeFilterState({ ...filterState, ip })}
                      className={`ip-chip ${chipClass(active)}`}
                    >
                      {ip === 'all' ? t('cat_ip_all') : ip}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{t('cat_price_label')}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="价格区间预设">
                {PRICE_PRESETS.map((preset) => {
                  const active = activePreset === preset;
                  const label =
                    preset === 'all'
                      ? t('cat_price_all')
                      : preset === '0-15'
                        ? t('cat_price_1')
                        : preset === '15-25'
                          ? 'RM 15 – 25'
                          : t('cat_price_3');
                  return (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handlePricePreset(preset)}
                      className={`price-chip ${chipClass(active)}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <label htmlFor="price-min-input" className="font-label text-label-sm text-light-on-surface-variant">
                  {t('cat_price_custom')}
                </label>
                <input
                  type="number"
                  id="price-min-input"
                  min={0}
                  max={200}
                  value={filterState.minPrice ?? ''}
                  onChange={(e) => {
                    setActivePreset('');
                    const v = e.target.value.trim();
                    onChangeFilterState({ ...filterState, minPrice: v === '' ? null : Number(v) });
                  }}
                  placeholder={t('cat_min_ph')}
                  className="w-28 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface"
                />
                <span className="font-mono text-mono-md text-light-on-surface-variant">—</span>
                <input
                  type="number"
                  id="price-max-input"
                  min={0}
                  max={200}
                  value={filterState.maxPrice ?? ''}
                  onChange={(e) => {
                    setActivePreset('');
                    const v = e.target.value.trim();
                    onChangeFilterState({ ...filterState, maxPrice: v === '' ? null : Number(v) });
                  }}
                  placeholder={t('cat_max_ph')}
                  className="w-28 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="商品品类筛选">
              <span className="font-label text-label-sm text-light-on-surface-variant mr-1">{t('cat_cat_label')}</span>
              {CAT_OPTIONS.map((cat) => {
                const active = filterState.category === cat;
                const label =
                  cat === 'all'
                    ? t('cat_cat_all')
                    : cat === '饰品挂件'
                      ? t('filter_acc')
                      : cat === '包袋收纳'
                        ? t('filter_bag')
                        : t('filter_stat');
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeFilterState({ ...filterState, category: cat })}
                    className={`cat-chip ${chipClass(active, true)}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="catalog-sort-select" className="font-label text-label-sm text-light-on-surface-variant">
                {t('cat_sort_label')}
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
                className="rounded-full bg-light-surface-container-low border border-light-outline-variant px-4 py-1.5 font-label text-label-sm text-light-on-surface cursor-pointer"
              >
                <option value="default">{t('sort_default')}</option>
                <option value="price-asc">{t('sort_asc')}</option>
                <option value="price-desc">{t('sort_desc')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div
          id="catalog-product-grid"
          className="lumaa-catalog-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
        >
          {list.length === 0 ? (
            <div className="col-span-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 py-14 px-6 flex flex-col items-center text-center gap-3">
              <span className="material-symbols-outlined text-[40px] text-light-secondary">search_off</span>
              <p className="font-title text-title-lg text-light-on-surface">{t('cat_empty_title')}</p>
              <p className="font-body text-body-md text-light-on-surface-variant">{t('cat_empty_desc')}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="lumaa-hover-btn mt-2 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
              >
                {t('cat_empty_reset')}
              </button>
            </div>
          ) : (
            list.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                lang={lang}
                isWished={wishlist.includes(p.id)}
                onOpenDetail={onOpenDetail}
                onAddCart={onAddCart}
                onToggleWish={onToggleWish}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};
