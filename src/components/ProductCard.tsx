import React, { useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import type { Lang, Product } from '../types';
import { flyProductToTarget } from '../utils/animations';

interface ProductCardProps {
  product: Product;
  lang: Lang;
  wished: boolean;
  onOpenDetail: (id: string) => void;
  onAddToCart: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  enterClass?: string;
  animationDelayMs?: number;
  useCategorySub?: boolean;
  compactMobile?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  wished,
  onOpenDetail,
  onAddToCart,
  onToggleWishlist,
  enterClass = '',
  animationDelayMs = 0,
  useCategorySub = false,
  compactMobile = false,
}) => {
  const dict = I18N[lang];
  const cardRef = useRef<HTMLElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const pName = lang === 'en' ? product.en : product.name;
  const pSub =
    lang === 'en'
      ? `${product.designer} · ${product.categoryEn}`
      : `${product.designer} · ${useCategorySub ? product.category : product.en}`;
  const pDesc = lang === 'en' ? product.descEn : product.desc;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (compactMobile || window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const px = relX / rect.width - 0.5;
    const py = relY / rect.height - 0.5;
    const rotY = px * 16;
    const rotX = -py * 16;
    el.style.setProperty('--glow-x', `${relX.toFixed(1)}px`);
    el.style.setProperty('--glow-y', `${relY.toFixed(1)}px`);
    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (compactMobile) return;
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  const handleAddClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const target = e.currentTarget;
    flyProductToTarget(target, 'open-cart-btn', 'cart-count', () => {
      onAddToCart(product.id);
    });
  };

  const handleWishClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const target = e.currentTarget;
    if (!wished) {
      flyProductToTarget(target, 'open-wishlist-btn', 'wishlist-count', () => {
        onToggleWishlist(product.id);
      });
    } else {
      onToggleWishlist(product.id);
    }
  };

  if (compactMobile) {
    return (
      <article
        ref={cardRef}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('button, a, input')) return;
          onOpenDetail(product.id);
        }}
        style={animationDelayMs > 0 ? { animationDelay: `${animationDelayMs}ms` } : undefined}
        className={`${enterClass} tilt-card cursor-pointer rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-2.5 shadow-sm flex flex-col justify-between gap-2 min-w-0 overflow-hidden`}
      >
        <div className="min-w-0">
          <div className="blur-up-wrap relative rounded-md overflow-hidden mb-2 aspect-square bg-brand-cream">
            {!imgError ? (
              <img
                src={product.img}
                alt={pName}
                referrerPolicy="no-referrer"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`blur-up-img w-full h-full object-cover ${imgLoaded ? 'is-loaded' : ''}`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-gradient-to-br from-brand-cream via-light-surface-variant to-brand-butter/60">
                <span className="material-symbols-outlined text-[32px] text-light-primary/70 mb-1">
                  redeem
                </span>
                <span className="font-title text-label-sm text-light-on-surface line-clamp-2">{pName}</span>
              </div>
            )}

            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-light-surface-container-lowest/90 backdrop-blur-sm border border-light-outline-variant/40 text-light-on-surface font-mono text-[10px] tracking-wide">
              PRE-ORDER
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-1.5 mb-0.5">
            <h3 className="font-title text-title-md text-light-on-surface truncate min-w-0">{pName}</h3>
            <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
              RM {product.price.toFixed(0)}
            </span>
          </div>

          <p className="font-label text-label-sm text-light-secondary truncate mb-1">
            {product.designer}
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
            {pDesc}
          </p>

          {product.variants.length > 0 && (
            <div className="flex items-center gap-1 mt-1.5">
              {product.variants.slice(0, 4).map((v) => (
                <span
                  key={v.id}
                  className="w-2.5 h-2.5 rounded-full border border-light-on-surface/15 inline-block shrink-0"
                  style={{ backgroundColor: v.color }}
                  title={lang === 'en' ? v.nameEn : v.name}
                />
              ))}
              {product.variants.length > 1 && (
                <span className="font-mono text-[10px] text-light-secondary ml-0.5">
                  {product.variants.length}
                </span>
              )}
            </div>
          )}
        </div>

        <footer className="pt-1.5 border-t border-light-outline-variant/25 flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={handleAddClick}
            className="add-cart-btn lumaa-hover-btn flex-1 min-w-0 h-8 px-2.5 rounded-md lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[15px] pointer-events-none shrink-0" aria-hidden="true">
              add_shopping_cart
            </span>
            <span className="truncate">{lang === 'en' ? 'Add' : '加入清单'}</span>
          </button>

          <button
            type="button"
            onClick={handleWishClick}
            aria-label={dict.add_to_wishlist}
            className="wish-toggle-btn lumaa-hover-btn w-8 h-8 shrink-0 rounded-md bg-light-surface-container-low border border-light-outline-variant/70 inline-flex items-center justify-center cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-[16px] pointer-events-none ${
                wished ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
              style={wished ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              favorite
            </span>
          </button>
        </footer>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button, a, input')) return;
        onOpenDetail(product.id);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={animationDelayMs > 0 ? { animationDelay: `${animationDelayMs}ms` } : undefined}
      className={`${enterClass} tilt-card cursor-pointer rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-3.5 sm:p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-md`}
    >
      <div>
        <div className="blur-up-wrap relative rounded-DEFAULT overflow-hidden mb-3 aspect-square">
          {!imgError ? (
            <img
              src={product.img}
              alt={pName}
              referrerPolicy="no-referrer"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`blur-up-img w-full h-full object-cover ${imgLoaded ? 'is-loaded' : ''}`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-brand-cream via-light-surface-variant to-brand-butter/60">
              <span className="material-symbols-outlined text-[40px] text-light-primary/70 mb-2">
                redeem
              </span>
              <span className="font-title text-title-md text-light-on-surface">{pName}</span>
            </div>
          )}

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-butter text-light-on-tertiary-container font-label text-label-sm shadow-sm">
            Pre-Order
          </span>

          <button
            type="button"
            onClick={handleWishClick}
            aria-label={dict.add_to_wishlist}
            style={{ transform: 'translateZ(24px)' }}
            className="wish-toggle-btn absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant/40 inline-flex items-center justify-center shadow-sm cursor-pointer transition-transform hover:scale-110 active:scale-95"
          >
            <span
              className={`material-symbols-outlined text-[20px] pointer-events-none ${
                wished ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
              style={wished ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              favorite
            </span>
          </button>
        </div>

        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-title text-title-lg text-light-on-surface">{pName}</h3>
          <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
            RM {product.price.toFixed(2)}
          </span>
        </div>

        <p className="font-label text-label-sm text-light-secondary mb-2">{pSub}</p>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{pDesc}</p>

        {product.variants.length > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-1">
              {product.variants.slice(0, 4).map((v) => (
                <span
                  key={v.id}
                  className="w-3 h-3 rounded-full border border-light-on-surface/15 inline-block"
                  style={{ backgroundColor: v.color }}
                  title={lang === 'en' ? v.nameEn : v.name}
                />
              ))}
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {dict.detail_colors_badge(product.variants.length)}
            </span>
          </div>
        )}
      </div>

      <footer className="pt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAddClick}
          className="add-cart-btn lumaa-hover-btn flex-1 min-h-[44px] py-2.5 px-3 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[17px] pointer-events-none" aria-hidden="true">
            add_shopping_cart
          </span>
          <span>{dict.add_to_cart}</span>
        </button>

        <button
          type="button"
          onClick={handleWishClick}
          aria-label={dict.add_to_wishlist}
          className="lumaa-hover-btn min-h-[44px] min-w-[44px] px-3 sm:px-3.5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-sm inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span
            className={`material-symbols-outlined text-[17px] pointer-events-none ${
              wished ? 'text-light-primary' : 'text-light-on-surface-variant'
            }`}
            style={wished ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            favorite
          </span>
          <span className="hidden min-[400px]:inline">{dict.add_to_wishlist}</span>
        </button>
      </footer>
    </article>
  );
};
