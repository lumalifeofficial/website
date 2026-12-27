import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { formatSelectedCount, formatShipMore, UI_COPY } from '../data/i18n';
import {
  FREE_SHIPPING_THRESHOLD,
  getProductVariant,
  PRODUCTS,
  WHATSAPP_NUMBER,
} from '../data/products';
import { CartItem, Lang } from '../types';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  cart: CartItem[];
  selectedKeys: string[];
  onToggleSelect: (key: string) => void;
  onToggleSelectAll: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onBrowseMerch: () => void;
  onOpenProduct: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  cart,
  selectedKeys,
  onToggleSelect,
  onToggleSelectAll,
  onUpdateQty,
  onRemoveItem,
  onBrowseMerch,
  onOpenProduct,
}) => {
  const copy = UI_COPY[lang];
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const selectedSet = new Set(selectedKeys);
  const selectedItems = cart.filter((item) => selectedSet.has(item.key));
  const selectedQty = selectedItems.reduce((sum, item) => sum + item.qty, 0);
  const allSelected = cart.length > 0 && selectedItems.length === cart.length;

  const subtotal = selectedItems.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const buildOrderText = () => {
    const lines = selectedItems.map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return '';
      const variant = getProductVariant(product, item.variantId);
      const pName = lang === 'en' ? product.en : product.name;
      const vName = variant ? ` [${lang === 'en' ? variant.nameEn : variant.name}]` : '';
      return `- ${pName}${vName} x${item.qty} (RM ${(product.price * item.qty).toFixed(2)})`;
    });
    return `${copy.waPrefix}\n${lines.filter(Boolean).join('\n')}\nTotal: RM ${subtotal.toFixed(2)}`;
  };

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    selectedItems.length > 0 ? buildOrderText() : copy.waPrefix
  )}`;

  const handleCopy = async () => {
    if (selectedItems.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored inside restricted sandbox
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-[#1E1B15]/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative h-full w-full max-w-md bg-light-surface-container-lowest text-light-on-surface p-6 shadow-2xl flex flex-col justify-between gap-4">
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant/40">
          <div>
            <h2 className="font-title text-title-lg">{copy.cartTitle}</h2>
            <p className="font-label text-label-sm text-light-secondary">{copy.cartSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {cart.length > 0 && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-light-surface-container-low/70 border border-light-outline-variant/40">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={onToggleSelectAll}
                className="w-4 h-4 rounded accent-light-primary cursor-pointer"
              />
              <span className="font-label text-label-sm text-light-on-surface">
                {copy.selectAll}
              </span>
            </label>
            <span className="font-label text-label-sm text-light-secondary tabular-nums">
              {formatSelectedCount(lang, selectedQty)}
            </span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-1 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12 px-4 gap-3">
              <div className="w-16 h-16 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-primary/60">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-title text-title-md text-light-on-surface">
                {copy.emptyCartTitle}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                {copy.emptyCartDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMerch();
                }}
                className="mt-2 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
              >
                {copy.emptyBrowse}
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = PRODUCTS.find((p) => p.id === item.id);
              if (!product) return null;
              const variant = getProductVariant(product, item.variantId);
              const checked = selectedSet.has(item.key);
              return (
                <div
                  key={item.key}
                  className={`flex items-start gap-3 p-3 rounded-xl border transition-colors ${
                    checked
                      ? 'bg-light-surface-container-low border-light-primary/35'
                      : 'bg-light-surface-container-lowest border-light-outline-variant/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleSelect(item.key)}
                    className="mt-5 w-4 h-4 rounded accent-light-primary cursor-pointer shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProduct(product.id);
                    }}
                    className="w-16 h-16 rounded-lg overflow-hidden shrink-0 cursor-pointer border border-light-outline-variant/30"
                  >
                    <SmartImage
                      src={product.img}
                      alt={lang === 'en' ? product.en : product.name}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProduct(product.id);
                      }}
                      className="font-title text-label-lg text-light-on-surface hover:text-light-primary text-left line-clamp-1 cursor-pointer"
                    >
                      {lang === 'en' ? product.en : product.name}
                    </button>
                    {variant && (
                      <div className="flex items-center gap-1.5 mt-0.5 text-[12px] text-light-secondary">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.color }}
                        />
                        <span className="truncate">
                          {lang === 'en' ? variant.nameEn : variant.name}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        RM {(product.price * item.qty).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-[13px] tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label="Remove item"
                          className="w-7 h-7 rounded-full text-light-on-surface-variant hover:text-light-primary hover:bg-light-primary-container/20 inline-flex items-center justify-center cursor-pointer ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <footer className="pt-4 border-t border-light-outline-variant/40 flex flex-col gap-3">
          {/* Free shipping progress bar */}
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full lumaa-ribbon-gradient transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="font-label text-label-sm text-light-secondary">
              {selectedItems.length === 0
                ? copy.cartSelectHint
                : remaining === 0
                  ? copy.shipUnlocked
                  : formatShipMore(lang, remaining.toFixed(2))}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">
              {copy.cartSubtotalLabel}
            </span>
            <span className="font-title text-title-lg text-light-primary tabular-nums">
              RM {subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={selectedItems.length === 0}
              onClick={(e) => {
                if (selectedItems.length === 0) e.preventDefault();
              }}
              className={`lumaa-hover-btn w-full h-11 px-4 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 ${
                selectedItems.length === 0 ? 'opacity-45 pointer-events-none' : ''
              }`}
            >
              <Send className="w-4 h-4" />
              <span>
                {lang === 'zh'
                  ? selectedQty > 0
                    ? `发送所选至 WhatsApp 下单 (${selectedQty})`
                    : '请先选择要结账的商品'
                  : selectedQty > 0
                    ? `Checkout Selected via WhatsApp (${selectedQty})`
                    : 'Select items to checkout'}
              </span>
            </a>

            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={handleCopy}
                className="w-full h-10 px-4 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm inline-flex items-center justify-center gap-1.5 hover:bg-light-surface-container cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>{copy.cartSubmitted}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-light-secondary" />
                    <span>{copy.copyOrder}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </footer>
      </aside>
    </div>
  );
};

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  wishlist: string[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onRemoveSelected: () => void;
  onAddSelectedToCart: () => void;
  onRemoveOne: (id: string) => void;
  onMoveOneToCart: (id: string) => void;
  onBrowseMerch: () => void;
  onOpenProduct: (id: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  wishlist,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onRemoveSelected,
  onAddSelectedToCart,
  onRemoveOne,
  onMoveOneToCart,
  onBrowseMerch,
  onOpenProduct,
}) => {
  const copy = UI_COPY[lang];

  if (!isOpen) return null;

  const selectedSet = new Set(selectedIds);
  const activeSelectedCount = wishlist.filter((id) => selectedSet.has(id)).length;
  const allSelected = wishlist.length > 0 && activeSelectedCount === wishlist.length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-[#1E1B15]/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative h-full w-full max-w-md bg-light-surface-container-lowest text-light-on-surface p-6 shadow-2xl flex flex-col justify-between gap-4">
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant/40">
          <div>
            <h2 className="font-title text-title-lg">{copy.wishTitle}</h2>
            <p className="font-label text-label-sm text-light-secondary">{copy.wishSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {wishlist.length > 0 && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-light-surface-container-low/70 border border-light-outline-variant/40">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={onToggleSelectAll}
                className="w-4 h-4 rounded accent-light-primary cursor-pointer"
              />
              <span className="font-label text-label-sm text-light-on-surface">
                {copy.selectAll}
              </span>
            </label>
            <span className="font-label text-label-sm text-light-secondary tabular-nums">
              {formatSelectedCount(lang, activeSelectedCount)}
            </span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-1 space-y-3">
          {wishlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12 px-4 gap-3">
              <h3 className="font-title text-title-md text-light-on-surface">
                {copy.emptyWishTitle}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                {copy.emptyWishDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMerch();
                }}
                className="mt-2 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
              >
                {copy.emptyBrowse}
              </button>
            </div>
          ) : (
            wishlist.map((id) => {
              const product = PRODUCTS.find((p) => p.id === id);
              if (!product) return null;
              const checked = selectedSet.has(id);
              return (
                <div
                  key={id}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                    checked
                      ? 'bg-light-surface-container-low border-light-primary/35'
                      : 'bg-light-surface-container-lowest border-light-outline-variant/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleSelect(id)}
                    className="w-4 h-4 rounded accent-light-primary cursor-pointer shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProduct(product.id);
                    }}
                    className="w-16 h-16 rounded-lg overflow-hidden shrink-0 cursor-pointer border border-light-outline-variant/30"
                  >
                    <SmartImage
                      src={product.img}
                      alt={lang === 'en' ? product.en : product.name}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProduct(product.id);
                      }}
                      className="font-title text-label-lg text-light-on-surface hover:text-light-primary text-left line-clamp-1 cursor-pointer"
                    >
                      {lang === 'en' ? product.en : product.name}
                    </button>
                    <p className="font-mono text-[12px] text-light-secondary mt-0.5">
                      {product.designer}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        RM {product.price.toFixed(2)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onMoveOneToCart(id)}
                          aria-label={copy.addToCart}
                          className="w-7 h-7 rounded-full lumaa-ribbon-gradient text-light-on-primary inline-flex items-center justify-center cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveOne(id)}
                          aria-label="Remove"
                          className="w-7 h-7 rounded-full text-light-on-surface-variant hover:text-light-primary hover:bg-light-primary-container/20 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {wishlist.length > 0 && (
          <footer className="pt-4 border-t border-light-outline-variant/40 flex items-center gap-2.5">
            <button
              type="button"
              disabled={activeSelectedCount === 0}
              onClick={onRemoveSelected}
              className="px-4 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <Trash2 className="w-4 h-4" />
              <span>
                {lang === 'zh'
                  ? activeSelectedCount > 0
                    ? `移除 (${activeSelectedCount})`
                    : '移除所选'
                  : activeSelectedCount > 0
                    ? `Remove (${activeSelectedCount})`
                    : 'Remove'}
              </span>
            </button>
            <button
              type="button"
              disabled={activeSelectedCount === 0}
              onClick={onAddSelectedToCart}
              className="lumaa-hover-btn flex-1 py-2.5 px-4 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>
                {lang === 'zh'
                  ? activeSelectedCount > 0
                    ? `加入购物车 (${activeSelectedCount})`
                    : '加入购物车'
                  : activeSelectedCount > 0
                    ? `Add to Cart (${activeSelectedCount})`
                    : 'Add to Cart'}
              </span>
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
};
