import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import {
  CartItem,
  CollectionSlug,
  CustomerProfile,
  PageName,
  Product,
  ProductCategory,
  SavedOrder,
} from '../types';
import { calculateShipping } from '../utils/whatsapp';

interface RouteState {
  page: PageName;
  productId?: string;
  collectionSlug?: CollectionSlug;
  initialCategory?: ProductCategory | 'All';
  initialFlag?: 'new' | 'bestseller' | 'trending' | null;
}

interface StoreContextValue {
  route: RouteState;
  navigate: (
    page: PageName,
    options?: {
      productId?: string;
      collectionSlug?: CollectionSlug;
      initialCategory?: ProductCategory | 'All';
      initialFlag?: 'new' | 'bestseller' | 'trending' | null;
    }
  ) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartShipping: number;
  cartTotal: number;
  addToCart: (productId: string, selectedColor?: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, selectedColor: string, quantity: number) => void;
  removeFromCart: (productId: string, selectedColor: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistCount: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  moveWishlistToCart: (productId: string) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  customerProfile: CustomerProfile;
  updateCustomerProfile: (profile: CustomerProfile) => void;
  orderHistory: SavedOrder[];
  addOrderToHistory: (order: SavedOrder) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'asma_jewelery_cart_v1',
  WISHLIST: 'asma_jewelery_wishlist_v1',
  PROFILE: 'asma_jewelery_profile_v1',
  ORDERS: 'asma_jewelery_orders_v1',
};

const DEFAULT_PROFILE: CustomerProfile = {
  fullName: '',
  mobileNumber: '',
  whatsappNumber: '',
  email: '',
  defaultCity: '',
  defaultState: '',
  defaultPinCode: '',
};

function parseHashToRoute(): RouteState {
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!rawHash) return { page: 'home' };

  const [segment, param] = rawHash.split('/');
  const validPages: PageName[] = [
    'home',
    'shop',
    'product',
    'collections',
    'about',
    'wishlist',
    'cart',
    'checkout',
    'contact',
    'faq',
  ];

  const page = validPages.includes(segment as PageName) ? (segment as PageName) : 'home';

  if (page === 'product' && param) {
    return { page: 'product', productId: param };
  }
  if (page === 'collections' && param) {
    return { page: 'collections', collectionSlug: param as CollectionSlug };
  }
  return { page };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => parseHashToRoute());

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customerProfile, setCustomerProfile] = useState<CustomerProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [orderHistory, setOrderHistory] = useState<SavedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(customerProfile));
    } catch {
      // Ignore storage quota issues
    }
  }, [customerProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orderHistory));
    } catch {
      // Ignore storage quota issues
    }
  }, [orderHistory]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate: StoreContextValue['navigate'] = (page, options) => {
    let nextHash = `#${page}`;
    if (page === 'product' && options?.productId) {
      nextHash = `#product/${options.productId}`;
    } else if (page === 'collections' && options?.collectionSlug) {
      nextHash = `#collections/${options.collectionSlug}`;
    }

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }

    setRoute({
      page,
      productId: options?.productId,
      collectionSlug: options?.collectionSlug,
      initialCategory: options?.initialCategory,
      initialFlag: options?.initialFlag ?? null,
    });
    setIsSearchOpen(false);
    setQuickViewProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (productId: string, selectedColor?: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const colorToUse = selectedColor || product.colors[0]?.name || 'Signature Finish';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.selectedColor === colorToUse
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { productId, selectedColor: colorToUse, quantity }];
    });

    showToast(`Added "${product.name}" to your bag`);
  };

  const updateCartQuantity = (productId: string, selectedColor: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedColor);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.selectedColor === selectedColor
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, selectedColor: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.selectedColor === selectedColor)
      )
    );
  };

  const clearCart = () => setCart([]);

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        if (product) showToast(`Removed "${product.name}" from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved "${product.name}" to wishlist`);
      return [...prev, productId];
    });
  };

  const moveWishlistToCart = (productId: string) => {
    addToCart(productId);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const updateCustomerProfile = (profile: CustomerProfile) => {
    setCustomerProfile(profile);
    showToast('Account preferences saved');
  };

  const addOrderToHistory = (order: SavedOrder) => {
    setOrderHistory((prev) => [order, ...prev]);
  };

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return sum;
      const unitPrice = product.discountPrice ?? product.price;
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const cartShipping = useMemo(() => calculateShipping(cartSubtotal), [cartSubtotal]);
  const cartTotal = cartSubtotal + cartShipping;

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        cartShipping,
        cartTotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        wishlistCount: wishlist.length,
        isInWishlist,
        toggleWishlist,
        moveWishlistToCart,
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
        addOrderToHistory,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
