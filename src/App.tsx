/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  Leaf,
  ShieldCheck,
  Droplets,
  Award,
  Search,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Check,
  SlidersHorizontal,
} from 'lucide-react';

import { PRODUCTS, TESTIMONIALS } from './data/products';
import {
  CartItem,
  CustomerAccount,
  OilCategory,
  OilSize,
  OrderRecord,
  OrderStage,
  PolicyKey,
  Product,
  SortOption,
} from './types/store';
import { storage } from './utils/storage';
import { detectBrowserLocation } from './utils/location';
import { Navbar } from './components/Navbar';
import {
  HeroOilComposition,
  ProductOilVisual,
  StoryKolhuVisual,
} from './components/BotanicalArtwork';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal } from './components/AccountModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { PolicyModal } from './components/PolicyModal';

const CATEGORIES: OilCategory[] = [
  'All',
  'Traditional Robust',
  'Everyday Culinary',
  'Wellness & Care',
];

const ORDER_STAGES: OrderStage[] = [
  'Order Placed',
  'Cold-Pressed & Bottled',
  'Quality Inspected',
  'Out for Delivery',
  'Delivered',
];

export default function App() {
  // Persistent store state
  const [cart, setCart] = useState<CartItem[]>(() => storage.getCart());
  const [wishlist, setWishlist] = useState<string[]>(() => storage.getWishlist());
  const [accounts, setAccounts] = useState<CustomerAccount[]>(() => storage.getAccounts());
  const [sessionPhone, setSessionPhone] = useState<string | null>(() =>
    storage.getSessionPhone()
  );
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(() => storage.getOrders());
  const [subscribers, setSubscribers] = useState<string[]>(() =>
    storage.getSubscribers()
  );

  // Catalog filters & UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<OilCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cartBounceKey, setCartBounceKey] = useState(0);

  // Overlays & modals
  const [quickViewTarget, setQuickViewTarget] = useState<{
    product: Product;
    size: OilSize;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [trackingState, setTrackingState] = useState<{
    open: boolean;
    orderId: string | null;
  }>({ open: false, orderId: null });
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  // Testimonials & Newsletter
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'duplicate'>('idle');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  // Hero subtle parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroVisualY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const currentAccount = useMemo(() => {
    if (!sessionPhone) return null;
    const norm = (v: string) => v.replace(/\D/g, '').slice(-10);
    return (
      accounts.find((a) => norm(a.phone) === norm(sessionPhone)) ||
      null
    );
  }, [accounts, sessionPhone]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  // Filtered & sorted catalog
  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.aromaNotes.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.sizes['1L'].price - b.sizes['1L'].price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.sizes['1L'].price - a.sizes['1L'].price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [searchQuery, selectedCategory, sortBy]);

  // Cart handlers
  const handleAddToCart = (productId: string, size: OilSize, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.size === size
      );
      const next = existing
        ? prev.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...prev, { productId, size, quantity }];
      storage.saveCart(next);
      return next;
    });
    setCartBounceKey((k) => k + 1);
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      showToast(`Added ${prod.name} (${size}) to your bag`);
    }
  };

  const handleUpdateCartQty = (productId: string, size: OilSize, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      storage.saveCart(next);
      return next;
    });
  };

  const handleRemoveCartItem = (productId: string, size: OilSize) => {
    setCart((prev) => {
      const next = prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      );
      storage.saveCart(next);
      return next;
    });
  };

  const handleBuyNow = (productId: string, size: OilSize, quantity: number) => {
    handleAddToCart(productId, size, quantity);
    setQuickViewTarget(null);
    setIsCheckoutOpen(true);
  };

  // Wishlist handlers
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      storage.saveWishlist(next);
      const prod = PRODUCTS.find((p) => p.id === productId);
      if (prod) {
        showToast(
          exists
            ? `Removed ${prod.name} from wishlist`
            : `Saved ${prod.name} to wishlist`
        );
      }
      return next;
    });
  };

  // Direct Mobile Login & Immediate Location Detection
  const runLocationDetectionForPhone = async (targetPhone: string) => {
    setIsDetectingLocation(true);
    const norm = (v: string) => v.replace(/\D/g, '').slice(-10);
    const detected = await detectBrowserLocation();

    setAccounts((prev) => {
      const next = prev.map((acc) =>
        norm(acc.phone) === norm(targetPhone)
          ? { ...acc, detectedLocation: detected }
          : acc
      );
      storage.saveAccounts(next);
      return next;
    });
    setIsDetectingLocation(false);

    if (detected.status === 'resolved' && detected.city) {
      showToast(`Location detected: ${detected.city}`);
    }
  };

  const handleMobileLogin = (formattedPhone: string): string | null => {
    const digits = formattedPhone.replace(/\D/g, '');
    if (digits.length < 8) {
      return 'Please enter a valid mobile number.';
    }
    const norm = (v: string) => v.replace(/\D/g, '').slice(-10);
    const existing = accounts.find((a) => norm(a.phone) === norm(formattedPhone));

    if (!existing) {
      const newAcc: CustomerAccount = {
        id: `cust-${Date.now()}`,
        name: 'Sagrahlay Member',
        phone: formattedPhone,
        createdAt: new Date().toISOString(),
      };
      const nextAccounts = [...accounts, newAcc];
      setAccounts(nextAccounts);
      storage.saveAccounts(nextAccounts);
    }

    setSessionPhone(formattedPhone);
    storage.saveSessionPhone(formattedPhone);
    showToast(`Signed in with ${formattedPhone}`);
    void runLocationDetectionForPhone(formattedPhone);
    return null;
  };

  const handleUpdateManualLocation = (city: string, postalCode: string) => {
    if (!currentAccount) return;
    const norm = (v: string) => v.replace(/\D/g, '').slice(-10);
    setAccounts((prev) => {
      const next = prev.map((acc) =>
        norm(acc.phone) === norm(currentAccount.phone)
          ? {
              ...acc,
              detectedLocation: {
                city,
                area: '',
                region: '',
                country: 'India',
                postalCode,
                formattedAddress: [city, postalCode].filter(Boolean).join(', '),
                status: 'resolved' as const,
              },
            }
          : acc
      );
      storage.saveAccounts(next);
      return next;
    });
    showToast(`Delivery location set to ${city}`);
  };

  const handleUpdateProfile = (name: string, email: string) => {
    if (!currentAccount) return;
    const norm = (v: string) => v.replace(/\D/g, '').slice(-10);
    setAccounts((prev) => {
      const next = prev.map((acc) =>
        norm(acc.phone) === norm(currentAccount.phone)
          ? { ...acc, name, email: email || undefined }
          : acc
      );
      storage.saveAccounts(next);
      return next;
    });
    showToast(`Profile updated for ${name}`);
  };

  const handleLogout = () => {
    setSessionPhone(null);
    storage.saveSessionPhone(null);
    showToast('Signed out');
  };

  // Order & Tracking handlers
  const handleOrderComplete = (newOrder: OrderRecord) => {
    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    storage.saveOrders(nextOrders);
    setCart([]);
    storage.saveCart([]);
    setIsCheckoutOpen(false);
    setTrackingState({ open: true, orderId: newOrder.id });
    showToast(`Order ${newOrder.id} confirmed`);
  };

  const handleAdvanceOrderStage = (orderId: string) => {
    setOrders((prev) => {
      const next = prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = ORDER_STAGES.indexOf(order.stage);
        if (idx === -1 || idx >= ORDER_STAGES.length - 1) return order;
        return { ...order, stage: ORDER_STAGES[idx + 1] };
      });
      storage.saveOrders(next);
      return next;
    });
  };

  // Newsletter handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim().toLowerCase();
    if (!cleaned || !cleaned.includes('@')) return;
    if (subscribers.includes(cleaned)) {
      setNewsletterStatus('duplicate');
      return;
    }
    const next = [...subscribers, cleaned];
    setSubscribers(next);
    storage.saveSubscribers(next);
    setNewsletterEmail('');
    setNewsletterStatus('success');
  };

  const handleQuickCategorySelect = (oilName: string) => {
    setSelectedCategory('All');
    setSearchQuery(oilName);
    const el = document.getElementById('oils');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F3E8] text-[#14261C]">
      {/* Top Navigation */}
      <Navbar
        cartCount={totalCartItems}
        cartBounceKey={cartBounceKey}
        wishlistCount={wishlist.length}
        isLoggedIn={Boolean(currentAccount)}
        customerName={currentAccount?.name}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenTracking={() => setTrackingState({ open: true, orderId: orders[0]?.id || 'SGF-2026-1042' })}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      {/* Non-intrusive Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-50 px-5 py-3 bg-[#183D2B] text-[#F8F3E8] border border-[#D9A441]/40 shadow-xl text-xs font-medium flex items-center gap-2.5"
          >
            <Check className="w-4 h-4 text-[#D9A441]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {/* A. PREMIUM HERO SECTION */}
        <section
          ref={heroRef}
          className="relative bg-[#183D2B] text-[#F8F3E8] overflow-hidden border-b border-[#D9A441]/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24 min-h-[82vh] grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            {/* Hero Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-7 z-10"
            >
              <p className="text-xs tracking-[0.22em] uppercase text-[#D9A441] font-medium">
                Heritage Wood-Pressed · Single Origin
              </p>

              <h1 className="font-serif text-[clamp(2.6rem,4.8vw,4.35rem)] font-semibold leading-[1.06] tracking-tight text-[#F8F3E8] max-w-xl">
                Nature&rsquo;s Purity, Bottled with Love.
              </h1>

              <p className="text-base sm:text-lg text-[#F8F3E8]/82 leading-relaxed max-w-lg">
                Discover the goodness of pure, natural oils crafted with care for a healthier tomorrow.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#oils"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[46px] bg-[#D9A441] text-[#14261C] text-sm font-semibold tracking-wide hover:bg-[#c89433] transition-colors whitespace-nowrap"
                >
                  <span>Explore Our Oils</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#story"
                  className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[46px] border border-[#F8F3E8]/35 text-[#F8F3E8] text-sm font-medium hover:border-[#D9A441] hover:text-[#D9A441] transition-colors whitespace-nowrap"
                >
                  <span>Discover Our Story</span>
                </a>
              </div>
            </motion.div>

            {/* Hero Botanical Composition with Subtle Parallax */}
            <motion.div
              style={{ y: heroVisualY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <HeroOilComposition />
            </motion.div>
          </div>
        </section>

        {/* B. BRAND TRUST SECTION */}
        <section
          aria-label="Brand Trust Commitments"
          className="bg-[#F8F3E8] border-b border-[#183D2B]/12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#183D2B]/12">
            {[
              {
                icon: Leaf,
                title: '100% Natural Ingredients',
                desc: 'Single-origin heirloom seeds harvested without synthetic pesticides.',
              },
              {
                icon: ShieldCheck,
                title: 'Quality Assured',
                desc: 'Every batch lab-verified for zero adulteration or chemical solvents.',
              },
              {
                icon: Droplets,
                title: 'Carefully Crafted',
                desc: 'Slow wood-pressed below 38°C to protect native nutrients and aroma.',
              },
              {
                icon: Award,
                title: 'Pure & Authentic',
                desc: 'Unrefined muslin filtration straight from heritage mills to glass.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="py-5 sm:py-2 sm:px-6 first:pl-0 last:pr-0 flex items-start gap-3.5"
              >
                <item.icon className="w-5 h-5 text-[#795438] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#183D2B]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#4D5E53] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* C. FEATURED PRODUCTS & CATALOG SECTION */}
        <section id="oils" className="py-20 sm:py-24 bg-[#F8F3E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#795438] font-medium mb-2">
                  The Cold-Pressed Collection
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#183D2B] leading-tight">
                  Pure Oils for Every Kitchen Ritual
                </h2>
              </div>
              <p className="text-sm text-[#4D5E53] max-w-md leading-relaxed">
                Available in 500ml, 1L apothecary glass bottles, and 5L family tins. Every bottle carries a traceable harvest batch code.
              </p>
            </div>

            {/* Interactive Search, Filter & Sort Toolbar */}
            <div className="mb-10 pb-6 border-b border-[#183D2B]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Category Segmented Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Filter oils by category"
              >
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#183D2B] text-[#F8F3E8]'
                          : 'bg-[#EDE4D1]/75 text-[#183D2B] hover:bg-[#EDE4D1]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-[#795438] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search oils or notes..."
                    aria-label="Search oils"
                    className="w-full pl-9 pr-3.5 py-2 bg-[#FDFBF7] border border-[#183D2B]/18 text-xs text-[#183D2B] placeholder:text-[#795438]/70 focus:outline-none focus:border-[#183D2B]"
                  />
                </div>

                <div className="inline-flex items-center gap-2 bg-[#FDFBF7] border border-[#183D2B]/18 px-3 py-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#795438] shrink-0" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort oils"
                    className="bg-transparent text-xs font-medium text-[#183D2B] focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Product Grid or Empty State */}
            {visibleProducts.length === 0 ? (
              <div className="py-16 px-6 bg-[#FDFBF7] border border-[#183D2B]/12 text-center">
                <h3 className="font-serif text-2xl font-semibold text-[#183D2B]">
                  No oils match your current filter
                </h3>
                <p className="mt-2 text-sm text-[#4D5E53]">
                  Reset your search or browse all cold-pressed harvests.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-5 px-5 py-2.5 bg-[#183D2B] text-[#F8F3E8] text-xs font-medium hover:bg-[#0F291C] transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
                {visibleProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={(id, size) => handleAddToCart(id, size, 1)}
                    onQuickView={(prod, size) =>
                      setQuickViewTarget({ product: prod, size })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* D. OUR STORY SECTION */}
        <section id="story" className="bg-[#FDFBF7] border-y border-[#183D2B]/12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
            <div className="w-full h-full">
              <StoryKolhuVisual />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="p-8 sm:p-14 lg:p-20 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs tracking-[0.2em] uppercase text-[#795438] font-medium">
                Our Heritage Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#183D2B] leading-[1.1]">
                Rooted in Nature. Driven by Purity.
              </h2>
              <p className="text-base text-[#4D5E53] leading-relaxed">
                At Sagrahlay Foundation, we believe cooking oil should never be stripped of its soul by high-heat refining or industrial solvents. We partner directly with smallholder farming families across Rajasthan, Gujarat, Kerala, and Tamil Nadu to source single-origin heirloom seeds.
              </p>
              <p className="text-base text-[#4D5E53] leading-relaxed">
                Each harvest is sun-cured on clean clay floors and gently crushed in traditional slow-turning wooden presses below 38°C. Resting naturally in steel vats before hand-bottling in glass preserves the delicate golden lipids, fat-soluble vitamins, and authentic aroma nature intended.
              </p>

              <div className="pt-4 grid grid-cols-3 gap-6 border-t border-[#183D2B]/12">
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-[#183D2B]">
                    &lt; 38°C
                  </span>
                  <span className="text-xs text-[#795438]">Press Temperature</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-[#183D2B]">
                    100%
                  </span>
                  <span className="text-xs text-[#795438]">Unrefined First Press</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-[#183D2B]">
                    0%
                  </span>
                  <span className="text-xs text-[#795438]">Solvents or Bleaching</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* E. WHY CHOOSE US SECTION */}
        <section id="why-us" className="py-20 sm:py-24 bg-[#F8F3E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mb-14">
              <p className="text-xs tracking-[0.2em] uppercase text-[#795438] font-medium mb-2">
                The Sagrahlay Standard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#183D2B]">
                Why Families &amp; Chefs Trust Our Mill
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  num: '01.',
                  title: 'Carefully Selected Ingredients',
                  body: 'Every seed lot is moisture-tested, hand-winnowed, and sourced directly from regenerative regional harvests.',
                },
                {
                  num: '02.',
                  title: 'Quality-Focused Production',
                  body: 'Small-batch wood pressing with zero chemical deodorizers, preserving native polyphenols and natural shelf stability.',
                },
                {
                  num: '03.',
                  title: 'Authentic Taste',
                  body: 'Vibrant, aromatic oils that elevate humble lentils, crisp sautéing, and wholesome baking without greasy heaviness.',
                },
                {
                  num: '04.',
                  title: 'Customer Satisfaction',
                  body: 'Glass-safe insulated packaging, transparent batch traceability, and responsive human care for every bottle delivered.',
                },
              ].map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="pt-6 border-t border-[#183D2B]/20 space-y-3"
                >
                  <span className="font-serif text-xl font-semibold tabular-nums text-[#D9A441]">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#183D2B]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4D5E53] leading-relaxed">
                    {pillar.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* F. PRODUCT SHOWCASE BANNER */}
        <section className="bg-[#183D2B] text-[#F8F3E8] border-y border-[#D9A441]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D9A441] font-medium">
                Harvested Fresh · Bottled in Glass
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] max-w-xl">
                Bring Home the Goodness of Nature.
              </h2>
              <p className="text-base text-[#F8F3E8]/80 max-w-lg leading-relaxed">
                Upgrade your daily pantry with single-origin Mustard, Groundnut, Sesame, Coconut, and Sunflower oils—delivered fresh from our press.
              </p>
              <div className="pt-2">
                <a
                  href="#oils"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D9A441] text-[#14261C] text-sm font-semibold hover:bg-[#c89433] transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#D9A441]/30 shadow-2xl">
                <ProductOilVisual type="mustard" />
              </div>
            </div>
          </div>
        </section>

        {/* G. CUSTOMER TESTIMONIALS SLIDER */}
        <section className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#183D2B]/12">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#795438] font-medium mb-3">
              Voices from Our Community
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#183D2B] mb-10">
              Trusted Across Thousands of Kitchens
            </h2>

            <div className="relative bg-[#F8F3E8] border border-[#183D2B]/12 p-8 sm:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-center gap-1" aria-label={`${activeTestimonial.rating} out of 5 stars`}>
                    {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#D9A441] text-[#D9A441]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="font-serif text-2xl sm:text-3xl italic text-[#183D2B] leading-snug max-w-2xl mx-auto">
                    &ldquo;{activeTestimonial.quote}&rdquo;
                  </blockquote>

                  <div className="text-xs text-[#795438] space-y-1">
                    <p className="font-semibold text-sm text-[#183D2B]">
                      {activeTestimonial.name}
                    </p>
                    <p>
                      {activeTestimonial.role} · {activeTestimonial.location} ·{' '}
                      <span>{activeTestimonial.oilPurchased}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="mt-8 pt-6 border-t border-[#183D2B]/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx(
                      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 flex items-center justify-center border border-[#183D2B]/20 text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F8F3E8] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTestimonialIdx(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-2 transition-all cursor-pointer ${
                        idx === testimonialIdx
                          ? 'w-7 bg-[#183D2B]'
                          : 'w-2 bg-[#183D2B]/25 hover:bg-[#183D2B]/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 flex items-center justify-center border border-[#183D2B]/20 text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F8F3E8] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* H. NEWSLETTER SECTION */}
        <section className="py-20 bg-[#EDE4D1]/65">
          <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#795438] font-medium">
              Seasonal Harvest Dispatches
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#183D2B]">
              Stay Connected with Nature.
            </h2>
            <p className="text-sm sm:text-base text-[#4D5E53] max-w-lg mx-auto leading-relaxed">
              Receive notes on fresh oil pressings, heirloom seed harvests, and wholesome traditional recipes.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-6 flex flex-col sm:flex-row max-w-md mx-auto gap-2.5"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                }}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="flex-1 px-4 py-3 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] placeholder:text-[#795438]/70 focus:outline-none focus:border-[#183D2B]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#183D2B] text-[#F8F3E8] text-sm font-medium hover:bg-[#0F291C] transition-colors cursor-pointer whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>

            {newsletterStatus === 'success' && (
              <p className="text-xs font-medium text-[#183D2B]">
                Thank you for joining Sagrahlay Foundation&rsquo;s harvest journal.
              </p>
            )}
            {newsletterStatus === 'duplicate' && (
              <p className="text-xs font-medium text-[#795438]">
                This email is already subscribed to our harvest dispatches.
              </p>
            )}
          </div>
        </section>
      </main>

      {/* I. PREMIUM FOOTER */}
      <footer className="bg-[#0F291C] text-[#F8F3E8] border-t border-[#D9A441]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#F8F3E8]">
              Sagrahlay Foundation
            </h2>
            <p className="text-sm text-[#F8F3E8]/72 leading-relaxed max-w-sm">
              Preserving traditional wood-pressed oil craftsmanship, farmer livelihoods, and unrefined botanical wellness for modern kitchens.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-[#D9A441]">
              <a href="#top" className="hover:underline underline-offset-4">
                Instagram
              </a>
              <span aria-hidden="true" className="text-[#F8F3E8]/30">·</span>
              <a href="#top" className="hover:underline underline-offset-4">
                Journal
              </a>
              <span aria-hidden="true" className="text-[#F8F3E8]/30">·</span>
              <a href="#top" className="hover:underline underline-offset-4">
                YouTube
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#D9A441] font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3E8]/75">
              <li>
                <a href="#oils" className="hover:text-[#F8F3E8] transition-colors">
                  Explore Oils
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F8F3E8] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#F8F3E8] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setTrackingState({ open: true, orderId: orders[0]?.id || 'SGF-2026-1042' })}
                  className="hover:text-[#F8F3E8] transition-colors cursor-pointer"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsAccountOpen(true)}
                  className="hover:text-[#F8F3E8] transition-colors cursor-pointer"
                >
                  Customer Account
                </button>
              </li>
            </ul>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#D9A441] font-semibold">
              Shop Oils
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3E8]/75">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => handleQuickCategorySelect(p.name)}
                    className="hover:text-[#F8F3E8] transition-colors cursor-pointer"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#D9A441] font-semibold">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F3E8]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                <span>24 Heritage Mill Road, C-Scheme, Jaipur 302001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span className="tabular-nums">+91 141 284 0920</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span>care@sagrahlay.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[#F8F3E8]/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F3E8]/60">
            <p>© {new Date().getFullYear()} Sagrahlay Foundation. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-[#F8F3E8] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-[#F8F3E8] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('refund')}
                className="hover:text-[#F8F3E8] transition-colors cursor-pointer"
              >
                Return &amp; Refund Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* E-Commerce Modals & Drawers */}
      <ProductDetailModal
        product={quickViewTarget?.product || null}
        initialSize={quickViewTarget?.size || '1L'}
        isWishlisted={
          quickViewTarget ? wishlist.includes(quickViewTarget.product.id) : false
        }
        onClose={() => setQuickViewTarget(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistIds={wishlist}
        products={PRODUCTS}
        onClose={() => setIsWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToCart={(productId, size) => {
          handleAddToCart(productId, size, 1);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        products={PRODUCTS}
        currentAccount={currentAccount}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      <AccountModal
        isOpen={isAccountOpen}
        currentAccount={currentAccount}
        orders={orders}
        isDetectingLocation={isDetectingLocation}
        onClose={() => setIsAccountOpen(false)}
        onMobileLogin={handleMobileLogin}
        onUpdateProfile={handleUpdateProfile}
        onDetectLocation={() => {
          if (currentAccount) void runLocationDetectionForPhone(currentAccount.phone);
        }}
        onUpdateManualLocation={handleUpdateManualLocation}
        onLogout={handleLogout}
        onTrackOrder={(orderId) => {
          setIsAccountOpen(false);
          setTrackingState({ open: true, orderId });
        }}
      />

      <OrderTrackingModal
        isOpen={trackingState.open}
        orders={orders}
        initialOrderId={trackingState.orderId}
        onClose={() => setTrackingState({ open: false, orderId: null })}
        onAdvanceStage={handleAdvanceOrderStage}
      />

      <PolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
