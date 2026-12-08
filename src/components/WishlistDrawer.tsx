import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { OilSize, Product } from '../types/store';
import { ProductOilVisual } from './BotanicalArtwork';

interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistIds: string[];
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToCart: (productId: string, size: OilSize) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  wishlistIds,
  products,
  onClose,
  onRemove,
  onMoveToCart,
}) => {
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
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
            <div className="px-6 py-5 border-b border-[#183D2B]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#D9A441] fill-[#D9A441]" />
                <h2 className="font-serif text-2xl font-semibold text-[#183D2B]">Saved Wishlist</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="w-10 h-10 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#EDE4D1] text-[#183D2B] mb-4">
                    <Heart className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#183D2B]">
                    No saved oils yet
                  </h3>
                  <p className="mt-2 text-sm text-[#4D5E53] max-w-xs">
                    Tap the heart icon on any bottle to curate your personal botanical pantry list.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#183D2B]/12">
                  {savedProducts.map((product) => (
                    <li key={product.id} className="py-4 flex gap-4">
                      <div className="w-20 h-20 shrink-0 bg-[#EFE6D4] border border-[#183D2B]/10 overflow-hidden">
                        <ProductOilVisual type={product.visualType} compact />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-lg font-semibold text-[#183D2B]">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#795438]">
                              1L · <span className="tabular-nums font-semibold">₹{product.sizes['1L'].price.toLocaleString('en-IN')}</span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="p-1.5 text-[#795438] hover:text-[#183D2B] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onMoveToCart(product.id, '1L')}
                          className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#183D2B] text-[#F8F3E8] text-xs font-medium hover:bg-[#0F291C] transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-[#D9A441]" />
                          <span>Move 1L to Cart</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
