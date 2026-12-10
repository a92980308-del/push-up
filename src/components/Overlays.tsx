import React, { useMemo, useState } from 'react';
import {
  Check,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/whatsapp';
import { JewelleryImage } from './JewelleryImage';

export const Overlays: React.FC = () => {
  const {
    navigate,
    cart,
    cartSubtotal,
    cartShipping,
    cartTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    isInWishlist,
    toggleWishlist,
    quickViewProduct,
    setQuickViewProduct,
    isSearchOpen,
    setIsSearchOpen,
    isAccountOpen,
    setIsAccountOpen,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    customerProfile,
    updateCustomerProfile,
    orderHistory,
    toastMessage,
  } = useStore();

  const [searchInput, setSearchInput] = useState('');
  const [quickViewColor, setQuickViewColor] = useState<string>('');
  const [quickViewQty, setQuickViewQty] = useState<number>(1);
  const [profileForm, setProfileForm] = useState(customerProfile);

  const searchResults = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.shortNote.toLowerCase().includes(q)
    );
  }, [searchInput]);

  const activeQuickColor =
    quickViewColor && quickViewProduct?.colors.some((c) => c.name === quickViewColor)
      ? quickViewColor
      : quickViewProduct?.colors[0]?.name || '';

  return (
    <>
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-medium shadow-lg"
        >
          <Check className="w-4 h-4 text-[#F4C4D7] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#102341]/35 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#102341]/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#102341]/10 bg-[#FFF5F8]">
              <Search className="w-5 h-5 text-[#42597A] shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search necklaces, bridal kundan, pearls, rings..."
                autoFocus
                className="w-full bg-transparent text-sm text-[#102341] placeholder-[#7286A3] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#102341] hover:bg-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[65vh] overflow-y-auto">
              <p className="text-xs font-medium uppercase tracking-wider text-[#7286A3] mb-3">
                {searchInput.trim() ? `Matches (${searchResults.length})` : 'Popular Pieces'}
              </p>

              {searchResults.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-serif text-lg text-[#102341]">No matching jewellery found</p>
                  <p className="text-xs text-[#42597A] mt-1">
                    Try searching for pearl, morganite, bridal, or filigree.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate('product', { productId: item.id })}
                      className="flex items-center gap-3 p-2.5 rounded-2xl border border-[#102341]/8 hover:bg-[#F0F8FD] transition-colors text-left cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#FFF5F8] shrink-0">
                        <JewelleryImage src={item.images[0]} alt={item.name} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-[#42597A]">
                          {item.category}
                        </p>
                        <p className="font-serif text-base font-semibold text-[#102341] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-[#102341] tabular-nums mt-0.5">
                          {formatINR(item.discountPrice ?? item.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#102341]/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-[#102341]/10 overflow-hidden grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] md:aspect-auto bg-[#FFF5F8] relative">
              <JewelleryImage
                src={quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-5 relative">
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FFF5F8] text-[#102341] flex items-center justify-center hover:bg-[#FBE4ED] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-3 pr-8">
                <p className="text-xs uppercase tracking-widest text-[#317FA8] font-medium">
                  {quickViewProduct.category}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102341]">
                  {quickViewProduct.name}
                </h2>
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-xl font-semibold text-[#102341]">
                    {formatINR(quickViewProduct.discountPrice ?? quickViewProduct.price)}
                  </span>
                  {quickViewProduct.discountPrice && (
                    <span className="text-sm text-[#7286A3] line-through">
                      {formatINR(quickViewProduct.price)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#42597A] leading-relaxed">
                  {quickViewProduct.description}
                </p>

                <div className="pt-2 space-y-2">
                  <span className="text-xs font-medium text-[#102341]">
                    Finish: <span className="text-[#42597A]">{activeQuickColor}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.colors.map((c) => {
                      const selected = c.name === activeQuickColor;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setQuickViewColor(c.name)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#102341] bg-[#FFF5F8] text-[#102341] font-medium'
                              : 'border-[#102341]/15 text-[#42597A] hover:border-[#102341]/40'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: c.swatchHex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <span className="text-xs font-medium text-[#102341]">Quantity</span>
                  <div className="inline-flex items-center rounded-full border border-[#102341]/15 bg-[#F0F8FD]/50">
                    <button
                      type="button"
                      onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-[#102341]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold tabular-nums">
                      {quickViewQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickViewQty((q) => q + 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#102341]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewProduct.id, activeQuickColor, quickViewQty);
                      setQuickViewQty(1);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 py-3 px-5 rounded-full bg-[#102341] text-white text-xs font-semibold tracking-wide hover:bg-[#1B3258] transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    aria-label="Toggle wishlist"
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      isInWishlist(quickViewProduct.id)
                        ? 'bg-[#FCE7EF] border-[#E7A2BC] text-[#B83B6B]'
                        : 'border-[#102341]/15 text-[#102341] hover:bg-[#FFF5F8]'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isInWishlist(quickViewProduct.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: quickViewProduct.id })}
                  className="text-xs font-medium text-[#317FA8] hover:underline py-1 cursor-pointer"
                >
                  View Full Specifications & Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#102341]/35 backdrop-blur-xs flex justify-end"
          onClick={() => setIsCartDrawerOpen(false)}
        >
          <aside
            className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#102341]/10"
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag Drawer"
          >
            <div className="px-6 py-4 border-b border-[#102341]/10 flex items-center justify-between bg-[#FFF5F8]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#102341]" />
                <h2 className="font-serif text-xl font-semibold text-[#102341]">Your Shopping Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(false)}
                aria-label="Close shopping bag"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#102341] hover:bg-[#EEF8FD] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FFF5F8] flex items-center justify-center text-[#C75B87]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-[#102341]">Your bag is empty</p>
                    <p className="text-xs text-[#42597A] mt-1">
                      Discover handcrafted necklaces, earrings, and bridal suites.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate('shop');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
                  >
                    Explore Jewellery
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const unitPrice = product.discountPrice ?? product.price;
                  return (
                    <div
                      key={`${item.productId}-${item.selectedColor}`}
                      className="flex gap-3.5 pb-4 border-b border-[#102341]/8"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#FFF5F8] shrink-0">
                        <JewelleryImage src={product.images[0]} alt={product.name} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsCartDrawerOpen(false);
                              navigate('product', { productId: product.id });
                            }}
                            className="font-serif text-base font-semibold text-[#102341] text-left leading-snug hover:text-[#317FA8]"
                          >
                            {product.name}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.selectedColor)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#7286A3] hover:text-[#B83B6B] p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#42597A] mt-0.5">{item.selectedColor}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full border border-[#102341]/15">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.selectedColor, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#102341]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.selectedColor, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#102341]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#102341] tabular-nums">
                            {formatINR(unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-[#102341]/10 bg-[#F0F8FD]/60 space-y-3">
                <div className="flex justify-between text-xs text-[#42597A]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#102341] tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#42597A]">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#102341] tabular-nums">
                    {cartShipping === 0 ? 'Complimentary' : formatINR(cartShipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#102341] pt-2 border-t border-[#102341]/10">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">{formatINR(cartTotal)}</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate('cart');
                    }}
                    className="py-2.5 px-4 rounded-full border border-[#102341]/20 bg-white text-xs font-semibold text-[#102341] hover:bg-[#FFF5F8] transition-colors cursor-pointer"
                  >
                    View Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate('checkout');
                    }}
                    className="py-2.5 px-4 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {isAccountOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#102341]/35 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAccountOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#102341]/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#102341]/10 bg-gradient-to-r from-[#FFF5F8] to-[#F0F8FD] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#102341]">
                  Client Profile & Orders
                </h2>
                <p className="text-xs text-[#42597A]">
                  Save your details for faster WhatsApp checkout
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAccountOpen(false)}
                aria-label="Close account dialog"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#102341]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateCustomerProfile(profileForm);
                }}
                className="space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#42597A] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileForm.fullName}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, fullName: e.target.value })
                      }
                      placeholder="Aanya Sharma"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#42597A] mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      value={profileForm.whatsappNumber}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, whatsappNumber: e.target.value })
                      }
                      placeholder="9876543210"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#42597A] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#42597A] mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={profileForm.defaultCity}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, defaultCity: e.target.value })
                      }
                      placeholder="Hyderabad"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
                >
                  Save Details
                </button>
              </form>

              <div className="pt-4 border-t border-[#102341]/10">
                <h3 className="font-serif text-lg font-semibold text-[#102341] mb-3">
                  Recent WhatsApp Orders ({orderHistory.length})
                </h3>
                {orderHistory.length === 0 ? (
                  <p className="text-xs text-[#42597A]">
                    No WhatsApp orders placed on this browser yet.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {orderHistory.map((ord) => (
                      <div
                        key={ord.orderId}
                        className="p-3.5 rounded-2xl bg-[#FFF5F8]/70 border border-[#102341]/10 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#102341]">
                            {ord.orderId} · {ord.items.length} item(s)
                          </p>
                          <p className="text-[11px] text-[#42597A] tabular-nums">
                            {new Date(ord.createdAt).toLocaleDateString()} · Total{' '}
                            {formatINR(ord.total)}
                          </p>
                        </div>
                        <a
                          href={ord.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full bg-white border border-[#102341]/15 text-[11px] font-semibold text-[#102341] hover:bg-[#EEF8FD]"
                        >
                          Open WhatsApp
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
