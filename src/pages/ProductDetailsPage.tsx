import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Heart, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { formatINR } from '../utils/whatsapp';

export const ProductDetailsPage: React.FC = () => {
  const { route, navigate, addToCart, isInWishlist, toggleWishlist } = useStore();

  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === route.productId) || PRODUCTS[0];
  }, [route.productId]);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedColor(product.colors[0]?.name || '');
    setQuantity(1);
  }, [product]);

  const activeColor = product.colors.some((c) => c.name === selectedColor)
    ? selectedColor
    : product.colors[0]?.name || 'Signature Finish';

  const activePrice = product.discountPrice ?? product.price;
  const hasDiscount = typeof product.discountPrice === 'number' && product.discountPrice < product.price;
  const wishlisted = isInWishlist(product.id);

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.collections.some((c) => product.collections.includes(c)))
    ).slice(0, 3);
  }, [product]);

  const handleBuyNow = () => {
    addToCart(product.id, activeColor, quantity);
    navigate('checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <div className="flex items-center gap-2 text-xs text-[#42597A]">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-1.5 font-medium text-[#102341] hover:text-[#317FA8] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="text-[#102341] font-medium truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Image Gallery */}
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-[#FFF5F8] border border-[#102341]/10 shadow-sm">
            <JewelleryImage
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-img-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImageIdx === idx
                      ? 'border-[#102341]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <JewelleryImage src={img} alt={`${product.name} angle ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3 border-b border-[#102341]/10 pb-6">
            <div className="flex items-center gap-3 text-xs">
              <span className="uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
                {product.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className={product.inStock ? 'text-[#102341] font-medium' : 'text-[#C75B87] font-medium'}>
                {product.inStock ? 'Ready to Ship' : 'Crafted to Order (48 hrs)'}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341]">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 tabular-nums pt-1">
              <span className="text-2xl font-semibold text-[#102341]">
                {formatINR(activePrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-[#7286A3] line-through">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-xs font-semibold text-[#C75B87]">
                    Save {formatINR(product.price - activePrice)}
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-[#42597A] leading-relaxed pt-2">
              {product.description}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#102341]">
              Available Colour / Finish: <span className="font-normal text-[#42597A]">{activeColor}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => {
                const selected = c.name === activeColor;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#102341] bg-[#FFF5F8] text-[#102341] font-semibold'
                        : 'border-[#102341]/15 text-[#42597A] hover:border-[#102341]/40'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: c.swatchHex }}
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#102341]">Material Details</p>
            <p className="text-xs text-[#42597A] leading-relaxed">{product.material}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-full border border-[#102341]/20 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-11 flex items-center justify-center text-[#102341]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-11 flex items-center justify-center text-[#102341]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, activeColor, quantity)}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 min-w-[140px] py-3.5 px-6 rounded-full bg-[#FCE7EF] border border-[#E7A2BC] text-[#102341] text-xs sm:text-sm font-semibold hover:bg-[#F7D3E1] transition-colors cursor-pointer"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                wishlisted
                  ? 'bg-[#FCE7EF] border-[#E7A2BC] text-[#B83B6B]'
                  : 'border-[#102341]/20 text-[#102341] hover:bg-[#FFF5F8]'
              }`}
            >
              <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="rounded-2xl bg-[#F0F8FD]/70 border border-[#102341]/10 p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold text-[#102341]">
              Product Specifications
            </h2>
            <dl className="divide-y divide-[#102341]/8 text-xs">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="py-2 flex items-center justify-between gap-4">
                  <dt className="text-[#42597A]">{spec.label}</dt>
                  <dd className="font-semibold text-[#102341] text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FFF5F8]/70 border border-[#102341]/8 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#102341]">
                <Truck className="w-4 h-4 text-[#317FA8]" />
                <span>Delivery Information</span>
              </div>
              <p className="text-xs text-[#42597A] leading-relaxed">{product.deliveryInfo}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFF5F8]/70 border border-[#102341]/8 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#102341]">
                <RotateCcw className="w-4 h-4 text-[#C75B87]" />
                <span>Return & Exchange Policy</span>
              </div>
              <p className="text-xs text-[#42597A] leading-relaxed">{product.returnPolicy}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#42597A]">
            <ShieldCheck className="w-4 h-4 text-[#317FA8] shrink-0" />
            <span>Skin-safe certified finishing · Packed in keepsake pastel velvet box</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="pt-8 border-t border-[#102341]/10 space-y-6">
        <h2 className="font-serif text-3xl font-semibold text-[#102341]">
          You May Also Adore
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
};
