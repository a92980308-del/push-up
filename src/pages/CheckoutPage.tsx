import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { CheckoutFormData, OrderSummaryItem, SavedOrder } from '../types';
import {
  buildWhatsAppOrderMessage,
  formatINR,
  generateOrderId,
  getWhatsAppOrderUrl,
  OWNER_WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartShipping,
    cartTotal,
    clearCart,
    customerProfile,
    addOrderToHistory,
    navigate,
    showToast,
  } = useStore();

  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: customerProfile.fullName || '',
    mobileNumber: customerProfile.mobileNumber || '',
    whatsappNumber: customerProfile.whatsappNumber || '',
    email: customerProfile.email || '',
    houseNumber: '',
    streetArea: '',
    city: customerProfile.defaultCity || '',
    state: customerProfile.defaultState || '',
    pinCode: customerProfile.defaultPinCode || '',
    landmark: '',
    orderNotes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const summaryItems: OrderSummaryItem[] = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const unitPrice = product.discountPrice ?? product.price;
        return {
          productId: product.id,
          name: product.name,
          selectedColor: item.selectedColor,
          quantity: item.quantity,
          unitPrice,
          lineTotal: unitPrice * item.quantity,
          image: product.images[0],
        };
      })
      .filter((x): x is OrderSummaryItem => x !== null);
  }, [cart]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!/^\d{10}$/.test(formData.mobileNumber.replace(/\D/g, '').slice(-10))) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number';
    }
    if (!/^\d{10}$/.test(formData.whatsappNumber.replace(/\D/g, '').slice(-10))) {
      nextErrors.whatsappNumber = 'Enter a valid 10-digit WhatsApp number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (!formData.houseNumber.trim()) nextErrors.houseNumber = 'House / Flat number is required';
    if (!formData.streetArea.trim()) nextErrors.streetArea = 'Street / Area is required';
    if (!formData.city.trim()) nextErrors.city = 'City is required';
    if (!formData.state.trim()) nextErrors.state = 'State is required';
    if (!/^\d{6}$/.test(formData.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (summaryItems.length === 0) return;
    if (!validate()) {
      showToast('Please check the highlighted delivery details');
      return;
    }

    const orderId = generateOrderId();
    const whatsappMessage = buildWhatsAppOrderMessage({
      orderId,
      customer: formData,
      items: summaryItems,
      subtotal: cartSubtotal,
      shipping: cartShipping,
      total: cartTotal,
    });
    const whatsappUrl = getWhatsAppOrderUrl(whatsappMessage);

    const savedOrder: SavedOrder = {
      orderId,
      createdAt: new Date().toISOString(),
      customer: formData,
      items: summaryItems,
      subtotal: cartSubtotal,
      shipping: cartShipping,
      total: cartTotal,
      whatsappMessage,
      whatsappUrl,
    };

    addOrderToHistory(savedOrder);
    setConfirmedOrder(savedOrder);
    clearCart();

    // Launch WhatsApp via real anchor element without calling window.open
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.whatsappMessage);
      setCopiedMessage(true);
      showToast('Order summary copied');
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      showToast('Unable to copy automatically—use the WhatsApp button above');
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF5F8] via-white to-[#EEF8FD] border border-[#102341]/10 p-8 sm:p-10 space-y-6">
          <div className="w-12 h-12 rounded-full bg-[#102341] text-white flex items-center justify-center">
            <Check className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
              Order Prepared · {confirmedOrder.orderId}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341]">
              Send Your Order on WhatsApp
            </h1>
            <p className="text-sm text-[#42597A] leading-relaxed">
              Your itemized order has been prepared for our boutique concierge (+91 {OWNER_WHATSAPP_DISPLAY}). If WhatsApp did not open automatically, click the button below to complete sending your order.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={confirmedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B3258] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
              <span>OPEN WHATSAPP TO SEND ORDER</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#102341]/20 text-xs font-semibold text-[#102341] hover:bg-[#FFF5F8] transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedMessage ? 'Copied Message' : 'Copy Order Text'}</span>
            </button>
          </div>

          <div className="rounded-2xl bg-white border border-[#102341]/10 p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold text-[#102341]">
              Order Summary ({confirmedOrder.orderId})
            </h2>
            <div className="divide-y divide-[#102341]/8 text-xs">
              {confirmedOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.selectedColor}`}
                  className="py-2.5 flex justify-between gap-4"
                >
                  <span className="text-[#42597A]">
                    {item.name} ({item.selectedColor}) × {item.quantity}
                  </span>
                  <span className="font-semibold text-[#102341] tabular-nums">
                    {formatINR(item.lineTotal)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-[#102341]/10 flex justify-between text-sm font-semibold text-[#102341]">
              <span>Final Total</span>
              <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('shop')}
            className="text-xs font-semibold text-[#317FA8] hover:underline cursor-pointer"
          >
            Continue Browsing Asma Jewelery
          </button>
        </div>
      </div>
    );
  }

  if (summaryItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#102341]">
          Your Bag Is Empty
        </h1>
        <p className="text-sm text-[#42597A]">
          Please select at least one jewellery piece before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const updateField = (field: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#102341]/10 pb-6">
        <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
          WhatsApp Boutique Checkout
        </p>
        <h1 className="font-serif text-4xl font-semibold text-[#102341] mt-1">
          Delivery & Order Confirmation
        </h1>
      </div>

      <form
        onSubmit={handleSubmitOrder}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#102341]/10 p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            Customer & Shipping Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="block text-xs font-semibold text-[#102341] mb-1.5">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.fullName && <p className="text-xs text-[#B83B6B] mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="mobileNumber" className="block text-xs font-semibold text-[#102341] mb-1.5">
                Mobile Number *
              </label>
              <input
                id="mobileNumber"
                type="tel"
                value={formData.mobileNumber}
                onChange={(e) => updateField('mobileNumber', e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.mobileNumber && (
                <p className="text-xs text-[#B83B6B] mt-1">{errors.mobileNumber}</p>
              )}
            </div>

            <div>
              <label htmlFor="whatsappNumber" className="block text-xs font-semibold text-[#102341] mb-1.5">
                WhatsApp Number *
              </label>
              <input
                id="whatsappNumber"
                type="tel"
                value={formData.whatsappNumber}
                onChange={(e) => updateField('whatsappNumber', e.target.value)}
                placeholder="10-digit WhatsApp number"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.whatsappNumber && (
                <p className="text-xs text-[#B83B6B] mt-1">{errors.whatsappNumber}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="email" className="block text-xs font-semibold text-[#102341] mb-1.5">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.email && <p className="text-xs text-[#B83B6B] mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="houseNumber" className="block text-xs font-semibold text-[#102341] mb-1.5">
                House / Flat Number *
              </label>
              <input
                id="houseNumber"
                type="text"
                value={formData.houseNumber}
                onChange={(e) => updateField('houseNumber', e.target.value)}
                placeholder="Flat 402, Pearl Residency"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.houseNumber && (
                <p className="text-xs text-[#B83B6B] mt-1">{errors.houseNumber}</p>
              )}
            </div>

            <div>
              <label htmlFor="streetArea" className="block text-xs font-semibold text-[#102341] mb-1.5">
                Street / Area *
              </label>
              <input
                id="streetArea"
                type="text"
                value={formData.streetArea}
                onChange={(e) => updateField('streetArea', e.target.value)}
                placeholder="Road No. 12, Banjara Hills"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.streetArea && (
                <p className="text-xs text-[#B83B6B] mt-1">{errors.streetArea}</p>
              )}
            </div>

            <div>
              <label htmlFor="city" className="block text-xs font-semibold text-[#102341] mb-1.5">
                City *
              </label>
              <input
                id="city"
                type="text"
                value={formData.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="Hyderabad"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.city && <p className="text-xs text-[#B83B6B] mt-1">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="state" className="block text-xs font-semibold text-[#102341] mb-1.5">
                State *
              </label>
              <input
                id="state"
                type="text"
                value={formData.state}
                onChange={(e) => updateField('state', e.target.value)}
                placeholder="Telangana"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
              {errors.state && <p className="text-xs text-[#B83B6B] mt-1">{errors.state}</p>}
            </div>

            <div>
              <label htmlFor="pinCode" className="block text-xs font-semibold text-[#102341] mb-1.5">
                PIN Code *
              </label>
              <input
                id="pinCode"
                type="text"
                value={formData.pinCode}
                onChange={(e) => updateField('pinCode', e.target.value)}
                placeholder="500034"
                maxLength={6}
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm tabular-nums focus:outline-none focus:border-[#317FA8]"
              />
              {errors.pinCode && <p className="text-xs text-[#B83B6B] mt-1">{errors.pinCode}</p>}
            </div>

            <div>
              <label htmlFor="landmark" className="block text-xs font-semibold text-[#102341] mb-1.5">
                Landmark (Optional)
              </label>
              <input
                id="landmark"
                type="text"
                value={formData.landmark}
                onChange={(e) => updateField('landmark', e.target.value)}
                placeholder="Near Lotus Park"
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="orderNotes" className="block text-xs font-semibold text-[#102341] mb-1.5">
                Order Notes (Ring / Bangle Size or Gift Message)
              </label>
              <textarea
                id="orderNotes"
                rows={3}
                value={formData.orderNotes}
                onChange={(e) => updateField('orderNotes', e.target.value)}
                placeholder="Any sizing preferences, gift wrapping note, or preferred delivery slot..."
                className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
              />
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 bg-gradient-to-br from-[#FFF5F8] via-white to-[#F0F8FD] rounded-3xl border border-[#102341]/10 p-6 sm:p-8 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            Ordered Jewellery
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {summaryItems.map((item) => (
              <div
                key={`${item.productId}-${item.selectedColor}`}
                className="flex items-center gap-3 pb-3 border-b border-[#102341]/8"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-white border border-[#102341]/10 shrink-0">
                  <JewelleryImage src={item.image} alt={item.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base font-semibold text-[#102341] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#42597A]">
                    {item.selectedColor} · Qty {item.quantity} × {formatINR(item.unitPrice)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#102341] tabular-nums">
                  {formatINR(item.lineTotal)}
                </span>
              </div>
            ))}
          </div>

          <dl className="space-y-2.5 text-sm border-b border-[#102341]/10 pb-4">
            <div className="flex justify-between">
              <dt className="text-[#42597A]">Subtotal</dt>
              <dd className="font-semibold text-[#102341] tabular-nums">
                {formatINR(cartSubtotal)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#42597A]">Delivery Charges</dt>
              <dd className="font-semibold text-[#102341] tabular-nums">
                {cartShipping === 0 ? 'Free' : formatINR(cartShipping)}
              </dd>
            </div>
          </dl>

          <div className="flex justify-between items-baseline">
            <span className="font-serif text-xl font-semibold text-[#102341]">
              Final Order Total
            </span>
            <span className="text-2xl font-semibold text-[#102341] tabular-nums">
              {formatINR(cartTotal)}
            </span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#1B3258] transition-colors shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
            <span>PLACE ORDER ON WHATSAPP</span>
          </button>

          <div className="flex items-start gap-2 text-xs text-[#42597A] pt-1">
            <ShieldCheck className="w-4 h-4 text-[#317FA8] shrink-0 mt-0.5" />
            <span>
              Sends your complete itemized order directly to Asma Jewelery (+91 {OWNER_WHATSAPP_DISPLAY}) for immediate confirmation and dispatch.
            </span>
          </div>
        </aside>
      </form>
    </div>
  );
};
