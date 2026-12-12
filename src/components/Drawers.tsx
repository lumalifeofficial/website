import React, { useEffect, useRef, useState } from 'react';
import { I18N } from '../data/i18n';
import { getProductVariant, LUMAA_LOGO_URL, PRODUCTS } from '../data/products';
import type { CartItem, Lang } from '../types';

function EmptyState({
  title,
  desc,
  ctaLabel,
  onBrowse,
}: {
  title: string;
  desc: string;
  ctaLabel: string;
  onBrowse: () => void;
}) {
  return (
    <div className="py-10 px-4 flex flex-col items-center text-center gap-3">
      <svg
        className="w-20 h-20 text-light-secondary opacity-80"
        viewBox="0 0 80 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="18" y="26" width="44" height="38" rx="10" fill="#FAF3E8" />
        <path d="M28 26v-4a12 12 0 0 1 24 0v4" strokeLinecap="round" />
        <circle cx="33" cy="43" r="2.2" fill="currentColor" />
        <circle cx="47" cy="43" r="2.2" fill="currentColor" />
        <path d="M36 49c2.5 2 5.5 2 8 0" strokeLinecap="round" />
      </svg>
      <p className="font-title text-title-md text-light-on-surface">{title}</p>
      <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">{desc}</p>
      <button
        type="button"
        onClick={onBrowse}
        className="mt-1 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
      >
        {ctaLabel}
      </button>
    </div>
  );
}

interface CartDrawerProps {
  open: boolean;
  lang: Lang;
  cart: CartItem[];
  selectedKeys: Set<string>;
  onClose: () => void;
  onToggleSelect: (key: string) => void;
  onToggleSelectAll: (selectAll: boolean) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onBrowseMerch: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  lang,
  cart,
  selectedKeys,
  onClose,
  onToggleSelect,
  onToggleSelectAll,
  onUpdateQty,
  onRemoveItem,
  onBrowseMerch,
}) => {
  const dict = I18N[lang];
  const [checkoutStage, setCheckoutStage] = useState<'idle' | 'submitting' | 'done'>('idle');
  const selectAllRef = useRef<HTMLInputElement>(null);

  const selectedItems = cart.filter((item) => selectedKeys.has(item.key));
  const selectedQty = selectedItems.reduce((sum, item) => sum + item.qty, 0);
  const allSelected = cart.length > 0 && selectedItems.length === cart.length;
  const indeterminate = selectedItems.length > 0 && selectedItems.length < cart.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = selectedItems.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const shippingHint =
    selectedItems.length === 0
      ? dict.cart_select_hint
      : subtotal >= 50
      ? dict.ship_unlocked
      : dict.ship_more((50 - subtotal).toFixed(2));

  const orderText = selectedItems
    .map((i) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      if (!p) return '';
      const pName = lang === 'en' ? p.en : p.name;
      const v = getProductVariant(p, i.variantId);
      const vName = v ? ` [${lang === 'en' ? v.nameEn : v.name}]` : '';
      return `${pName}${vName} x${i.qty} (RM${(p.price * i.qty).toFixed(2)})`;
    })
    .filter(Boolean)
    .join('\n');

  const waHref =
    selectedItems.length > 0
      ? `https://wa.me/60198688608?text=${encodeURIComponent(`${dict.wa_prefix}\n${orderText}`)}`
      : '#';

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (selectedItems.length === 0 || checkoutStage !== 'idle') {
      e.preventDefault();
      return;
    }
    setCheckoutStage('submitting');
    window.setTimeout(() => {
      setCheckoutStage('done');
      window.setTimeout(() => {
        setCheckoutStage('idle');
      }, 2200);
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch justify-end bg-light-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="w-full max-h-[92dvh] sm:max-h-full sm:h-full sm:max-w-md rounded-t-3xl sm:rounded-none bg-light-surface-container-lowest text-light-on-surface p-4 sm:p-gutter-lg pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl flex flex-col justify-between gap-3 sm:gap-gutter-md">
        <div className="sm:hidden w-10 h-1.5 bg-light-outline-variant/70 rounded-full mx-auto -mt-1 mb-0.5 shrink-0" aria-hidden="true" />
        <header className="flex items-center justify-between pb-3 sm:pb-gutter-md border-b border-light-outline-variant/40 shrink-0">
          <div>
            <h2 id="cart-drawer-title" className="font-title text-title-lg">
              {dict.cart_title}
            </h2>
            <p className="font-label text-label-sm text-light-secondary">{dict.cart_sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cart"
            className="w-10 h-10 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </header>

        {cart.length > 0 && (
          <div className="flex items-center justify-between px-3 py-2 rounded-DEFAULT bg-light-surface-container-low/70 border border-light-outline-variant/40 shrink-0">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none min-h-[32px]">
              <input
                ref={selectAllRef}
                type="checkbox"
                checked={allSelected}
                onChange={(e) => onToggleSelectAll(e.target.checked)}
                className="w-4 h-4 rounded accent-light-primary cursor-pointer"
              />
              <span className="font-label text-label-sm text-light-on-surface">{dict.select_all}</span>
            </label>
            <span className="font-label text-label-sm text-light-secondary">
              {dict.selected_count(selectedItems.length)}
            </span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-1 space-y-2.5 sm:space-y-3 min-h-0">
          {cart.length === 0 ? (
            <EmptyState
              title={dict.empty_cart_title}
              desc={dict.empty_cart_desc}
              ctaLabel={dict.empty_browse}
              onBrowse={() => {
                onClose();
                onBrowseMerch();
              }}
            />
          ) : (
            cart.map((item) => {
              const p = PRODUCTS.find((x) => x.id === item.id);
              if (!p) return null;
              const pName = lang === 'en' ? p.en : p.name;
              const v = getProductVariant(p, item.variantId);
              const vName = v ? (lang === 'en' ? v.nameEn : v.name) : '';
              const checked = selectedKeys.has(item.key);
              return (
                <div
                  key={item.key}
                  className={`flex flex-col min-[420px]:flex-row min-[420px]:items-center gap-2.5 p-3 rounded-DEFAULT border transition-colors ${
                    checked
                      ? 'bg-light-surface-container-low border-light-primary/35'
                      : 'bg-light-surface-container-low/50 border-light-outline-variant/40 opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleSelect(item.key)}
                      aria-label={pName}
                      className="w-4 h-4 rounded accent-light-primary cursor-pointer shrink-0"
                    />
                    <img
                      src={p.img}
                      alt={pName}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-sm object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">{pName}</p>
                      {v && (
                        <p className="font-label text-label-sm text-light-on-surface-variant flex items-center gap-1.5 truncate">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-light-on-surface/15 shrink-0"
                            style={{ backgroundColor: v.color }}
                          />
                          <span className="truncate">{vName}</span>
                        </p>
                      )}
                      <p className="font-body text-body-md text-light-primary tabular-nums">
                        RM {(p.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 cursor-pointer inline-flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="font-mono text-mono-md w-5 text-center tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 cursor-pointer inline-flex items-center justify-center"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label="Remove item"
                      className="ml-0.5 w-8 h-8 rounded-full text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container inline-flex items-center justify-center cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[17px] pointer-events-none">
                        delete_outline
                      </span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <footer className="pt-3 sm:pt-gutter-md border-t border-light-outline-variant/40 flex flex-col gap-gutter-sm shrink-0">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {dict.cart_subtotal_label}
              </span>
              <span className="font-title text-title-lg text-light-primary tabular-nums">
                RM {subtotal.toFixed(2)}
              </span>
            </div>
            <p className="font-label text-label-sm text-light-secondary">{shippingHint}</p>
            <div className="flex justify-center">
              <a
                href={waHref}
                target={selectedItems.length > 0 ? '_blank' : undefined}
                rel={selectedItems.length > 0 ? 'noopener noreferrer' : undefined}
                aria-disabled={selectedItems.length === 0}
                onClick={handleCheckoutClick}
                style={
                  checkoutStage === 'done'
                    ? { backgroundColor: '#16A34A' }
                    : undefined
                }
                className={`lumaa-hover-btn h-12 rounded-full text-light-on-primary font-label text-label-lg text-center inline-flex items-center justify-center gap-2 transition-all duration-[240ms] ease-out overflow-hidden cursor-pointer ${
                  checkoutStage === 'submitting' ? 'w-12 px-0' : 'w-full px-4'
                } ${checkoutStage !== 'done' ? 'lumaa-ribbon-gradient' : ''} ${
                  selectedItems.length === 0 ? 'opacity-45 pointer-events-none' : ''
                }`}
              >
                {checkoutStage === 'idle' && (
                  <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    <span>{dict.cart_checkout_count(selectedQty)}</span>
                  </span>
                )}
                {checkoutStage === 'submitting' && (
                  <span
                    className="w-5 h-5 rounded-full border-2 border-white/35 border-t-white animate-spin"
                    aria-hidden="true"
                  />
                )}
                {checkoutStage === 'done' && (
                  <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                    <span>{dict.cart_submitted}</span>
                  </span>
                )}
              </a>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};

interface WishlistDrawerProps {
  open: boolean;
  lang: Lang;
  wishlist: string[];
  selectedIds: Set<string>;
  onClose: () => void;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: (selectAll: boolean) => void;
  onMoveToCart: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onRemoveSelected: () => void;
  onAddSelectedToCart: () => void;
  onBrowseMerch: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  lang,
  wishlist,
  selectedIds,
  onClose,
  onToggleSelect,
  onToggleSelectAll,
  onMoveToCart,
  onRemoveItem,
  onRemoveSelected,
  onAddSelectedToCart,
  onBrowseMerch,
}) => {
  const dict = I18N[lang];
  const selectAllRef = useRef<HTMLInputElement>(null);

  const selectedCount = wishlist.filter((id) => selectedIds.has(id)).length;
  const allSelected = wishlist.length > 0 && selectedCount === wishlist.length;
  const indeterminate = selectedCount > 0 && selectedCount < wishlist.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch justify-end bg-light-on-surface/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div className="w-full max-h-[92dvh] sm:max-h-full sm:h-full sm:max-w-md rounded-t-3xl sm:rounded-none bg-light-surface-container-lowest text-light-on-surface p-4 sm:p-gutter-lg pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl flex flex-col justify-between gap-3 sm:gap-gutter-md">
        <div className="sm:hidden w-10 h-1.5 bg-light-outline-variant/70 rounded-full mx-auto -mt-1 mb-0.5 shrink-0" aria-hidden="true" />
        <header className="flex items-center justify-between pb-3 sm:pb-gutter-md border-b border-light-outline-variant/40 shrink-0">
          <div>
            <h2 id="wishlist-drawer-title" className="font-title text-title-lg">
              {dict.wish_title}
            </h2>
            <p className="font-label text-label-sm text-light-secondary">{dict.wish_sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Wishlist"
            className="w-10 h-10 rounded-full bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer hover:bg-light-surface-container shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </header>

        {wishlist.length > 0 && (
          <div className="flex items-center justify-between px-3 py-2 rounded-DEFAULT bg-light-surface-container-low/70 border border-light-outline-variant/40 shrink-0">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none min-h-[32px]">
              <input
                ref={selectAllRef}
                type="checkbox"
                checked={allSelected}
                onChange={(e) => onToggleSelectAll(e.target.checked)}
                className="w-4 h-4 rounded accent-light-primary cursor-pointer"
              />
              <span className="font-label text-label-sm text-light-on-surface">{dict.select_all}</span>
            </label>
            <span className="font-label text-label-sm text-light-secondary">
              {dict.selected_count(selectedCount)}
            </span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-1 space-y-2.5 sm:space-y-3 min-h-0">
          {wishlist.length === 0 ? (
            <EmptyState
              title={dict.empty_wish_title}
              desc={dict.empty_wish_desc}
              ctaLabel={dict.empty_browse}
              onBrowse={() => {
                onClose();
                onBrowseMerch();
              }}
            />
          ) : (
            wishlist.map((id) => {
              const p = PRODUCTS.find((x) => x.id === id);
              if (!p) return null;
              const pName = lang === 'en' ? p.en : p.name;
              const checked = selectedIds.has(id);
              return (
                <div
                  key={id}
                  className={`flex items-center gap-2.5 p-3 rounded-DEFAULT border transition-colors ${
                    checked
                      ? 'bg-light-surface-container-low border-light-primary/35'
                      : 'bg-light-surface-container-low/50 border-light-outline-variant/40 opacity-80'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleSelect(id)}
                    aria-label={pName}
                    className="w-4 h-4 rounded accent-light-primary cursor-pointer shrink-0"
                  />
                  <img
                    src={p.img}
                    alt={pName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-sm object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">{pName}</p>
                    <p className="font-body text-body-md text-light-primary tabular-nums">
                      RM {p.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(id)}
                      className="min-h-[36px] px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer whitespace-nowrap"
                    >
                      {dict.move_to_cart}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(id)}
                      aria-label="Remove from wishlist"
                      className="w-8 h-8 rounded-full text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container inline-flex items-center justify-center cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[17px] pointer-events-none">
                        delete_outline
                      </span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {wishlist.length > 0 && (
          <footer className="pt-3 sm:pt-gutter-md border-t border-light-outline-variant/40 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              disabled={selectedCount === 0}
              onClick={onRemoveSelected}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-opacity disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]">delete_outline</span>
              <span>{dict.wish_remove_selected(selectedCount)}</span>
            </button>
            <button
              type="button"
              disabled={selectedCount === 0}
              onClick={onAddSelectedToCart}
              className="lumaa-hover-btn min-h-[44px] flex-1 min-w-[140px] py-2.5 px-4 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[17px]">add_shopping_cart</span>
              <span>{dict.wish_add_selected(selectedCount)}</span>
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};

interface TermsModalProps {
  lang: Lang;
  onAccept: () => void;
  onViewFull: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ lang, onAccept, onViewFull }) => {
  const dict = I18N[lang];
  const cardRef = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    let scale = 0.8;
    let velocity = 0;
    const target = 1;
    const stiffness = 260;
    const damping = 20;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;
      const force = -stiffness * (scale - target) - damping * velocity;
      velocity += force * dt;
      scale += velocity * dt;
      const progress = Math.min(1, Math.max(0, (scale - 0.8) / 0.2));
      card.style.opacity = progress.toFixed(3);
      card.style.transform = `scale(${scale.toFixed(4)})`;

      if (Math.abs(target - scale) > 0.0005 || Math.abs(velocity) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleClose = (cb: () => void) => {
    setClosing(true);
    window.setTimeout(cb, 220);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-colors duration-200"
      style={{ backgroundColor: closing ? 'rgba(30, 27, 21, 0)' : 'rgba(30, 27, 21, 0.45)' }}
    >
      <div
        ref={cardRef}
        className={`w-full max-w-lg max-h-[85dvh] overflow-y-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-5 sm:p-6 shadow-2xl ${
          closing ? 'opacity-0 scale-90 transition-all duration-200' : ''
        }`}
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center gap-3 mb-3">
          <img
            src={LUMAA_LOGO_URL}
            alt="LUMAA LIFE"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant/40 shrink-0"
          />
          <div>
            <p className="font-label text-label-sm text-light-primary">USER AGREEMENT</p>
            <h2 id="terms-modal-title" className="font-title text-title-lg text-light-on-surface">
              {dict.terms_title}
            </h2>
          </div>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed mb-5">
          {dict.terms_body}
        </p>
        <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => handleClose(onViewFull)}
            className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm cursor-pointer"
          >
            {dict.terms_view}
          </button>
          <button
            type="button"
            onClick={() => handleClose(onAccept)}
            className="min-h-[44px] px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm shadow-sm cursor-pointer"
          >
            {dict.terms_accept}
          </button>
        </div>
      </div>
    </div>
  );
};
