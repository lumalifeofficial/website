import React, { useRef, useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { formatColorsBadge, UI_COPY } from '../data/i18n';
import { Lang, Product } from '../types';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  lang: Lang;
  isWished: boolean;
  onOpenDetail: (id: string) => void;
  onToggleWish: (id: string, sourceEl?: HTMLElement | null) => void;
  onAddToCart: (id: string, variantId: string, sourceEl?: HTMLElement | null) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isWished,
  onOpenDetail,
  onToggleWish,
  onAddToCart,
}) => {
  const copy = UI_COPY[lang];
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const pName = lang === 'en' ? product.en : product.name;
  const pSub =
    lang === 'en' ? `${product.designer} · ${product.categoryEn}` : `${product.designer} · ${product.en}`;
  const pDesc = lang === 'en' ? product.descEn : product.desc;

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)',
      }}
      className="tilt-card group rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/50 overflow-hidden shadow-sm flex flex-col justify-between"
    >
      <div className="flex flex-col flex-1">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-cream">
          <button
            type="button"
            onClick={() => onOpenDetail(product.id)}
            aria-label={pName}
            className="w-full h-full block cursor-pointer"
          >
            <SmartImage
              src={product.img}
              alt={pName}
              fallbackLabel={pName}
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWish(product.id, e.currentTarget);
            }}
            aria-label={isWished ? copy.detailWishSaved : copy.detailWishAdd}
            className="absolute top-2.5 right-2.5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-sm border border-light-outline-variant/40 shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 hover:scale-105"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWished ? 'fill-light-primary text-light-primary' : 'text-light-on-surface-variant'
              }`}
            />
          </button>

          <span className="hidden sm:inline-block absolute bottom-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm font-mono text-[11px] font-medium text-light-secondary border border-light-outline-variant/30">
            {product.sku}
          </span>
        </div>

        <div className="p-3 sm:p-4 flex flex-col gap-1.5 flex-1">
          <p className="font-label text-[11px] sm:text-label-sm text-light-secondary truncate">
            {pSub}
          </p>
          <button
            type="button"
            onClick={() => onOpenDetail(product.id)}
            className="font-title text-[14px] sm:text-title-md text-light-on-surface hover:text-light-primary text-left line-clamp-1 cursor-pointer transition-colors"
          >
            {pName}
          </button>
          <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant line-clamp-2 mt-0.5">
            {pDesc}
          </p>

          <div className="flex items-center gap-1.5 mt-auto pt-2">
            <div className="flex items-center -space-x-0.5">
              {product.variants.slice(0, 4).map((v) => (
                <span
                  key={v.id}
                  title={lang === 'en' ? v.nameEn : v.name}
                  className="w-3.5 h-3.5 rounded-full border border-white ring-1 ring-black/10"
                  style={{ backgroundColor: v.color }}
                />
              ))}
            </div>
            <span className="font-label text-[11px] text-light-secondary ml-1">
              {formatColorsBadge(lang, product.variants.length)}
            </span>
          </div>
        </div>
      </div>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4 pt-2 border-t border-light-outline-variant/25 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-headline text-[16px] sm:text-[18px] text-light-primary tabular-nums whitespace-nowrap">
            RM {product.price.toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            onAddToCart(product.id, product.variants[0].id, cardRef.current);
          }}
          className="lumaa-hover-btn inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-[12px] sm:text-label-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{copy.addToCart}</span>
        </button>
      </div>
    </article>
  );
};
