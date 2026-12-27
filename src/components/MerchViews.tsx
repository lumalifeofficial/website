import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, SlidersHorizontal, X } from 'lucide-react';
import { formatCatalogCount, UI_COPY } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { CategoryFilter, Lang, PageView, SortOption } from '../types';
import { ProductCard } from './ProductCard';

interface MerchViewProps {
  lang: Lang;
  activeCategory: CategoryFilter;
  onChangeCategory: (cat: CategoryFilter) => void;
  wishlist: string[];
  onBack: () => void;
  onNavigate: (view: PageView) => void;
  onOpenDetail: (id: string) => void;
  onToggleWish: (id: string, sourceEl?: HTMLElement | null) => void;
  onAddToCart: (id: string, variantId: string, sourceEl?: HTMLElement | null) => void;
}

export const MerchView: React.FC<MerchViewProps> = ({
  lang,
  activeCategory,
  onChangeCategory,
  wishlist,
  onBack,
  onNavigate,
  onOpenDetail,
  onToggleWish,
  onAddToCart,
}) => {
  const copy = UI_COPY[lang];
  const [gridKey, setGridKey] = useState(0);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleFilter = (cat: CategoryFilter) => {
    onChangeCategory(cat);
    setGridKey((k) => k + 1);
  };

  const categories: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: copy.filterAll },
    { id: '饰品挂件', label: copy.filterAcc },
    { id: '包袋收纳', label: copy.filterBag },
    { id: '桌面文具', label: copy.filterStat },
  ];

  return (
    <section className="view-enter py-12 lg:py-16 lumaa-merch-gradient min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.backHome}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">
              PRE-ORDER COLLECTION
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {copy.ch3Title}
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            {copy.ch3Desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-8" role="group">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilter(cat.id)}
                className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer transition-all active:scale-95 ${
                  active
                    ? 'lumaa-ribbon-gradient text-light-on-primary shadow-sm'
                    : 'bg-white text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          key={gridKey}
          className="lumaa-slide-in-right grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch"
        >
          {filtered.map((product) => (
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

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="lumaa-hover-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-lg shadow-sm cursor-pointer"
          >
            <span>{copy.ch3CatalogCta}</span>
            <SlidersHorizontal className="w-4 h-4 text-light-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

interface CatalogViewProps {
  lang: Lang;
  initialIpFilter: string;
  onChangeIpFilter: (ip: string) => void;
  wishlist: string[];
  onBack: () => void;
  onOpenDetail: (id: string) => void;
  onToggleWish: (id: string, sourceEl?: HTMLElement | null) => void;
  onAddToCart: (id: string, variantId: string, sourceEl?: HTMLElement | null) => void;
}

const IP_OPTIONS = ['all', 'Mochi Bear IP', 'Studio Butter', 'LUMAA Studio', 'LUMAA & Friends'];
const PRICE_PRESETS = [
  { id: 'all', min: '', max: '' },
  { id: '0-15', min: '0', max: '15' },
  { id: '15-25', min: '15', max: '25' },
  { id: '25-999', min: '25', max: '' },
];

export const CatalogView: React.FC<CatalogViewProps> = ({
  lang,
  initialIpFilter,
  onChangeIpFilter,
  wishlist,
  onBack,
  onOpenDetail,
  onToggleWish,
  onAddToCart,
}) => {
  const copy = UI_COPY[lang];
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [pricePreset, setPricePreset] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState<SortOption>('default');
  const [gridKey, setGridKey] = useState(0);

  const resetAll = () => {
    setSearch('');
    onChangeIpFilter('all');
    setCategory('all');
    setPricePreset('all');
    setMinPrice('');
    setMaxPrice('');
    setSort('default');
    setGridKey((k) => k + 1);
  };

  const handlePreset = (presetId: string) => {
    setPricePreset(presetId);
    const p = PRICE_PRESETS.find((x) => x.id === presetId);
    if (p) {
      setMinPrice(p.min);
      setMaxPrice(p.max);
    }
    setGridKey((k) => k + 1);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const minVal = minPrice !== '' ? Number(minPrice) : 0;
    const maxVal = maxPrice !== '' ? Number(maxPrice) : Infinity;

    const list = PRODUCTS.filter((p) => {
      if (initialIpFilter !== 'all' && p.designer !== initialIpFilter) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (p.price < minVal || p.price > maxVal) return false;
      if (q) {
        const hay = `${p.name} ${p.en} ${p.sku} ${p.designer} ${p.category} ${p.categoryEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [initialIpFilter, category, minPrice, maxPrice, search, sort]);

  return (
    <section className="view-enter py-12 lg:py-16 lumaa-merch-gradient min-h-[75vh]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.backHome}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant/40 mb-6">
          <div>
            <p className="font-label text-label-lg text-light-primary mb-1">
              ALL MERCHANDISE CATALOG
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {copy.catTitle}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-mono-md text-light-secondary tabular-nums">
              {formatCatalogCount(lang, filtered.length)}
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="px-4 py-2 rounded-full bg-white border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
            >
              {copy.catReset}
            </button>
          </div>
        </div>

        {/* Filter Control Panel */}
        <div className="rounded-2xl bg-white border border-light-outline-variant/50 p-5 sm:p-6 mb-8 flex flex-col gap-5 shadow-sm">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-light-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded-full bg-light-surface-container-low border border-light-outline-variant/60 pl-11 pr-10 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/15"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-black/10 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* IP Filter */}
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{copy.catIpLabel}</p>
              <div className="flex flex-wrap gap-2">
                {IP_OPTIONS.map((ip) => {
                  const active = initialIpFilter === ip;
                  return (
                    <button
                      key={ip}
                      type="button"
                      onClick={() => {
                        onChangeIpFilter(ip);
                        setGridKey((k) => k + 1);
                      }}
                      className={`px-3.5 py-2 rounded-full font-label text-label-sm cursor-pointer transition-colors ${
                        active
                          ? 'lumaa-ribbon-gradient text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container'
                      }`}
                    >
                      {ip === 'all' ? copy.catIpAll : ip}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-light-secondary">{copy.catPriceLabel}</p>
              <div className="flex flex-wrap gap-2">
                {PRICE_PRESETS.map((preset) => {
                  const active = pricePreset === preset.id;
                  const label =
                    preset.id === 'all'
                      ? copy.catPriceAll
                      : preset.id === '0-15'
                        ? copy.catPrice1
                        : preset.id === '15-25'
                          ? 'RM 15 – 25'
                          : copy.catPrice3;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePreset(preset.id)}
                      className={`px-3.5 py-2 rounded-full font-label text-label-sm cursor-pointer transition-colors ${
                        active
                          ? 'lumaa-ribbon-gradient text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {copy.catPriceCustom}
                </span>
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={minPrice}
                  onChange={(e) => {
                    setMinPrice(e.target.value);
                    setPricePreset('custom');
                  }}
                  placeholder={copy.catMinPh}
                  className="w-24 sm:w-28 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                <span className="font-mono text-mono-md text-light-on-surface-variant">—</span>
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(e.target.value);
                    setPricePreset('custom');
                  }}
                  placeholder={copy.catMaxPh}
                  className="w-24 sm:w-28 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
                {copy.catCatLabel}
              </span>
              {(
                [
                  { id: 'all', label: copy.catCatAll },
                  { id: '饰品挂件', label: copy.filterAcc },
                  { id: '包袋收纳', label: copy.filterBag },
                  { id: '桌面文具', label: copy.filterStat },
                ] as const
              ).map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCategory(c.id);
                      setGridKey((k) => k + 1);
                    }}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors ${
                      active
                        ? 'lumaa-ribbon-gradient text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="catalog-sort-select"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                {copy.catSortLabel}
              </label>
              <select
                id="catalog-sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-full bg-light-surface-container-low border border-light-outline-variant px-4 py-1.5 font-label text-label-sm text-light-on-surface cursor-pointer focus:outline-none focus:border-light-primary"
              >
                <option value="default">{copy.sortDefault}</option>
                <option value="price-asc">{copy.sortAsc}</option>
                <option value="price-desc">{copy.sortDesc}</option>
              </select>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-light-outline-variant/50 p-12 text-center flex flex-col items-center gap-3">
            <h3 className="font-title text-title-lg text-light-on-surface">
              {copy.catEmptyTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              {copy.catEmptyDesc}
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-2 px-6 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
            >
              {copy.catEmptyReset}
            </button>
          </div>
        ) : (
          <div
            key={gridKey}
            className="lumaa-slide-in-right grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch"
          >
            {filtered.map((product) => (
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
        )}
      </div>
    </section>
  );
};
