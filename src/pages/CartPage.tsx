import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { formatINR, FREE_SHIPPING_THRESHOLD } from '../utils/whatsapp';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartShipping,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 min-h-[65vh]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#102341]/10 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
            Shopping Bag
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#102341] mt-1">
            Your Selected Treasures
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="text-xs font-semibold text-[#317FA8] hover:underline self-start sm:self-auto cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF5F8] via-white to-[#F0F8FD] border border-[#102341]/10 p-12 text-center space-y-4 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-full bg-white border border-[#BBE0F4] flex items-center justify-center mx-auto text-[#317FA8]">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            Your Shopping Bag Is Empty
          </h2>
          <p className="text-sm text-[#42597A]">
            Add your favourite Asma Jewelery pieces to your bag and order effortlessly via WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;
              const unitPrice = product.discountPrice ?? product.price;
              return (
                <div
                  key={`${item.productId}-${item.selectedColor}`}
                  className="bg-white rounded-2xl border border-[#102341]/10 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center"
                >
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="w-24 h-24 rounded-xl overflow-hidden bg-[#FFF5F8] shrink-0 cursor-pointer"
                  >
                    <JewelleryImage src={product.images[0]} alt={product.name} />
                  </button>

                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#42597A]">
                      {product.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('product', { productId: product.id })}
                      className="font-serif text-xl font-semibold text-[#102341] text-left hover:text-[#317FA8]"
                    >
                      {product.name}
                    </button>
                    <p className="text-xs text-[#42597A]">Finish: {item.selectedColor}</p>
                    <p className="text-xs font-medium text-[#102341] tabular-nums">
                      Unit Price: {formatINR(unitPrice)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#102341]/8">
                    <div className="inline-flex items-center rounded-full border border-[#102341]/15 bg-[#F0F8FD]/50">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.selectedColor, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#102341]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.selectedColor, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#102341]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-base font-semibold text-[#102341] tabular-nums min-w-[80px] text-right">
                      {formatINR(unitPrice * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.selectedColor)}
                      aria-label={`Remove ${product.name}`}
                      className="p-2 rounded-full text-[#7286A3] hover:text-[#B83B6B] hover:bg-[#FFF5F8] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 bg-gradient-to-br from-[#FFF5F8] via-white to-[#F0F8FD] rounded-3xl border border-[#102341]/10 p-6 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-semibold text-[#102341]">
              Order Summary
            </h2>

            {remainingForFreeShipping > 0 ? (
              <p className="text-xs text-[#317FA8] bg-white rounded-xl p-3 border border-[#BBE0F4]">
                Add <strong className="tabular-nums">{formatINR(remainingForFreeShipping)}</strong> more for complimentary insured shipping.
              </p>
            ) : (
              <p className="text-xs text-[#102341] bg-white rounded-xl p-3 border border-[#F4C4D7]">
                Your order qualifies for complimentary insured shipping.
              </p>
            )}

            <dl className="space-y-3 text-sm border-b border-[#102341]/10 pb-4">
              <div className="flex justify-between">
                <dt className="text-[#42597A]">Subtotal</dt>
                <dd className="font-semibold text-[#102341] tabular-nums">
                  {formatINR(cartSubtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#42597A]">Shipping Charges</dt>
                <dd className="font-semibold text-[#102341] tabular-nums">
                  {cartShipping === 0 ? 'Free' : formatINR(cartShipping)}
                </dd>
              </div>
            </dl>

            <div className="flex justify-between items-baseline">
              <span className="font-serif text-xl font-semibold text-[#102341]">Total Amount</span>
              <span className="text-xl font-semibold text-[#102341] tabular-nums">
                {formatINR(cartTotal)}
              </span>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="w-full py-3 px-6 rounded-full bg-white border border-[#102341]/15 text-xs font-semibold text-[#102341] hover:bg-[#FFF5F8] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
