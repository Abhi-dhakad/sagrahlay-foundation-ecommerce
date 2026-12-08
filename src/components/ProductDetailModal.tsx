import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Star, Minus, Plus, Check, ShieldCheck } from 'lucide-react';
import { OilSize, Product } from '../types/store';
import { ProductOilVisual } from './BotanicalArtwork';

interface ProductDetailModalProps {
  product: Product | null;
  initialSize: OilSize;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, size: OilSize, quantity: number) => void;
  onBuyNow: (productId: string, size: OilSize, quantity: number) => void;
}

const SIZES: OilSize[] = ['500ml', '1L', '5L'];

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialSize,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}) => {
  const [size, setSize] = useState<OilSize>(initialSize);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSize(initialSize);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product, initialSize]);

  if (!product) return null;

  const variant = product.sizes[size];

  const handleAdd = () => {
    onAddToCart(product.id, size, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F291C]/65 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdp-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#F8F3E8] border border-[#183D2B]/15 shadow-2xl overflow-hidden my-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#F8F3E8] border border-[#183D2B]/15 text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F8F3E8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
            {/* Left Gallery & Technical Spec Column */}
            <div className="bg-[#EFE6D4] flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ProductOilVisual type={product.visualType} />
              </div>

              <div className="p-6 border-t border-[#183D2B]/10 bg-[#F2EBD9] space-y-2.5 text-xs text-[#4D5E53]">
                <div className="flex justify-between gap-4">
                  <span className="font-medium text-[#795438]">Botanical Source</span>
                  <span className="italic text-[#183D2B]">{product.botanicalName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-medium text-[#795438]">Extraction</span>
                  <span className="text-[#183D2B] text-right">{product.extractionMethod}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-medium text-[#795438]">Smoke Point</span>
                  <span className="tabular-nums text-[#183D2B]">{product.smokePoint}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-medium text-[#795438]">Aroma Profile</span>
                  <span className="text-[#183D2B] text-right">{product.aromaNotes}</span>
                </div>
              </div>
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#FDFBF7]">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#795438] uppercase tracking-wider font-medium mb-2">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.availabilityNote}</span>
                </div>

                <h2 id="pdp-title" className="font-serif text-3xl sm:text-4xl font-semibold text-[#183D2B]">
                  {product.name}
                </h2>

                <div className="mt-2 flex items-center gap-3 text-sm text-[#4D5E53]">
                  <span className="inline-flex items-center gap-1 text-[#D9A441] font-semibold">
                    <Star className="w-4 h-4 fill-[#D9A441]" />
                    <span className="tabular-nums text-[#183D2B]">{product.rating.toFixed(1)}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{product.reviewCount} verified reviews</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-xs text-[#795438]">{variant.sku}</span>
                </div>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-3xl font-semibold tabular-nums text-[#183D2B]">
                    ₹{(variant.price * quantity).toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-[#795438]">{variant.weightLabel}</span>
                </div>

                <p className="mt-4 text-sm text-[#4D5E53] leading-relaxed">
                  {product.fullDescription}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#183D2B]/85">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Variant & Quantity Controls */}
              <div className="space-y-4 pt-5 border-t border-[#183D2B]/12">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs font-medium text-[#795438] mb-1.5">Bottle Size</span>
                    <div className="inline-flex p-1 bg-[#F2EBD9] gap-1">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSize(s)}
                          className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            size === s
                              ? 'bg-[#183D2B] text-[#F8F3E8]'
                              : 'text-[#183D2B]/75 hover:text-[#183D2B]'
                          }`}
                        >
                          {s} · ₹{product.sizes[s].price.toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#795438] mb-1.5">Quantity</span>
                    <div className="inline-flex items-center border border-[#183D2B]/20 bg-[#F8F3E8]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#183D2B]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 py-3 px-5 min-h-[44px] bg-[#183D2B] text-[#F8F3E8] text-sm font-medium hover:bg-[#0F291C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {addedFeedback ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(product.id, size, quantity)}
                    className="flex-1 py-3 px-5 min-h-[44px] bg-[#D9A441] text-[#14261C] text-sm font-semibold hover:bg-[#c89433] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    className="w-11 h-11 flex items-center justify-center border border-[#183D2B]/20 text-[#183D2B] hover:border-[#183D2B] transition-colors shrink-0 cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#D9A441] text-[#D9A441]' : ''}`} />
                  </button>
                </div>

                <p className="flex items-center gap-2 text-xs text-[#4D5E53]">
                  <ShieldCheck className="w-4 h-4 text-[#183D2B] shrink-0" />
                  <span>Complimentary insulated shipping on orders above ₹999 · Batch-verified purity.</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
