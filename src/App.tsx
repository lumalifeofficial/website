/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutView } from './components/AboutView';
import { CartDrawer } from './components/CartDrawer';
import { CatalogView } from './components/CatalogView';
import { CollaboratorsView } from './components/CollaboratorsView';
import { FaqView } from './components/FaqView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { MerchView } from './components/MerchView';
import { Navbar } from './components/Navbar';
import { PoliciesView } from './components/PoliciesView';
import { ProductDetailView } from './components/ProductDetailView';
import { SocialsView } from './components/SocialsView';
import { TermsModal } from './components/TermsModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { getCartKey, getProductVariant, LUMAA_LOGO_URL, PRODUCTS } from './data/products';
import { CatalogFilterState, CartItem, Language, PageView } from './types/lumaa';
import { flyProductToTarget, smoothScrollToY, triggerJellyPop } from './utils/flyAnimation';

const DEFAULT_CART: CartItem[] = [
  { key: 'ak-01::strawberry', id: 'ak-01', variantId: 'strawberry', qty: 1 },
  { key: 'tb-03::natural', id: 'tb-03', variantId: 'natural', qty: 1 },
];

const DEFAULT_WISHLIST: string[] = ['ak-01', 'nb-10'];

function detectInitialLang(): Language {
  try {
    const saved = localStorage.getItem('lumaa_lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof navigator !== 'undefined') {
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'zh'];
    const primary = String(langs[0] || '').toLowerCase();
    return primary.startsWith('zh') ? 'zh' : 'en';
  }
  return 'zh';
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('lumaa_cart');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (item): item is CartItem =>
            item &&
            typeof item.id === 'string' &&
            typeof item.qty === 'number' &&
            item.qty > 0 &&
            PRODUCTS.some((p) => p.id === item.id)
        );
        return valid.map((item) => {
          const p = PRODUCTS.find((x) => x.id === item.id)!;
          const vId = getProductVariant(p, item.variantId)?.id || 'default';
          return {
            key: getCartKey(p.id, vId),
            id: p.id,
            variantId: vId,
            qty: item.qty,
          };
        });
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CART;
}

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem('lumaa_wishlist');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((id): id is string => typeof id === 'string' && PRODUCTS.some((p) => p.id === id));
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_WISHLIST;
}

function isTermsPreviouslyAccepted(): boolean {
  try {
    if (localStorage.getItem('lumaa_terms_accepted') === '1') return true;
  } catch {
    // ignore
  }
  try {
    if (sessionStorage.getItem('lumaa_terms_accepted') === '1') return true;
  } catch {
    // ignore
  }
  try {
    if (typeof window !== 'undefined' && window.name.includes('lumaa_terms=1')) return true;
  } catch {
    // ignore
  }
  return false;
}

interface PendingFlyTransition {
  src: string;
  startRect: { left: number; top: number; width: number; height: number };
}

export default function App() {
  const [lang, setLang] = useState<Language>(detectInitialLang);
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [detailProductId, setDetailProductId] = useState<string>('ak-01');
  const [merchFilter, setMerchFilter] = useState<string>('all');
  const [catalogFilterState, setCatalogFilterState] = useState<CatalogFilterState>({
    ip: 'all',
    category: 'all',
    minPrice: null,
    maxPrice: null,
    sort: 'default',
  });

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [wishlist, setWishlist] = useState<string[]>(loadInitialWishlist);
  const [cartSelected, setCartSelected] = useState<Set<string>>(() => new Set(loadInitialCart().map((i) => i.key)));
  const [wishSelected, setWishSelected] = useState<Set<string>>(() => new Set(loadInitialWishlist()));

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const [isSticky, setIsSticky] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isStageBlurring, setIsStageBlurring] = useState(false);
  const [overlayLogoError, setOverlayLogoError] = useState(false);

  const viewHistoryRef = useRef<PageView[]>([]);
  const viewScrollMapRef = useRef<Partial<Record<PageView, number>>>({});
  const transitionTimerRef = useRef<number | null>(null);
  const blurTimerRef = useRef<number | null>(null);
  const pendingFlipRef = useRef<PendingFlyTransition | null>(null);

  // Sync HTML lang, title & localStorage
  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hans';
    document.title =
      lang === 'en'
        ? 'LUMAA LIFE — Original IP Merch & Stationery Pre-Order | LUMAA GROUP'
        : 'LUMAA LIFE — 原创 IP 周边 & 文创 Pre-Order | LUMAA GROUP';
    try {
      localStorage.setItem('lumaa_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Persist cart & wishlist
  useEffect(() => {
    try {
      localStorage.setItem('lumaa_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('lumaa_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Terms modal on first visit
  useEffect(() => {
    if (!isTermsPreviouslyAccepted()) {
      const timer = window.setTimeout(() => {
        setTermsOpen(true);
      }, 250);
      return () => window.clearTimeout(timer);
    }
  }, []);

  // Sticky navbar & Back-to-Top scroll listener
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsSticky(y > 80);
      setShowBackToTop(y > window.innerHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current);
    };
  }, []);

  const navigateToView = useCallback(
    (view: PageView, options?: { isBack?: boolean; skipOverlay?: boolean }) => {
      const isBack = options?.isBack ?? false;
      const skipOverlay = options?.skipOverlay ?? false;

      if (!isBack && currentView !== view) {
        viewHistoryRef.current.push(currentView);
        viewScrollMapRef.current[currentView] = window.scrollY;
      }

      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current);

      const applyViewSwitch = () => {
        setCurrentView(view);
        setIsStageBlurring(true);
        blurTimerRef.current = window.setTimeout(() => {
          setIsStageBlurring(false);
        }, 380);

        requestAnimationFrame(() => {
          if (isBack) {
            const savedY = viewScrollMapRef.current[view] ?? 0;
            window.scrollTo({ top: savedY, behavior: 'auto' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      };

      if (skipOverlay) {
        applyViewSwitch();
        return;
      }

      setIsTransitioning(true);
      transitionTimerRef.current = window.setTimeout(() => {
        applyViewSwitch();
        window.setTimeout(() => {
          setIsTransitioning(false);
        }, 280);
      }, 220);
    },
    [currentView]
  );

  const handleBack = useCallback(() => {
    const prev = viewHistoryRef.current.pop() || 'home';
    navigateToView(prev, { isBack: true });
  }, [navigateToView]);

  const handleOpenDetail = useCallback(
    (id: string, imgEl: HTMLImageElement | null) => {
      const exists = PRODUCTS.some((p) => p.id === id);
      if (!exists) return;

      if (imgEl && imgEl.src) {
        const rect = imgEl.getBoundingClientRect();
        if (rect.width > 10 && rect.height > 10) {
          pendingFlipRef.current = {
            src: imgEl.src,
            startRect: {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            },
          };
        }
      }

      setDetailProductId(id);
      navigateToView('product-detail', { skipOverlay: true });
    },
    [navigateToView]
  );

  // Execute FLIP thumbnail clone transition when product-detail renders
  useEffect(() => {
    if (currentView !== 'product-detail' || !pendingFlipRef.current) return;
    const pending = pendingFlipRef.current;
    pendingFlipRef.current = null;

    let rafId = 0;
    rafId = requestAnimationFrame(() => {
      const viewport = document.getElementById('detail-carousel-viewport');
      if (!viewport) return;
      const targetRect = viewport.getBoundingClientRect();
      if (targetRect.width <= 10 || targetRect.height <= 10) return;

      const clone = document.createElement('img');
      clone.src = pending.src;
      clone.alt = '';
      clone.referrerPolicy = 'no-referrer';
      clone.style.position = 'fixed';
      clone.style.left = `${pending.startRect.left}px`;
      clone.style.top = `${pending.startRect.top}px`;
      clone.style.width = `${pending.startRect.width}px`;
      clone.style.height = `${pending.startRect.height}px`;
      clone.style.objectFit = 'cover';
      clone.style.borderRadius = '16px';
      clone.style.zIndex = '9999';
      clone.style.pointerEvents = 'none';
      clone.style.boxShadow = '0 24px 54px -12px rgba(45, 29, 32, 0.28)';
      clone.style.transition =
        'all 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease 280ms';
      document.body.appendChild(clone);

      void clone.offsetWidth;
      requestAnimationFrame(() => {
        clone.style.left = `${targetRect.left}px`;
        clone.style.top = `${targetRect.top}px`;
        clone.style.width = `${targetRect.width}px`;
        clone.style.height = `${targetRect.height}px`;
        clone.style.borderRadius = '24px';
        clone.style.opacity = '0';
      });

      window.setTimeout(() => {
        clone.remove();
      }, 540);
    });

    return () => cancelAnimationFrame(rafId);
  }, [currentView, detailProductId]);

  const addItemToCart = useCallback((id: string, variantId?: string, qty = 1) => {
    const product = PRODUCTS.find((x) => x.id === id);
    if (!product) return;
    const v = getProductVariant(product, variantId);
    const vId = v ? v.id : 'default';
    const key = getCartKey(id, vId);

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { key, id, variantId: vId, qty }];
    });

    setCartSelected((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  }, []);

  const handleCardAddCart = useCallback(
    (id: string, sourceEl: HTMLElement) => {
      flyProductToTarget(sourceEl, 'open-cart-btn', 'cart-count', () => {
        addItemToCart(id, undefined, 1);
      });
    },
    [addItemToCart]
  );

  const handleDetailAddCart = useCallback(
    (id: string, variantId: string, qty: number, sourceEl?: HTMLElement | null) => {
      if (sourceEl) {
        flyProductToTarget(sourceEl, 'open-cart-btn', 'cart-count', () => {
          addItemToCart(id, variantId, qty);
        });
      } else {
        addItemToCart(id, variantId, qty);
        triggerJellyPop(document.getElementById('cart-count'));
        triggerJellyPop(document.getElementById('open-cart-btn'));
      }
    },
    [addItemToCart]
  );

  const handleToggleWish = useCallback(
    (id: string, sourceEl?: HTMLElement | null) => {
      const currentlyWished = wishlist.includes(id);
      if (currentlyWished) {
        setWishlist((prev) => prev.filter((x) => x !== id));
        setWishSelected((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        triggerJellyPop(document.getElementById('wishlist-count'));
      } else {
        const applyAdd = () => {
          setWishlist((prev) => (prev.includes(id) ? prev : [...prev, id]));
          setWishSelected((prev) => {
            const next = new Set(prev);
            next.add(id);
            return next;
          });
        };
        if (sourceEl) {
          flyProductToTarget(sourceEl, 'open-wishlist-btn', 'wishlist-count', applyAdd);
        } else {
          applyAdd();
          triggerJellyPop(document.getElementById('wishlist-count'));
          triggerJellyPop(document.getElementById('open-wishlist-btn'));
        }
      }
    },
    [wishlist]
  );

  const handleCartToggleItem = useCallback((key: string, checked: boolean) => {
    setCartSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });
  }, []);

  const handleCartToggleAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        setCartSelected(new Set(cart.map((i) => i.key)));
      } else {
        setCartSelected(new Set());
      }
    },
    [cart]
  );

  const handleCartChangeQty = useCallback((key: string, delta: number) => {
    let removedKey: string | null = null;
    setCart((prev) => {
      const target = prev.find((i) => i.key === key);
      if (!target) return prev;
      const nextQty = target.qty + delta;
      if (nextQty <= 0) {
        removedKey = key;
        return prev.filter((i) => i.key !== key);
      }
      return prev.map((i) => (i.key === key ? { ...i, qty: nextQty } : i));
    });
    if (removedKey) {
      setCartSelected((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    }
  }, []);

  const handleCartRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
    setCartSelected((prev) => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
  }, []);

  const handleWishToggleItem = useCallback((id: string, checked: boolean) => {
    setWishSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const handleWishToggleAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        setWishSelected(new Set(wishlist));
      } else {
        setWishSelected(new Set());
      }
    },
    [wishlist]
  );

  const handleWishRemoveItem = useCallback((id: string) => {
    setWishlist((prev) => prev.filter((x) => x !== id));
    setWishSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const handleWishMoveToCart = useCallback(
    (id: string) => {
      addItemToCart(id, undefined, 1);
      handleWishRemoveItem(id);
      triggerJellyPop(document.getElementById('cart-count'));
      triggerJellyPop(document.getElementById('open-cart-btn'));
    },
    [addItemToCart, handleWishRemoveItem]
  );

  const handleWishRemoveSelected = useCallback(() => {
    setWishlist((prev) => prev.filter((id) => !wishSelected.has(id)));
    setWishSelected(new Set());
  }, [wishSelected]);

  const handleWishAddSelectedToCart = useCallback(() => {
    const toMove = wishlist.filter((id) => wishSelected.has(id));
    if (!toMove.length) return;
    toMove.forEach((id) => addItemToCart(id, undefined, 1));
    setWishlist((prev) => prev.filter((id) => !wishSelected.has(id)));
    setWishSelected(new Set());
    setWishlistOpen(false);
    setCartOpen(true);
    triggerJellyPop(document.getElementById('cart-count'));
  }, [wishlist, wishSelected, addItemToCart]);

  const handleFilterJump = useCallback(
    (category: string) => {
      setMerchFilter(category);
      navigateToView('merch');
    },
    [navigateToView]
  );

  const handleJumpIp = useCallback(
    (ipName: string) => {
      setCatalogFilterState({
        ip: ipName,
        category: 'all',
        minPrice: null,
        maxPrice: null,
        sort: 'default',
      });
      navigateToView('catalog');
    },
    [navigateToView]
  );

  const handleAcceptTerms = useCallback(() => {
    try {
      localStorage.setItem('lumaa_terms_accepted', '1');
    } catch {
      // ignore
    }
    try {
      sessionStorage.setItem('lumaa_terms_accepted', '1');
    } catch {
      // ignore
    }
    try {
      if (!window.name.includes('lumaa_terms=1')) {
        window.name = `${window.name ? `${window.name};` : ''}lumaa_terms=1`;
      }
    } catch {
      // ignore
    }
    setTermsOpen(false);
  }, []);

  const handleViewPoliciesFromTerms = useCallback(() => {
    handleAcceptTerms();
    navigateToView('policies');
  }, [handleAcceptTerms, navigateToView]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
      {/* Page Transition Frosted Glass Overlay */}
      <div
        id="page-transition-overlay"
        aria-hidden="true"
        className={`fixed inset-0 z-50 pointer-events-none flex items-center justify-center transition-opacity duration-300 ${
          isTransitioning ? 'opacity-100 pointer-events-auto active' : 'opacity-0'
        }`}
        style={{
          background: 'rgba(255, 248, 245, 0.72)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
      >
        <div className="lumaa-glass-loader">
          {!overlayLogoError ? (
            <img
              src={LUMAA_LOGO_URL}
              alt="LUMAA"
              referrerPolicy="no-referrer"
              onError={() => setOverlayLogoError(true)}
              className="w-10 h-10 object-cover rounded-full"
            />
          ) : (
            <span className="font-headline text-title-md text-light-primary">L</span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <Navbar
        lang={lang}
        currentView={currentView}
        isSticky={isSticky}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        onNavigate={(view) => navigateToView(view)}
        onFilterJump={handleFilterJump}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      {/* Main View Stage */}
      <main id="app-stage" className={`flex-1 ${isStageBlurring ? 'is-blurring' : ''}`}>
        {currentView === 'home' && (
          <HomeView
            lang={lang}
            wishlist={wishlist}
            onNavigate={(view) => navigateToView(view)}
            onJumpIp={handleJumpIp}
            onOpenDetail={handleOpenDetail}
            onAddCart={handleCardAddCart}
            onToggleWish={(id, el) => handleToggleWish(id, el)}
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
            onNavigate={(view) => navigateToView(view)}
            onOpenDetail={handleOpenDetail}
            onAddCart={handleCardAddCart}
            onToggleWish={(id, el) => handleToggleWish(id, el)}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            lang={lang}
            filterState={catalogFilterState}
            onChangeFilterState={setCatalogFilterState}
            wishlist={wishlist}
            onBack={handleBack}
            onOpenDetail={handleOpenDetail}
            onAddCart={handleCardAddCart}
            onToggleWish={(id, el) => handleToggleWish(id, el)}
          />
        )}

        {currentView === 'socials' && <SocialsView lang={lang} onBack={handleBack} />}

        {currentView === 'policies' && <PoliciesView lang={lang} onBack={handleBack} />}

        {currentView === 'faq' && <FaqView lang={lang} onBack={handleBack} />}

        {currentView === 'product-detail' && (
          <ProductDetailView
            lang={lang}
            productId={detailProductId}
            wishlist={wishlist}
            onBack={handleBack}
            onOpenDetail={handleOpenDetail}
            onAddCart={handleDetailAddCart}
            onToggleWish={(id, el) => handleToggleWish(id, el)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Back to Top Button */}
      <button
        id="back-to-top-btn"
        type="button"
        aria-label="Back to Top"
        onClick={() => smoothScrollToY(0, 500)}
        className={`back-to-top fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant shadow-lg text-light-primary inline-flex items-center justify-center cursor-pointer hover:bg-light-primary hover:text-light-on-primary transition-colors ${
          showBackToTop ? 'visible' : ''
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">arrow_upward</span>
      </button>

      {/* Pre-Order Cart Drawer */}
      <CartDrawer
        lang={lang}
        isOpen={cartOpen}
        cart={cart}
        selectedKeys={cartSelected}
        onClose={() => setCartOpen(false)}
        onToggleItem={handleCartToggleItem}
        onToggleAll={handleCartToggleAll}
        onChangeQty={handleCartChangeQty}
        onRemoveItem={handleCartRemoveItem}
        onBrowse={() => {
          setCartOpen(false);
          navigateToView('merch');
        }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        lang={lang}
        isOpen={wishlistOpen}
        wishlist={wishlist}
        selectedIds={wishSelected}
        onClose={() => setWishlistOpen(false)}
        onToggleItem={handleWishToggleItem}
        onToggleAll={handleWishToggleAll}
        onRemoveItem={handleWishRemoveItem}
        onMoveToCart={handleWishMoveToCart}
        onRemoveSelected={handleWishRemoveSelected}
        onAddSelectedToCart={handleWishAddSelectedToCart}
        onBrowse={() => {
          setWishlistOpen(false);
          navigateToView('merch');
        }}
      />

      {/* First-Visit Terms Modal */}
      <TermsModal
        lang={lang}
        isOpen={termsOpen}
        onAccept={handleAcceptTerms}
        onViewPolicies={handleViewPoliciesFromTerms}
      />
    </div>
  );
}
