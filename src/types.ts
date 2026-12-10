export type PageName =
  | 'home'
  | 'shop'
  | 'product'
  | 'collections'
  | 'about'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'contact'
  | 'faq';

export type CollectionSlug =
  | 'traditional-jewellery'
  | 'modern-jewellery'
  | 'bridal-collection'
  | 'party-wear-jewellery'
  | 'daily-wear-jewellery'
  | 'earrings-collection'
  | 'necklace-collection'
  | 'rings-collection'
  | 'bangles-collection'
  | 'premium-collection';

export type ProductCategory = 'Necklaces' | 'Earrings' | 'Rings' | 'Bangles' | 'Bridal Sets';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductColorOption {
  name: string;
  swatchHex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  collections: CollectionSlug[];
  price: number;
  discountPrice?: number;
  description: string;
  shortNote: string;
  material: string;
  colors: ProductColorOption[];
  images: string[];
  imageFocus?: string;
  specifications: ProductSpecification[];
  deliveryInfo: string;
  returnPolicy: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isTrending: boolean;
  inStock: boolean;
  popularityScore: number;
  createdAt: string;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  accentTone: 'pink' | 'blue';
}

export interface CartItem {
  productId: string;
  selectedColor: string;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  houseNumber: string;
  streetArea: string;
  city: string;
  state: string;
  pinCode: string;
  landmark: string;
  orderNotes: string;
}

export interface OrderSummaryItem {
  productId: string;
  name: string;
  selectedColor: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: string;
}

export interface SavedOrder {
  orderId: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: OrderSummaryItem[];
  subtotal: number;
  shipping: number;
  total: number;
  whatsappMessage: string;
  whatsappUrl: string;
}

export interface CustomerProfile {
  fullName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  defaultCity: string;
  defaultState: string;
  defaultPinCode: string;
}

export type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'newest';

export interface ShopFilters {
  searchQuery: string;
  category: ProductCategory | 'All';
  collection: CollectionSlug | 'All';
  maxPrice: number;
  onlyNewArrivals: boolean;
  onlyBestSellers: boolean;
  onlyTrending: boolean;
  onlyInStock: boolean;
}
