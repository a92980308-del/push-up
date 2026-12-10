import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { formatINR } from '../utils/whatsapp';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, moveWishlistToCart, navigate } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 min-h-[65vh]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#102341]/10 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
            Saved Favourites
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#102341] mt-1">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="text-xs font-semibold text-[#317FA8] hover:underline self-start sm:self-auto cursor-pointer"
        >
          Continue Browsing
        </button>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF5F8] via-white to-[#F0F8FD] border border-[#102341]/10 p-12 text-center space-y-4 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-full bg-white border border-[#F4C4D7] flex items-center justify-center mx-auto text-[#C75B87]">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            No Saved Pieces Yet
          </h2>
          <p className="text-sm text-[#42597A]">
            Tap the heart icon on any necklace, earring, ring, or bridal set to curate your personal collection.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
          >
            Explore Jewellery
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProducts.map((product) => {
            const price = product.discountPrice ?? product.price;
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-[#102341]/10 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="aspect-[4/3] bg-[#FFF5F8] overflow-hidden block w-full cursor-pointer"
                >
                  <JewelleryImage src={product.images[0]} alt={product.name} />
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#42597A]">
                      {product.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('product', { productId: product.id })}
                      className="font-serif text-xl font-semibold text-[#102341] text-left hover:text-[#317FA8] mt-1"
                    >
                      {product.name}
                    </button>
                    <p className="text-sm font-semibold text-[#102341] tabular-nums mt-2">
                      {formatINR(price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#102341]/8">
                    <button
                      type="button"
                      onClick={() => moveWishlistToCart(product.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="w-10 h-10 rounded-full border border-[#102341]/15 text-[#42597A] hover:text-[#B83B6B] hover:bg-[#FFF5F8] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
