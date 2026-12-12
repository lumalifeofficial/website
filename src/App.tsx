import { useCallback, useEffect, useRef, useState } from 'react';
import { CatalogView } from './components/CatalogView';
import { CartDrawer, TermsModal, WishlistDrawer } from './components/Drawers';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  AboutView,
  CollaboratorsView,
  FaqView,
  PoliciesView,
  SocialsView,
} from './components/InfoPages';
import { MerchView } from './components/MerchView';
import { ProductDetailView } from './components/ProductDetailView';
import { detectDefaultLang, I18N } from './data/i18n';
import { getCartKey, getProductVariant, PRODUCTS } from './data/products';
import type { CartItem, CatalogFilterState, Lang, PageView } from './types';
import { smoothScrollToY, triggerJellyPop } from './utils/animations';
import { useIsMobile } from './utils/device';

const TERMS_KEY = 'lumaa_terms_accepted';
const CART_KEY = 'lumaa_cart_v1';
const WISH_KEY = 'lumaa_wishlist_v1';

const DEFAULT_CART: CartItem[] = [
  { key: 'ak-01::strawberry', id: 'ak-01', variantId: 'strawberry', qty: 1 },
  { key: 'tb-03::natural', id: 'tb-03', variantId: 'natural', qty: 1 },
];

const DEFAULT_WISHLIST: string[] = ['ak-01', 'nb-10'];

function readAcceptedTerms(): boolean {
  try {
    if (localStorage.getItem(TERMS_KEY) === '1') return true;
    if (sessionStorage.getItem(TERMS_KEY) === '1') return true;
  } catch {
    // ignore
  }
  return false;
}

function loadSavedCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_CART;
}

function loadSavedWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_WISHLIST;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectDefaultLang);
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [merchFilter, setMerchFilter] = useState<string>('all');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilterState>({
    ip: 'all',
    category: 'all',
    minPrice: null,
    maxPrice: null,
    sort: 'default',
  });
  const [detailProductId, setDetailProductId] = useState<string>('ak-01');
  const [productSearchTerm, setProductSearchTerm] = useState('');

  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const [cartSelected, setCartSelected] = useState<Set<string>>(
    () => new Set(loadSavedCart().map((i) => i.key))
  );
  const [wishlist, setWishlist] = useState<string[]>(loadSavedWishlist);
  const [wishSelected, setWishSelected] = useState<Set<string>>(
    () => new Set(loadSavedWishlist())
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isStickyHeader, setIsStickyHeader] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const isMobile = useIsMobile();

  const viewHistoryRef = useRef<PageView[]>([]);
  const scrollMapRef = useRef<Partial<Record<PageView, number>>>({});
  const transitionTimerRef = useRef<number | null>(null);

  const dict = I18N[lang];

  // Sync document lang & title
  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hans';
    document.title = dict.page_title;
    try {
      localStorage.setItem('lumaa_lang', lang);
    } catch {
      // ignore
    }
  }, [lang, dict.page_title]);

  // Persist cart & wishlist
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

  // Sticky navbar & back-to-top scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsStickyHeader(y > 80);
      setShowBackToTop(y > window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show user agreement modal once on first visit
  useEffect(() => {
    if (!readAcceptedTerms()) {
      const timer = window.setTimeout(() => setShowTermsModal(true), 250);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const persistTermsAccepted = () => {
    try {
      localStorage.setItem(TERMS_KEY, '1');
      sessionStorage.setItem(TERMS_KEY, '1');
    } catch {
      // ignore
    }
    setShowTermsModal(false);
  };

  const navigateTo = useCallback(
    (nextView: PageView, opts: { isBack?: boolean; afterSwitch?: () => void } = {}) => {
      if (nextView === currentView) {
        if (opts.afterSwitch) opts.afterSwitch();
        return;
      }

      if (!opts.isBack) {
        scrollMapRef.current[currentView] = window.scrollY;
        const hist = viewHistoryRef.current;
        if (hist[hist.length - 1] !== currentView) {
          hist.push(currentView);
        }
      }

      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      setIsTransitioning(true);

      transitionTimerRef.current = window.setTimeout(() => {
        setCurrentView(nextView);
        if (!opts.isBack) {
          window.scrollTo(0, 0);
        } else {
          const savedY = scrollMapRef.current[nextView];
          if (typeof savedY === 'number') {
            window.requestAnimationFrame(() => window.scrollTo(0, savedY));
          }
        }
        window.setTimeout(() => {
          setIsTransitioning(false);
          if (opts.afterSwitch) opts.afterSwitch();
        }, 160);
      }, 170);
    },
    [currentView]
  );

  const handleBack = useCallback(() => {
    let prev = viewHistoryRef.current.pop() || 'home';
    if (prev === currentView) {
      prev = viewHistoryRef.current.pop() || 'home';
    }
    navigateTo(prev, { isBack: true });
  }, [currentView, navigateTo]);

  const handleOpenDetail = useCallback(
    (id: string) => {
      setDetailProductId(id);
      if (currentView === 'product-detail') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigateTo('product-detail');
      }
    },
    [currentView, navigateTo]
  );

  const handleJumpToIp = useCallback(
    (ip: string) => {
      setCatalogFilter((prev) => ({ ...prev, ip }));
      navigateTo('catalog');
    },
    [navigateTo]
  );

  const handleJumpToMerchFilter = useCallback(
    (filter: string) => {
      setMerchFilter(filter);
      navigateTo('merch');
    },
    [navigateTo]
  );

  const addToCartItem = useCallback((id: string, variantId?: string, qty = 1) => {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const v = getProductVariant(p, variantId);
    const vId = v ? v.id : 'default';
    const key = getCartKey(id, vId);

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { key, id, variantId: vId, qty }];
    });
    setCartSelected((prev) => new Set(prev).add(key));
  }, []);

  const toggleWishlistItem = useCallback((id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        setWishSelected((sel) => {
          const next = new Set(sel);
          next.delete(id);
          return next;
        });
        return prev.filter((x) => x !== id);
      } else {
        setWishSelected((sel) => new Set(sel).add(id));
        return [...prev, id];
      }
    });
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        currentView={currentView}
        onNavigate={(view) => navigateTo(view)}
        onJumpToMerchFilter={handleJumpToMerchFilter}
        wishlistCount={wishlist.length}
        cartCount={totalCartCount}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        isSticky={isStickyHeader}
        isMobile={isMobile}
        onSearchProducts={(query) => {
          setProductSearchTerm(query);
          setCatalogFilter((prev) => ({ ...prev, ip: 'all', category: 'all' }));
          navigateTo('catalog');
        }}
      />

      <main className={`flex-1 ${isTransitioning ? 'opacity-50 blur-[6px] transition-all duration-200' : 'transition-all duration-200'}`}>
        {currentView === 'home' && (
          <HomeView
            lang={lang}
            wishlist={wishlist}
            onNavigate={(view) => navigateTo(view)}
            onJumpToIp={handleJumpToIp}
            onOpenDetail={handleOpenDetail}
            onAddToCart={(id) => addToCartItem(id)}
            onToggleWishlist={toggleWishlistItem}
            isMobile={isMobile}
          />
        )}

        {currentView === 'about' && <AboutView lang={lang} onBack={handleBack} />}

        {currentView === 'collaborators' && <CollaboratorsView lang={lang} onBack={handleBack} />}

        {currentView === 'merch' && (
          <MerchView
            lang={lang}
            activeFilter={merchFilter}
            onChangeFilter={setMerchFilter}
            wishlist={wishlist}
            onBack={handleBack}
            onNavigate={(view) => navigateTo(view)}
            onOpenDetail={handleOpenDetail}
            onAddToCart={(id) => addToCartItem(id)}
            onToggleWishlist={toggleWishlistItem}
            isMobile={isMobile}
          />
        )}

        {currentView === 'socials' && <SocialsView lang={lang} onBack={handleBack} />}

        {currentView === 'catalog' && (
          <CatalogView
            lang={lang}
            filterState={catalogFilter}
            onChangeFilterState={setCatalogFilter}
            searchTerm={productSearchTerm}
            wishlist={wishlist}
            onBack={handleBack}
            onOpenDetail={handleOpenDetail}
            onAddToCart={(id) => addToCartItem(id)}
            onToggleWishlist={toggleWishlistItem}
            isMobile={isMobile}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            productId={detailProductId}
            lang={lang}
            wishlist={wishlist}
            onBack={handleBack}
            onOpenDetail={handleOpenDetail}
            onAddToCart={addToCartItem}
            onToggleWishlist={toggleWishlistItem}
            isMobile={isMobile}
          />
        )}

        {currentView === 'policies' && <PoliciesView lang={lang} onBack={handleBack} />}

        {currentView === 'faq' && <FaqView lang={lang} onBack={handleBack} />}
      </main>

      <Footer lang={lang} />

      <CartDrawer
        open={cartOpen}
        lang={lang}
        cart={cart}
        selectedKeys={cartSelected}
        onClose={() => setCartOpen(false)}
        onToggleSelect={(key) =>
          setCartSelected((prev) => {
            const next = new Set(prev);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
          })
        }
        onToggleSelectAll={(selectAll) =>
          setCartSelected(selectAll ? new Set(cart.map((i) => i.key)) : new Set())
        }
        onUpdateQty={(key, delta) => {
          setCart((prev) =>
            prev
              .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
              .filter((i) => i.qty > 0)
          );
        }}
        onRemoveItem={(key) => {
          setCart((prev) => prev.filter((i) => i.key !== key));
          setCartSelected((prev) => {
            const next = new Set(prev);
            next.delete(key);
            return next;
          });
        }}
        onBrowseMerch={() => navigateTo('merch')}
      />

      <WishlistDrawer
        open={wishlistOpen}
        lang={lang}
        wishlist={wishlist}
        selectedIds={wishSelected}
        onClose={() => setWishlistOpen(false)}
        onToggleSelect={(id) =>
          setWishSelected((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
          })
        }
        onToggleSelectAll={(selectAll) =>
          setWishSelected(selectAll ? new Set(wishlist) : new Set())
        }
        onMoveToCart={(id) => {
          addToCartItem(id);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
        onRemoveItem={(id) => {
          setWishlist((prev) => prev.filter((x) => x !== id));
          setWishSelected((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });
        }}
        onRemoveSelected={() => {
          const toRemove = new Set(wishSelected);
          setWishlist((prev) => prev.filter((id) => !toRemove.has(id)));
          setWishSelected(new Set());
        }}
        onAddSelectedToCart={() => {
          const toAdd = wishlist.filter((id) => wishSelected.has(id));
          if (toAdd.length === 0) return;
          toAdd.forEach((id) => addToCartItem(id));
          setWishlistOpen(false);
          triggerJellyPop(document.getElementById('cart-count'));
          setCartOpen(true);
        }}
        onBrowseMerch={() => navigateTo('merch')}
      />

      {showTermsModal && (
        <TermsModal
          lang={lang}
          onAccept={persistTermsAccepted}
          onViewFull={() => {
            persistTermsAccepted();
            navigateTo('policies');
          }}
        />
      )}

      {/* Back to Top Button */}
      <button
        type="button"
        id="back-to-top-btn"
        aria-label="回到顶部"
        onClick={() => smoothScrollToY(0, 500)}
        className={`back-to-top w-12 h-12 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-lg inline-flex items-center justify-center cursor-pointer ${
          currentView === 'product-detail' ? 'is-above-sticky-cta' : ''
        } ${showBackToTop ? 'is-shown' : ''}`}
      >
        <span className="material-symbols-outlined text-[22px]">arrow_upward</span>
      </button>

      {/* Frosted Glass Page Transition Overlay */}
      <div
        id="page-transition-overlay"
        aria-hidden={!isTransitioning}
        className={`lumaa-glass-loader fixed inset-0 z-50 flex items-center justify-center ${
          isTransitioning ? 'is-active' : ''
        }`}
      >
        <div className="rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant/60 px-6 py-3 shadow-lg flex items-center gap-3">
          <span className="lumaa-loader-dot w-2.5 h-2.5 rounded-full lumaa-ribbon-gradient inline-block" />
          <span className="font-label text-label-sm text-light-on-surface">{dict.loader_text}</span>
        </div>
      </div>
    </div>
  );
}
