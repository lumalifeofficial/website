import React, { useEffect, useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { getProductVariant, PRODUCTS } from '../data/products';
import type { Lang } from '../types';
import { triggerJellyPop } from '../utils/animations';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  productId: string;
  lang: Lang;
  wishlist: string[];
  onBack: () => void;
  onOpenDetail: (id: string) => void;
  onAddToCart: (id: string, variantId?: string, qty?: number) => void;
  onToggleWishlist: (id: string) => void;
  isMobile: boolean;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  productId,
  lang,
  wishlist,
  onBack,
  onOpenDetail,
  onAddToCart,
  onToggleWishlist,
  isMobile,
}) => {
  const dict = I18N[lang];
  const product = PRODUCTS.find((x) => x.id === productId) || PRODUCTS[0];

  const [variantId, setVariantId] = useState<string>(product.variants[0]?.id || 'default');
  const [qty, setQty] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tileCanvasRef = useRef<HTMLCanvasElement>(null);
  const tileRafRef = useRef<number | null>(null);
  const dragStateRef = useRef({ dragging: false, startX: 0, deltaX: 0 });

  useEffect(() => {
    setVariantId(product.variants[0]?.id || 'default');
    setQty(1);
    setAddedToast(false);
  }, [product]);

  useEffect(() => {
    return () => {
      if (tileRafRef.current) cancelAnimationFrame(tileRafRef.current);
    };
  }, []);

  const slides = product.variants.map((item, idx) => {
    const label = lang === 'en' ? item.nameEn : item.name;
    const sku = `${product.sku}-${item.id.slice(0, 3).toUpperCase()}`;
    return {
      variantId: item.id,
      color: item.color,
      img: product.img,
      label,
      sku,
      zoomed: idx % 2 === 1,
    };
  });

  const activeVariant = getProductVariant(product, variantId);
  const slideIdx = Math.max(
    0,
    slides.findIndex((s) => s.variantId === (activeVariant?.id || variantId))
  );

  const playTileDissolve = (prevIdx: number) => {
    const canvas = tileCanvasRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!canvas || !viewport || !track) return;

    const prevSlideEl = track.children[prevIdx] as HTMLElement | undefined;
    const prevImg = prevSlideEl?.querySelector('img');
    const prevSlide = slides[prevIdx];
    if (!prevImg || !prevImg.complete || !prevImg.naturalWidth) return;

    if (tileRafRef.current) {
      cancelAnimationFrame(tileRafRef.current);
      tileRafRef.current = null;
    }

    const W = viewport.clientWidth || 400;
    const H = viewport.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.classList.remove('hidden');

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      const off = document.createElement('canvas');
      off.width = canvas.width;
      off.height = canvas.height;
      const octx = off.getContext('2d');
      if (!octx) return;
      octx.scale(dpr, dpr);

      const iw = prevImg.naturalWidth;
      const ih = prevImg.naturalHeight;
      const scale = Math.max(W / iw, H / ih) * (prevIdx % 2 === 1 ? 1.06 : 1);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) / 2;
      const dy = (H - dh) / 2;
      octx.drawImage(prevImg, dx, dy, dw, dh);

      if (prevSlide?.color) {
        const grad = octx.createRadialGradient(W * 0.8, H * 0.8, 0, W * 0.8, H * 0.8, W * 0.58);
        grad.addColorStop(0, `${prevSlide.color}33`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        octx.fillStyle = grad;
        octx.fillRect(0, 0, W, H);
        octx.strokeStyle = `${prevSlide.color}66`;
        octx.lineWidth = 10;
        octx.strokeRect(0, 0, W, H);
      }

      const TILE = 54;
      const cols = Math.ceil(W / TILE);
      const rows = Math.ceil(H / TILE);
      const tiles: Array<{ x: number; y: number; w: number; h: number; tStart: number; tEnd: number }> = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * TILE;
          const y = r * TILE;
          tiles.push({
            x,
            y,
            w: Math.min(TILE, W - x),
            h: Math.min(TILE, H - y),
            tStart: 0,
            tEnd: 0,
          });
        }
      }
      for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = tiles[i];
        tiles[i] = tiles[j];
        tiles[j] = tmp;
      }

      const TOTAL_MS = 800;
      const FADE_MS = 220;
      const STAGGER_SPAN = TOTAL_MS - FADE_MS;
      const count = tiles.length;
      tiles.forEach((tile, idx) => {
        tile.tStart = count > 1 ? (idx / (count - 1)) * STAGGER_SPAN : 0;
        tile.tEnd = tile.tStart + FADE_MS;
      });

      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let anyLeft = false;
        for (let i = 0; i < count; i++) {
          const t = tiles[i];
          if (elapsed >= t.tEnd) continue;
          anyLeft = true;
          const pFade = elapsed <= t.tStart ? 0 : Math.min(1, (elapsed - t.tStart) / FADE_MS);
          const alpha = 1 - pFade;
          const sx = t.x * dpr;
          const sy = t.y * dpr;
          const sw = t.w * dpr;
          const sh = t.h * dpr;
          ctx.globalAlpha = alpha;
          ctx.drawImage(off, sx, sy, sw, sh, sx, sy, sw, sh);
        }
        ctx.globalAlpha = 1;

        if (anyLeft && elapsed < TOTAL_MS) {
          tileRafRef.current = requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvas.classList.add('hidden');
          tileRafRef.current = null;
        }
      };
      tileRafRef.current = requestAnimationFrame(step);
    } catch {
      canvas.classList.add('hidden');
    }
  };

  const selectSlide = (nextIdx: number, useDissolve = true) => {
    const targetIdx = (nextIdx + slides.length) % slides.length;
    if (useDissolve && targetIdx !== slideIdx) {
      playTileDissolve(slideIdx);
    }
    const slide = slides[targetIdx];
    if (slide) {
      setVariantId(slide.variantId);
    }
  };

  const wished = wishlist.includes(product.id);
  const pName = lang === 'en' ? product.en : product.name;
  const pCat = lang === 'en' ? product.categoryEn : product.category;
  const pWhat = lang === 'en' ? product.whatIsItEn : product.whatIsIt;
  const pMat = lang === 'en' ? product.materialEn : product.material;
  const pLead = lang === 'en' ? product.leadTimeEn : product.leadTime;
  const vName = activeVariant ? (lang === 'en' ? activeVariant.nameEn : activeVariant.name) : '';
  const skuCode = `${product.sku}-${(activeVariant?.id || 'default').slice(0, 3).toUpperCase()}`;
  const related = PRODUCTS.filter(
    (x) => x.id !== product.id && (x.designer === product.designer || x.category === product.category)
  ).slice(0, 3);
  const thumbColsClass = slides.length <= 3 ? 'grid-cols-3' : 'grid-cols-4';

  const handleAddToCart = () => {
    onAddToCart(product.id, activeVariant?.id, qty);
    triggerJellyPop(document.getElementById('cart-count'));
    triggerJellyPop(document.getElementById('open-cart-btn'));
    setAddedToast(true);
  };

  return (
    <section id="product-detail" className="view-stage py-8 sm:py-12 lg:py-16 pb-24 lg:pb-16 bg-light-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-gutter-lg">
        <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>{dict.detail_back}</span>
          </button>
          <span className="font-mono text-[12px] sm:text-mono-md text-light-secondary">
            {skuCode} · {product.designer}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-start">
          {/* Left: Interactive Swipe & Carousel Gallery */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div
              ref={viewportRef}
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                dragStateRef.current = { dragging: true, startX: e.clientX, deltaX: 0 };
                if (trackRef.current) trackRef.current.style.transition = 'none';
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragStateRef.current.dragging || !trackRef.current || !viewportRef.current) return;
                const deltaX = e.clientX - dragStateRef.current.startX;
                dragStateRef.current.deltaX = deltaX;
                const width = viewportRef.current.clientWidth || 1;
                const pct = (deltaX / width) * 100;
                trackRef.current.style.transform = `translateX(calc(-${slideIdx * 100}% + ${pct.toFixed(2)}%))`;
              }}
              onPointerUp={() => {
                if (!dragStateRef.current.dragging) return;
                const deltaX = dragStateRef.current.deltaX;
                dragStateRef.current.dragging = false;
                if (trackRef.current) {
                  trackRef.current.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
                }
                if (deltaX < -40) selectSlide(slideIdx + 1, false);
                else if (deltaX > 40) selectSlide(slideIdx - 1, false);
                else if (trackRef.current) {
                  trackRef.current.style.transform = `translateX(-${slideIdx * 100}%)`;
                }
              }}
              className="relative rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-sm aspect-square select-none touch-pan-y cursor-grab active:cursor-grabbing"
              style={
                activeVariant
                  ? { boxShadow: `0 18px 40px -20px ${activeVariant.color}55` }
                  : undefined
              }
            >
              <div
                ref={trackRef}
                className="flex h-full w-full"
                style={{
                  transform: `translateX(-${slideIdx * 100}%)`,
                  transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {slides.map((s) => (
                  <div key={s.variantId} className="relative w-full h-full shrink-0 overflow-hidden">
                    <img
                      src={s.img}
                      alt={`${pName} - ${s.label}`}
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className={`w-full h-full object-cover ${
                        s.zoomed ? 'scale-[1.06]' : 'scale-100'
                      } transition-transform duration-500`}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 80% 80%, ${s.color}26 0%, transparent 58%)`,
                        boxShadow: `inset 0 0 0 5px ${s.color}66`,
                      }}
                    />
                    <div className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 max-w-[48%] inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant/50 shadow-sm">
                      <span
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-light-on-surface/20 shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="font-label text-[11px] sm:text-label-sm text-light-on-surface truncate">
                        {s.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <canvas
                ref={tileCanvasRef}
                className="absolute inset-0 w-full h-full z-10 pointer-events-none hidden"
              />

              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-2.5 sm:px-3 py-1 rounded-full bg-brand-butter text-light-on-tertiary-container font-label text-label-sm shadow-sm pointer-events-none">
                Pre-Order
              </span>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={dict.add_to_wishlist}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant/40 inline-flex items-center justify-center shadow-sm cursor-pointer transition-transform hover:scale-110 active:scale-95"
              >
                <span
                  className={`material-symbols-outlined text-[22px] pointer-events-none ${
                    wished ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                  style={wished ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  favorite
                </span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectSlide(slideIdx - 1, true);
                }}
                aria-label="Previous image"
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 text-light-on-surface inline-flex items-center justify-center shadow-sm cursor-pointer hover:bg-light-surface-container transition-transform hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectSlide(slideIdx + 1, true);
                }}
                aria-label="Next image"
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 text-light-on-surface inline-flex items-center justify-center shadow-sm cursor-pointer hover:bg-light-surface-container transition-transform hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>

              <div className="absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 z-20 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-light-surface-container-lowest/92 border border-light-outline-variant/40 shadow-sm">
                <span className="font-mono text-[11px] sm:text-label-sm text-light-on-surface tabular-nums">
                  {slideIdx + 1} / {slides.length}
                </span>
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.variantId}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectSlide(idx, true);
                      }}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? 'w-4 sm:w-5 bg-light-primary'
                          : 'w-2 bg-light-outline-variant hover:bg-light-secondary'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className={`grid ${thumbColsClass} gap-2.5`}>
              {slides.map((s, idx) => (
                <button
                  key={s.variantId}
                  type="button"
                  onClick={() => selectSlide(idx, true)}
                  className="group flex flex-col gap-1 text-left cursor-pointer"
                >
                  <div
                    className={`relative aspect-square rounded-DEFAULT overflow-hidden border transition-all ${
                      idx === slideIdx
                        ? 'border-light-primary ring-2 ring-light-primary/25'
                        : 'border-light-outline-variant/50 opacity-75 group-hover:opacity-100'
                    }`}
                  >
                    <img
                      src={s.img}
                      alt={s.label}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${s.zoomed ? 'scale-[1.06]' : 'scale-100'}`}
                    />
                    <span
                      className="absolute bottom-1.5 right-1.5 w-3 h-3 rounded-full border border-white/80 shadow-sm"
                      style={{ backgroundColor: s.color }}
                    />
                  </div>
                  <span
                    className={`font-label text-label-sm text-center truncate w-full ${
                      idx === slideIdx ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 font-label text-label-sm text-light-primary">
                  {product.designer}
                </span>
                <span className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 font-label text-label-sm text-light-secondary">
                  {pCat}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                  {pName}
                </h2>
                <p className="font-headline text-headline-md text-light-primary tabular-nums">
                  RM {product.price.toFixed(2)}
                </p>
              </div>
            </div>

            {/* What It Is */}
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex flex-col gap-3">
              <p className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                {dict.detail_what_title}
              </p>
              <p className="font-body text-body-md text-light-on-surface leading-relaxed">{pWhat}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-light-outline-variant/30">
                <div>
                  <p className="font-label text-label-sm text-light-secondary">
                    {dict.detail_material_label}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface mt-0.5">{pMat}</p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-secondary">
                    {dict.detail_size_label}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface mt-0.5">{product.size}</p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-secondary">
                    {dict.detail_lead_label}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface mt-0.5">{pLead}</p>
                </div>
              </div>
            </div>

            {/* Multi-Color / Style Variant Selector */}
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-title text-title-md text-light-on-surface">
                  {dict.detail_variant_label}
                </p>
                <span className="font-label text-label-sm text-light-primary">{vName}</span>
              </div>
              <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label={dict.detail_variant_label}>
                {product.variants.map((item, idx) => {
                  const active = item.id === activeVariant?.id;
                  const itemLabel = lang === 'en' ? item.nameEn : item.name;
                  return (
                      <button
                        key={item.id}
                        type="button"
                        aria-checked={active}
                        onClick={() => selectSlide(idx, true)}
                        className={`min-h-[42px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer transition-all ${
                          active
                            ? 'bg-light-primary/10 border-light-primary text-light-primary ring-2 ring-light-primary/25'
                            : 'bg-light-surface-container-low border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-light-on-surface/20 shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{itemLabel}</span>
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 sm:p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-title text-title-md text-light-on-surface">
                    {dict.detail_qty_label}
                  </span>
                  <div className="inline-flex items-center gap-2 bg-light-surface-container-low border border-light-outline-variant/60 rounded-full px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50 font-title text-title-md cursor-pointer inline-flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="font-mono text-mono-md w-8 text-center tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50 font-title text-title-md cursor-pointer inline-flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-label text-label-sm text-light-secondary block">
                    {dict.detail_subtotal_label}
                  </span>
                  <span className="font-headline text-headline-sm text-light-primary tabular-nums">
                    RM {(product.price * qty).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="lumaa-hover-btn lumaa-primary-breath flex-1 min-h-[48px] sm:min-w-[200px] py-3.5 px-6 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                  <span>{dict.add_to_cart}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="lumaa-hover-btn lumaa-secondary-muted min-h-[48px] px-5 py-3.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span
                    className={`material-symbols-outlined text-[19px] pointer-events-none ${
                      wished ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                    style={wished ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    favorite
                  </span>
                  <span>{wished ? dict.detail_wish_saved : dict.add_to_wishlist}</span>
                </button>
              </div>

              {addedToast && (
                <p className="font-label text-label-sm text-light-primary text-center">
                  {dict.detail_added_toast}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-light-outline-variant/40">
          <h3 className="font-headline text-headline-sm text-light-on-surface mb-5 sm:mb-6">
            {dict.detail_related_title}
          </h3>
          <div
            className={
              isMobile
                ? 'grid grid-cols-2 gap-2.5 items-stretch'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch'
            }
          >
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                lang={lang}
                wished={wishlist.includes(p.id)}
                onOpenDetail={onOpenDetail}
                onAddToCart={(id) => onAddToCart(id)}
                onToggleWishlist={onToggleWishlist}
                compactMobile={isMobile}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Purchase Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant/50 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-8px_rgba(30,27,21,0.12)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-label text-[11px] text-light-secondary truncate">{vName}</p>
          <p className="font-headline text-title-lg text-light-primary tabular-nums leading-tight">
            RM {(product.price * qty).toFixed(2)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="min-h-[44px] px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1.5 shadow-sm cursor-pointer shrink-0 whitespace-nowrap active:scale-[0.98] transition-transform"
        >
          <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
          <span>{dict.add_to_cart}</span>
        </button>
      </div>
    </section>
  );
};
