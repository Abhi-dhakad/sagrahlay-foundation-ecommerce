import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, OilSize, Product } from '../types/store';
import { ProductOilVisual } from './BotanicalArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: OilSize, delta: number) => void;
  onRemoveItem: (productId: string, size: OilSize) => void;
  onProceedToCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 999;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const enrichedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitPrice = product.sizes[item.size].price;
      return { ...item, product, unitPrice, lineTotal: unitPrice * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F291C]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#F8F3E8] h-full flex flex-col border-l border-[#183D2B]/15 shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#183D2B]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#183D2B]" />
                <h2 className="font-serif text-2xl font-semibold text-[#183D2B]">
                  Your Pantry Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="w-10 h-10 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {enrichedItems.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F2EBD9] border-b border-[#183D2B]/10">
                <p className="text-xs text-[#183D2B] font-medium mb-2">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary insulated shipping unlocked.'
                    : `Add ₹${remainingForFreeShipping.toLocaleString('en-IN')} more for complimentary shipping.`}
                </p>
                <div className="h-1.5 w-full bg-[#183D2B]/12 overflow-hidden">
                  <div
                    className="h-full bg-[#D9A441] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {enrichedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#EDE4D1] text-[#183D2B] mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#183D2B]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 text-sm text-[#4D5E53] max-w-xs">
                    Explore our single-origin wood-pressed oils to nourish your daily kitchen.
                  </p>
                  <a
                    href="#oils"
                    onClick={onClose}
                    className="mt-6 px-6 py-3 bg-[#183D2B] text-[#F8F3E8] text-xs font-medium tracking-wide hover:bg-[#0F291C] transition-colors"
                  >
                    Browse Our Oils
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[#183D2B]/12">
                  {enrichedItems.map((item) => (
                    <li key={`${item.productId}-${item.size}`} className="py-4 flex gap-4">
                      <div className="w-20 h-20 shrink-0 bg-[#EFE6D4] overflow-hidden border border-[#183D2B]/10">
                        <ProductOilVisual type={item.product.visualType} compact />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-lg font-semibold text-[#183D2B] truncate">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-[#795438]">{item.size} · ₹{item.unitPrice.toLocaleString('en-IN')} each</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.size)}
                            aria-label={`Remove ${item.product.name} (${item.size})`}
                            className="p-1.5 text-[#795438] hover:text-[#183D2B] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#183D2B]/20 bg-[#FDFBF7]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.productId, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#183D2B]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.productId, item.size, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold tabular-nums text-[#183D2B]">
                            ₹{item.lineTotal.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {enrichedItems.length > 0 && (
              <div className="px-6 py-5 bg-[#FDFBF7] border-t border-[#183D2B]/12 space-y-3">
                <div className="flex justify-between text-sm text-[#4D5E53]">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#183D2B]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-[#4D5E53]">
                  <span>Shipping</span>
                  <span className="tabular-nums font-medium text-[#183D2B]">
                    {shippingFee === 0 ? 'Complimentary' : `₹${shippingFee.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#183D2B]/10 flex justify-between text-base font-semibold text-[#183D2B]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">₹{(subtotal + shippingFee).toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="w-full mt-2 py-3.5 px-6 bg-[#183D2B] text-[#F8F3E8] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#0F291C] transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A441]" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
