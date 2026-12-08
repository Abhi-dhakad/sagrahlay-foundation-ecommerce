import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Eye, Star, Leaf, Check, ShoppingBag } from 'lucide-react';
import { OilSize, Product } from '../types/store';
import { ProductOilVisual } from './BotanicalArtwork';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, size: OilSize) => void;
  onQuickView: (product: Product, selectedSize: OilSize) => void;
  index: number;
}

const SIZES: OilSize[] = ['500ml', '1L', '5L'];

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  index,
}) => {
  const [selectedSize, setSelectedSize] = useState<OilSize>('500ml');
  const [justAdded, setJustAdded] = useState(false);

  const currentVariant = product.sizes[selectedSize];
  const discountPct = Math.round(
    ((currentVariant.compareAt - currentVariant.price) / currentVariant.compareAt) * 100
  );

  const handleAdd = () => {
    onAddToCart(product.id, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-[#FDFBF7] border border-[#183D2B]/14 rounded-xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A441]/70 hover:shadow-xl hover:shadow-[#183D2B]/10"
    >
      {/* Compact Image Area */}
      <div className="relative h-44 w-full overflow-hidden bg-[#EFE6D4]">
        <button
          type="button"
          onClick={() => onQuickView(product, selectedSize)}
          aria-label={`View details for ${product.name}`}
          className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#183D2B]"
        >
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-110">
            <ProductOilVisual type={product.visualType} compact />
          </div>
        </button>

        {/* Top-left subtle discount tag */}
        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#795438] text-[#F8F3E8] text-[10px] font-semibold tracking-wide rounded-sm tabular-nums pointer-events-none">
          {discountPct}% OFF
        </span>

        {/* Top-right circular Wishlist toggle */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center bg-[#FDFBF7]/92 border border-[#183D2B]/12 text-[#183D2B] shadow-xs hover:bg-[#183D2B] hover:text-[#F8F3E8] hover:scale-105 transition-all cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isWishlisted ? 'fill-[#D9A441] text-[#D9A441]' : ''
            }`}
          />
        </button>

        {/* Bottom-left Rating chip */}
        <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 bg-[#183D2B] text-[#F8F3E8] text-[11px] font-semibold rounded-sm tabular-nums pointer-events-none">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="w-2.5 h-2.5 fill-[#D9A441] text-[#D9A441]" aria-hidden="true" />
        </div>

        {/* Hover Quick View Reveal */}
        <button
          type="button"
          onClick={() => onQuickView(product, selectedSize)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 bg-[#F8F3E8]/95 text-[#183D2B] border border-[#183D2B]/15 text-[11px] font-medium rounded-sm shadow-sm opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250 hover:bg-[#183D2B] hover:text-[#F8F3E8] cursor-pointer"
        >
          <Eye className="w-3 h-3" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Compact Body */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <h3 className="font-serif text-lg font-semibold text-[#183D2B] leading-tight truncate">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedSize)}
              className="text-left hover:text-[#795438] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
          <p className="mt-1 text-[11px] text-[#4D5E53] leading-snug line-clamp-1">
            {product.shortDescription}
          </p>

          {/* Compact Size Selector Row */}
          <div
            className="mt-2.5 flex items-center gap-1.5"
            role="group"
            aria-label={`Select size for ${product.name}`}
          >
            {SIZES.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded-sm border transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#183D2B] bg-[#183D2B]/8 text-[#183D2B] font-semibold'
                      : 'border-[#183D2B]/18 text-[#4D5E53] hover:border-[#183D2B]/45 hover:text-[#183D2B]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price + Action Button Row */}
        <div className="space-y-2.5 pt-2 border-t border-[#183D2B]/8">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tabular-nums text-[#183D2B]">
                ₹{currentVariant.price.toLocaleString('en-IN')}
              </span>
              <span className="mt-0.5 text-[11px] line-through tabular-nums text-[#795438]/70">
                ₹{currentVariant.compareAt.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 min-h-[34px] bg-[#183D2B] text-[#F8F3E8] text-xs font-semibold rounded-md transition-all duration-200 hover:bg-[#D9A441] hover:text-[#14261C] hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>

          {/* Clean Farm Fresh / Cold-Pressed Bottom Note */}
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#183D2B]/80">
            <Leaf className="w-3 h-3 text-[#183D2B] shrink-0" aria-hidden="true" />
            <span className="truncate">Cold-Pressed Fresh · {product.origin}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
