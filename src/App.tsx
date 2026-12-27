import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CartDrawer, WishlistDrawer } from './components/Drawers';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  AboutView,
  CollaboratorsView,
  FaqView,
  PoliciesView,
  SocialsView,
} from './components/InfoViews';
import { CatalogView, MerchView } from './components/MerchViews';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { ProductDetailView } from './components/ProductDetailView';
import { UI_COPY } from './data/i18n';
import { getCartKey, getProductVariant, PRODUCTS } from './data/products';
import { CartItem, CategoryFilter, Lang, PageView } from './types';

const LANG_KEY = 'lumaa_lang';
const CART_KEY = 'lumaa_cart_v1';
const WISH_KEY = 'lumaa_wishlist_v1';

const DEFAULT_CART: CartItem[] = [
  { key: getCartKey('ak-01', 'strawberry'), id: 'ak-01', variantId: 'strawberry', qty: 1 },
  { key: getCartKey('tb-03', 'natural'), id: 'tb-03', variantId: 'natural', qty: 1 },
];

const DEFAULT_WISHLIST = ['ak-01', 'nb-10'];

function loadLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof navigator !== 'undefined') {
    const primary = String(navigator.language || '').toLowerCase();
    return primary.startsWith('zh') ? 'zh' : 'en';
  }
  return 'zh';
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CART;
}

function loadWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_WISHLIST;
}

function flyToTarget(sourceEl: HTMLElement | null | undefined, targetEl: HTMLElement | null, imgUrl: string) {
  if (!sourceEl || !targetEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sRect = sourceEl.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();

  const clone = document.createElement('img');
  clone.src = imgUrl;
  clone.referrerPolicy = 'no-referrer';
  clone.className = 'lumaa-fly-clone';
  const size = 48;
  clone.style.width = `${size}px`;
  clone.style.height = `${size}px`;
  clone.style.left = `${sRect.left + sRect.width / 2 - size / 2}px`;
  clone.style.top = `${sRect.top + Math.min(80, sRect.height / 2) - size / 2}px`;
  document.body.appendChild(clone);

  const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
  const dy = tRect.top + tRect.height / 2 - (sRect.top + Math.min(80, sRect.height / 2));

  clone.animate(
    [
      { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
      { transform: `translate3d(${dx * 0.5}px, ${dy * 0.5 - 65}px, 0) scale(0.75)`, opacity: 0.9 },
      { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.25)`, opacity: 0.15 },
    ],
    {
      duration: 540,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    }
  ).onfinish = () => clone.remove();
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadLang);
  const [viewHistory, setViewHistory] = useState<PageView[]>(['home']);
  const [activeProductId, setActiveProductId] = useState<string>('ak-01');
  const [merchCategory, setMerchCategory] = useState<CategoryFilter>('all');
  const [catalogIpFilter, setCatalogIpFilter] = useState<string>('all');

  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [cartSelected, setCartSelected] = useState<string[]>(() => loadCart().map((i) => i.key));
  const [wishlist, setWishlist] = useState<string[]>(loadWishlist);
  const [wishSelected, setWishSelected] = useState<string[]>(loadWishlist);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [cartPopKey, setCartPopKey] = useState(0);
  const [wishPopKey, setWishPopKey] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const cartBtnRef = useRef<HTMLButtonElement | null>(null);
  const wishBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeView = viewHistory[viewHistory.length - 1];

  useEffect(() => {
    document.title = UI_COPY[lang].pageTitle;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = useCallback((view: PageView) => {
    setViewHistory((prev) => {
      if (prev[prev.length - 1] === view) return prev;
      return [...prev.slice(-10), view];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setViewHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['home']));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDetail = useCallback(
    (id: string) => {
      setActiveProductId(id);
      navigate('product-detail');
    },
    [navigate]
  );

  const handleJumpCategory = useCallback(
    (cat: CategoryFilter) => {
      setMerchCategory(cat);
      navigate('merch');
    },
    [navigate]
  );

  const handleJumpIp = useCallback(
    (ip: string) => {
      setCatalogIpFilter(ip);
      navigate('catalog');
    },
    [navigate]
  );

  const handleAddToCart = useCallback(
    (id: string, variantId: string, sourceEl?: HTMLElement | null, qty = 1) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      const variant = getProductVariant(product, variantId);
      const vId = variant ? variant.id : 'default';
      const key = getCartKey(id, vId);

      flyToTarget(sourceEl, cartBtnRef.current, product.img);

      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
        }
        return [...prev, { key, id, variantId: vId, qty }];
      });
      setCartSelected((prev) => (prev.includes(key) ? prev : [...prev, key]));
      setCartPopKey((k) => k + 1);
    },
    []
  );

  const handleToggleWish = useCallback((id: string, sourceEl?: HTMLElement | null) => {
    const product = PRODUCTS.find((p) => p.id === id);
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        setWishSelected((s) => s.filter((x) => x !== id));
        return prev.filter((x) => x !== id);
      } else {
        if (product) flyToTarget(sourceEl, wishBtnRef.current, product.img);
        setWishSelected((s) => (s.includes(id) ? s : [...s, id]));
        setWishPopKey((k) => k + 1);
        return [...prev, id];
      }
    });
  }, []);

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
    setCartSelected((prev) => prev.filter((k) => k !== key));
  };

  const handleToggleCartSelect = (key: string) => {
    setCartSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleToggleCartSelectAll = () => {
    setCartSelected((prev) =>
      prev.length === cart.length ? [] : cart.map((i) => i.key)
    );
  };

  const handleToggleWishSelect = (id: string) => {
    setWishSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleToggleWishSelectAll = () => {
    setWishSelected((prev) => (prev.length === wishlist.length ? [] : [...wishlist]));
  };

  const handleRemoveSelectedWish = () => {
    const selectedSet = new Set(wishSelected);
    setWishlist((prev) => prev.filter((id) => !selectedSet.has(id)));
    setWishSelected([]);
  };

  const handleAddSelectedWishToCart = () => {
    const ids = wishlist.filter((id) => wishSelected.includes(id));
    ids.forEach((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (product) handleAddToCart(id, product.variants[0].id, null, 1);
    });
    setWishOpen(false);
    setCartOpen(true);
  };

  const activeProduct = PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];
  const cartTotalCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-light-background text-light-on-background">
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
        activeView={activeView}
        onNavigate={navigate}
        onJumpCategory={handleJumpCategory}
        cartCount={cartTotalCount}
        wishCount={wishlist.length}
        cartPopKey={cartPopKey}
        wishPopKey={wishPopKey}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
        cartBtnRef={cartBtnRef}
        wishBtnRef={wishBtnRef}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            lang={lang}
            wishlist={wishlist}
            onNavigate={navigate}
            onJumpIp={handleJumpIp}
            onOpenDetail={handleOpenDetail}
            onToggleWish={handleToggleWish}
            onAddToCart={(id, vId, el) => handleAddToCart(id, vId, el, 1)}
          />
        )}

        {activeView === 'merch' && (
          <MerchView
            lang={lang}
            activeCategory={merchCategory}
            onChangeCategory={setMerchCategory}
            wishlist={wishlist}
            onBack={goBack}
            onNavigate={navigate}
            onOpenDetail={handleOpenDetail}
            onToggleWish={handleToggleWish}
            onAddToCart={(id, vId, el) => handleAddToCart(id, vId, el, 1)}
          />
        )}

        {activeView === 'catalog' && (
          <CatalogView
            lang={lang}
            initialIpFilter={catalogIpFilter}
            onChangeIpFilter={setCatalogIpFilter}
            wishlist={wishlist}
            onBack={goBack}
            onOpenDetail={handleOpenDetail}
            onToggleWish={handleToggleWish}
            onAddToCart={(id, vId, el) => handleAddToCart(id, vId, el, 1)}
          />
        )}

        {activeView === 'product-detail' && (
          <ProductDetailView
            product={activeProduct}
            lang={lang}
            isWished={wishlist.includes(activeProduct.id)}
            wishlist={wishlist}
            onBack={goBack}
            onOpenDetail={handleOpenDetail}
            onToggleWish={handleToggleWish}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeView === 'about' && <AboutView lang={lang} onBack={goBack} />}
        {activeView === 'collaborators' && <CollaboratorsView lang={lang} onBack={goBack} />}
        {activeView === 'socials' && <SocialsView lang={lang} onBack={goBack} />}
        {activeView === 'policies' && <PoliciesView lang={lang} onBack={goBack} />}
        {activeView === 'faq' && <FaqView lang={lang} onBack={goBack} />}
      </main>

      <Footer lang={lang} onNavigate={navigate} />

      <MobileNavDrawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        lang={lang}
        activeView={activeView}
        onNavigate={navigate}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        cart={cart}
        selectedKeys={cartSelected}
        onToggleSelect={handleToggleCartSelect}
        onToggleSelectAll={handleToggleCartSelectAll}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onBrowseMerch={() => navigate('merch')}
        onOpenProduct={handleOpenDetail}
      />

      <WishlistDrawer
        isOpen={wishOpen}
        onClose={() => setWishOpen(false)}
        lang={lang}
        wishlist={wishlist}
        selectedIds={wishSelected}
        onToggleSelect={handleToggleWishSelect}
        onToggleSelectAll={handleToggleWishSelectAll}
        onRemoveSelected={handleRemoveSelectedWish}
        onAddSelectedToCart={handleAddSelectedWishToCart}
        onRemoveOne={(id) => handleToggleWish(id)}
        onMoveOneToCart={(id) => {
          const p = PRODUCTS.find((x) => x.id === id);
          if (p) handleAddToCart(id, p.variants[0].id, null, 1);
        }}
        onBrowseMerch={() => navigate('merch')}
        onOpenProduct={handleOpenDetail}
      />

      {/* Back to top button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={lang === 'zh' ? '回到顶部' : 'Back to top'}
        className={`fixed right-5 bottom-5 z-30 w-11 h-11 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-lg inline-flex items-center justify-center cursor-pointer transition-all duration-200 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto hover:-translate-y-1'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
