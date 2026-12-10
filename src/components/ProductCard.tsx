import React from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { formatINR } from '../utils/whatsapp';
import { JewelleryImage } from './JewelleryImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToCart, isInWishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const wishlisted = isInWishlist(product.id);
  const displayPrice = product.discountPrice ?? product.price;
  const hasDiscount = typeof product.discountPrice === 'number' && product.discountPrice < product.price;

  const statusTag = !product.inStock
    ? 'Made to Order'
    : product.isNewArrival
    ? 'New Arrival'
    : product.isBestSeller
    ? 'Best Seller'
    : null;

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#102341]/8 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(16,35,65,0.12)]">
      <div className="relative aspect-[4/3] w-full bg-[#FFF5F8] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102341]"
          aria-label={`View details for ${product.name}`}
        >
          <JewelleryImage
            src={product.images[0]}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              product.imageFocus || 'object-center'
            }`}
          />
        </button>

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 shadow-sm border ${
              wishlisted
                ? 'bg-[#FCE7EF] border-[#E7A2BC] text-[#B83B6B]'
                : 'bg-white/95 border-[#102341]/10 text-[#102341] hover:bg-[#FFF5F8]'
            }`}
          >
            <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-full bg-white/95 border border-[#102341]/10 text-[#102341] hover:bg-[#EEF8FD] flex items-center justify-center transition-colors duration-150 shadow-sm"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-center justify-between gap-2 text-xs text-[#42597A]">
          <span className="uppercase tracking-[0.08em] font-medium">{product.category}</span>
          {statusTag && <span className="text-[#C75B87] font-medium">{statusTag}</span>}
        </div>

        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="text-left focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-serif text-[19px] leading-snug font-semibold text-[#102341] line-clamp-2 group-hover:text-[#317FA8] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="text-xs text-[#42597A] line-clamp-1">{product.shortNote}</p>

        <div className="mt-auto pt-2 flex items-center justify-between gap-3 border-t border-[#102341]/8">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#102341]">
              {formatINR(displayPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-[#7286A3] line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#102341] text-white text-xs font-medium hover:bg-[#1B3258] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};
