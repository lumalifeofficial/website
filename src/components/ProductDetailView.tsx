import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  Ruler,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { Lang, Product } from '../types';
import { ProductCard } from './ProductCard';
import { SmartImage } from './SmartImage';

interface ProductDetailViewProps {
  product: Product;
  lang: Lang;
  isWished: boolean;
  wishlist: string[];
  onBack: () => void;
  onOpenDetail: (id: string) => void;
  onToggleWish: (id: string, sourceEl?: HTMLElement | null) => void;
  onAddToCart: (id: string, variantId: string, sourceEl?: HTMLElement | null, qty?: number) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  lang,
  isWished,
  wishlist,
  onBack,
  onOpenDetail,
  onToggleWish,
  onAddToCart,
}) => {
  const copy = UI_COPY[lang];
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedVariantId(product.variants[0].id);
    setQty(1);
    setAddedFeedback(false);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => (a.designer === product.designer ? -1 : b.designer === product.designer ? 1 : 0))
    .slice(0, 3);

  const pName = lang === 'en' ? product.en : product.name;
  const pDesc = lang === 'en' ? product.descEn : product.desc;
  const pWhat = lang === 'en' ? product.whatIsItEn : product.whatIsIt;
  const pMat = lang === 'en' ? product.materialEn : product.material;
  const pLead = lang === 'en' ? product.leadTimeEn : product.leadTime;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    onAddToCart(product.id, activeVariant.id, e.currentTarget, qty);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section className="view-enter py-10 lg:py-16 bg-light-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.detailBack}</span>
        </button>

        {/* Contiguous PDP Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-6 lg:sticky lg:top-[88px]">
            <div className="rounded-[28px] overflow-hidden border border-light-outline-variant/50 bg-brand-cream shadow-md aspect-square">
              <SmartImage
                src={product.img}
                alt={pName}
                fallbackLabel={pName}
                loading="eager"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="space-y-2 pb-5 border-b border-light-outline-variant/40">
              <p className="font-mono text-mono-md text-light-secondary">
                {product.designer} · {product.sku} · {lang === 'en' ? product.categoryEn : product.category}
              </p>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {pName}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">{pDesc}</p>
              <p className="font-headline text-[30px] text-light-primary tabular-nums pt-2">
                RM {product.price.toFixed(2)}
              </p>
            </div>

            {/* Variant Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface">
                  {copy.detailVariantLabel}
                </span>
                <span className="font-label text-label-sm text-light-secondary">
                  {lang === 'en' ? activeVariant.nameEn : activeVariant.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => {
                  const selected = v.id === activeVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border font-label text-label-sm cursor-pointer transition-all ${
                        selected
                          ? 'bg-light-surface-container-low border-light-primary text-light-primary shadow-sm'
                          : 'bg-white border-light-outline-variant/60 text-light-on-surface hover:border-light-primary/50'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: v.color }}
                      />
                      <span>{lang === 'en' ? v.nameEn : v.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Subtotal */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-light-outline-variant/40">
              <div className="flex items-center gap-3">
                <span className="font-label text-label-sm text-light-on-surface">
                  {copy.detailQtyLabel}
                </span>
                <div className="inline-flex items-center gap-2 bg-white border border-light-outline-variant/60 rounded-full p-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-full hover:bg-light-surface-container inline-flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-7 text-center font-mono text-mono-md tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-full hover:bg-light-surface-container inline-flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <span className="block font-label text-[12px] text-light-secondary">
                  {copy.detailSubtotalLabel}
                </span>
                <span className="font-headline text-title-lg text-light-primary tabular-nums">
                  RM {(product.price * qty).toFixed(2)}
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="lumaa-hover-btn flex-1 h-12 px-6 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {addedFeedback ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{copy.detailAddedToast}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>{copy.addToCart}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={(e) => onToggleWish(product.id, e.currentTarget)}
                aria-label={isWished ? copy.detailWishSaved : copy.detailWishAdd}
                className={`h-12 px-5 rounded-full border font-label text-label-sm inline-flex items-center gap-2 cursor-pointer transition-colors shrink-0 ${
                  isWished
                    ? 'bg-light-primary-container/15 border-light-primary text-light-primary'
                    : 'bg-white border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWished ? 'fill-light-primary' : ''}`} />
                <span className="hidden sm:inline">
                  {isWished ? copy.detailWishSaved : copy.detailWishAdd}
                </span>
              </button>
            </div>

            {/* Product Details & Specs */}
            <div className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant/40 p-5 space-y-4 mt-2">
              <div>
                <h2 className="font-title text-title-md text-light-on-surface mb-1.5 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-light-primary" />
                  <span>{copy.detailWhatTitle}</span>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {pWhat}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-light-outline-variant/30">
                <div className="space-y-1">
                  <p className="font-label text-[12px] text-light-secondary flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-light-primary" />
                    <span>{copy.detailMaterialLabel}</span>
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface">{pMat}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-label text-[12px] text-light-secondary flex items-center gap-1.5">
                    <Ruler className="w-3.5 h-3.5 text-light-primary" />
                    <span>{copy.detailSizeLabel}</span>
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface">{product.size}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-label text-[12px] text-light-secondary flex items-center gap-1.5">
                    <PackageCheck className="w-3.5 h-3.5 text-light-primary" />
                    <span>{copy.detailLeadLabel}</span>
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface">{pLead}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 pt-10 border-t border-light-outline-variant/40">
          <h2 className="font-headline text-headline-md text-light-on-surface mb-6">
            {copy.detailRelatedTitle}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                lang={lang}
                isWished={wishlist.includes(p.id)}
                onOpenDetail={onOpenDetail}
                onToggleWish={onToggleWish}
                onAddToCart={(id, vId, el) => onAddToCart(id, vId, el, 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
