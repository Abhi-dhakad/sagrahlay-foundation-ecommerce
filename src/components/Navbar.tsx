import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  cartBounceKey: number;
  wishlistCount: number;
  isLoggedIn: boolean;
  customerName?: string;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenTracking: () => void;
  onOpenAccount: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartBounceKey,
  wishlistCount,
  isLoggedIn,
  customerName,
  onOpenCart,
  onOpenWishlist,
  onOpenTracking,
  onOpenAccount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F3E8]/92 backdrop-blur-md border-b border-[#183D2B]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#183D2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D2B]"
        >
          Sagrahlay Foundation
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#183D2B]/80"
        >
          <a
            href="#oils"
            className="hover:text-[#183D2B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Oils
          </a>
          <a
            href="#story"
            className="hover:text-[#183D2B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Our Story
          </a>
          <button
            type="button"
            onClick={onOpenWishlist}
            className="hover:text-[#183D2B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
          </button>
          <button
            type="button"
            onClick={onOpenTracking}
            className="hover:text-[#183D2B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            className="hover:text-[#183D2B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isLoggedIn
              ? customerName && customerName !== 'Sagrahlay Member'
                ? `Profile · ${customerName.split(' ')[0]}`
                : 'Profile'
              : 'Sign In'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action (Animated Cart Trigger) + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-[#183D2B] text-[#F8F3E8] text-xs font-medium tracking-wide rounded-sm hover:bg-[#0F291C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D2B]"
          >
            <motion.span
              key={cartBounceKey}
              initial={{ scale: 1 }}
              animate={cartBounceKey > 0 ? { scale: [1, 1.32, 0.94, 1], rotate: [0, -10, 8, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center"
            >
              <ShoppingBag className="w-4 h-4 text-[#D9A441]" aria-hidden="true" />
            </motion.span>
            <span className="tabular-nums">Cart ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#183D2B] hover:bg-[#183D2B]/8 rounded-sm transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-[#183D2B]/12 bg-[#F8F3E8] px-4 py-4 flex flex-col gap-1"
          >
            <a
              href="#oils"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-sm font-medium text-[#183D2B] hover:bg-[#EDE4D1]/60 rounded-sm"
            >
              Explore Oils
            </a>
            <a
              href="#story"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-sm font-medium text-[#183D2B] hover:bg-[#EDE4D1]/60 rounded-sm"
            >
              Our Story
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-sm font-medium text-[#183D2B] hover:bg-[#EDE4D1]/60 rounded-sm"
            >
              Why Choose Us
            </a>
            <button
              type="button"
              onClick={() => handleMobileAction(onOpenWishlist)}
              className="px-3 py-3 text-left text-sm font-medium text-[#183D2B] hover:bg-[#EDE4D1]/60 rounded-sm cursor-pointer"
            >
              Wishlist ({wishlistCount})
            </button>
            <button
              type="button"
              onClick={() => handleMobileAction(onOpenTracking)}
              className="px-3 py-3 text-left text-sm font-medium text-[#183D2B] hover:bg-[#EDE4D1]/60 rounded-sm cursor-pointer"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => handleMobileAction(onOpenAccount)}
              className="px-3 py-3 text-left text-sm font-medium text-[#183D2B] hover:bg-[#EDE4D1]/60 rounded-sm cursor-pointer"
            >
              {isLoggedIn ? 'My Profile & Orders' : 'Sign In'}
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
