import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { ProductCategory, SortOption } from '../types';
import { formatINR } from '../utils/whatsapp';

const CATEGORIES: (ProductCategory | 'All')[] = [
  'All',
  'Necklaces',
  'Earrings',
  'Rings',
  'Bangles',
  'Bridal Sets',
];

export const ShopPage: React.FC = () => {
  const { route } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>(
    route.initialCategory || 'All'
  );
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [onlyNewArrivals, setOnlyNewArrivals] = useState<boolean>(
    route.initialFlag === 'new'
  );
  const [onlyBestSellers, setOnlyBestSellers] = useState<boolean>(
    route.initialFlag === 'bestseller'
  );
  const [onlyTrending, setOnlyTrending] = useState<boolean>(
    route.initialFlag === 'trending'
  );
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (route.initialCategory) {
      setSelectedCategory(route.initialCategory);
    }
    if (route.initialFlag === 'new') setOnlyNewArrivals(true);
    if (route.initialFlag === 'bestseller') setOnlyBestSellers(true);
    if (route.initialFlag === 'trending') setOnlyTrending(true);
  }, [route.initialCategory, route.initialFlag]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = PRODUCTS.filter((product) => {
      const effectivePrice = product.discountPrice ?? product.price;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (effectivePrice > maxPrice) return false;
      if (onlyNewArrivals && !product.isNewArrival) return false;
      if (onlyBestSellers && !product.isBestSeller) return false;
      if (onlyTrending && !product.isTrending) return false;
      if (onlyInStock && !product.inStock) return false;
      if (
        q &&
        !product.name.toLowerCase().includes(q) &&
        !product.shortNote.toLowerCase().includes(q) &&
        !product.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...matches].sort((a, b) => {
      const priceA = a.discountPrice ?? a.price;
      const priceB = b.discountPrice ?? b.price;
      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return b.popularityScore - a.popularityScore;
    });
  }, [
    selectedCategory,
    maxPrice,
    onlyNewArrivals,
    onlyBestSellers,
    onlyTrending,
    onlyInStock,
    sortBy,
    searchQuery,
  ]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(25000);
    setOnlyNewArrivals(false);
    setOnlyBestSellers(false);
    setOnlyTrending(false);
    setOnlyInStock(false);
    setSearchQuery('');
    setSortBy('popularity');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="rounded-3xl bg-gradient-to-r from-[#FFF5F8] via-white to-[#EEF8FD] border border-[#102341]/8 p-8 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
            Fine Jewellery Catalogue
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
            Shop All Creations
          </h1>
          <p className="text-sm text-[#42597A]">
            Explore our complete selection of handcrafted necklaces, pearl drops, sky-topaz rings, filigree bangles, and bridal sets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="sort-select" className="text-xs font-medium text-[#42597A] whitespace-nowrap">
            Sort by
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-4 py-2.5 rounded-full bg-white border border-[#102341]/15 text-xs font-semibold text-[#102341] focus:outline-none focus:border-[#317FA8]"
          >
            <option value="popularity">Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-[#102341]/10 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#102341]">
              <SlidersHorizontal className="w-4 h-4 text-[#C75B87]" />
              <span>Refine Selection</span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#317FA8] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-2">
            <label htmlFor="shop-search" className="block text-xs font-semibold text-[#102341]">
              Search Keyword
            </label>
            <input
              id="shop-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pearl, Kundan, Topaz..."
              className="w-full px-3.5 py-2 rounded-xl border border-[#102341]/15 text-xs text-[#102341] placeholder-[#7286A3] focus:outline-none focus:border-[#317FA8]"
            />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#102341]">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#102341] text-white'
                        : 'bg-[#FFF5F8] text-[#42597A] hover:bg-[#FBE4ED] hover:text-[#102341]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#102341]">Max Price</span>
              <span className="font-semibold text-[#317FA8] tabular-nums">
                Up to {formatINR(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min={2000}
              max={25000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Maximum price range"
              className="w-full accent-[#102341]"
            />
            <div className="flex justify-between text-[11px] text-[#7286A3] tabular-nums">
              <span>{formatINR(2000)}</span>
              <span>{formatINR(25000)}</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[#102341]/10">
            <p className="text-xs font-semibold text-[#102341]">Curated Highlights</p>
            <label className="flex items-center gap-2.5 text-xs text-[#42597A] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyNewArrivals}
                onChange={(e) => setOnlyNewArrivals(e.target.checked)}
                className="rounded accent-[#102341]"
              />
              <span>New Arrivals</span>
            </label>
            <label className="flex items-center gap-2.5 text-xs text-[#42597A] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyBestSellers}
                onChange={(e) => setOnlyBestSellers(e.target.checked)}
                className="rounded accent-[#102341]"
              />
              <span>Best Sellers</span>
            </label>
            <label className="flex items-center gap-2.5 text-xs text-[#42597A] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyTrending}
                onChange={(e) => setOnlyTrending(e.target.checked)}
                className="rounded accent-[#102341]"
              />
              <span>Trending</span>
            </label>
            <label className="flex items-center gap-2.5 text-xs text-[#42597A] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="rounded accent-[#102341]"
              />
              <span>Ready to Ship Only</span>
            </label>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#42597A]">
            <span className="tabular-nums">
              Showing <strong className="text-[#102341]">{filteredProducts.length}</strong> of{' '}
              {PRODUCTS.length} pieces
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-[#FFF5F8]/70 border border-[#102341]/10 p-12 text-center space-y-3">
              <p className="font-serif text-2xl text-[#102341]">
                No pieces match your selected filters
              </p>
              <p className="text-xs text-[#42597A]">
                Try widening your price ceiling or clearing a highlight filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
