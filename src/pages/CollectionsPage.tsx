import React, { useMemo } from 'react';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { CollectionSlug } from '../types';

export const CollectionsPage: React.FC = () => {
  const { route, navigate } = useStore();

  const activeSlug: CollectionSlug = route.collectionSlug || COLLECTIONS[0].slug;
  const activeCollection =
    COLLECTIONS.find((c) => c.slug === activeSlug) || COLLECTIONS[0];

  const collectionProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.collections.includes(activeCollection.slug));
  }, [activeCollection]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#317FA8] font-semibold">
          Ten Curated Worlds
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Asma Jewelery Collections
        </h1>
        <p className="text-sm sm:text-base text-[#42597A]">
          Select a collection below to explore its story and handcrafted pieces.
        </p>
      </div>

      {/* 10 Collections Selector */}
      <div className="flex flex-wrap justify-center gap-2">
        {COLLECTIONS.map((col) => {
          const isSelected = col.slug === activeCollection.slug;
          return (
            <button
              key={col.slug}
              type="button"
              onClick={() => navigate('collections', { collectionSlug: col.slug })}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
                isSelected
                  ? 'bg-[#102341] border-[#102341] text-white'
                  : 'bg-white border-[#102341]/12 text-[#42597A] hover:bg-[#FFF5F8] hover:text-[#102341]'
              }`}
            >
              {col.title}
            </button>
          );
        })}
      </div>

      {/* Selected Collection Banner */}
      <section
        className={`rounded-3xl overflow-hidden border border-[#102341]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch ${
          activeCollection.accentTone === 'pink'
            ? 'bg-gradient-to-br from-[#FFF5F8] via-white to-[#FBE4ED]'
            : 'bg-gradient-to-br from-[#F0F8FD] via-white to-[#DDF0FA]'
        }`}
      >
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
            Featured Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341]">
            {activeCollection.title}
          </h2>
          <p className="font-serif text-xl italic text-[#317FA8]">
            {activeCollection.subtitle}
          </p>
          <p className="text-sm text-[#42597A] leading-relaxed">
            {activeCollection.description}
          </p>
          <p className="text-xs font-semibold text-[#102341] tabular-nums pt-2">
            {collectionProducts.length} handcrafted pieces in this collection
          </p>
        </div>

        <div className="lg:col-span-6 min-h-[260px]">
          <JewelleryImage
            src={activeCollection.image}
            alt={activeCollection.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Products in Collection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {collectionProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* All Collections Directory Grid */}
      <section className="pt-8 border-t border-[#102341]/10 space-y-6">
        <h2 className="font-serif text-3xl font-semibold text-[#102341]">
          Browse Every Collection
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COLLECTIONS.map((col) => (
            <button
              key={`card-${col.slug}`}
              type="button"
              onClick={() => navigate('collections', { collectionSlug: col.slug })}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                col.slug === activeCollection.slug
                  ? 'bg-[#FFF5F8] border-[#C75B87]'
                  : 'bg-white border-[#102341]/10 hover:bg-[#F0F8FD]'
              }`}
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-[#FFF5F8]">
                <JewelleryImage src={col.image} alt={col.title} />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#102341]">{col.title}</h3>
              <p className="text-[11px] text-[#42597A] line-clamp-2 mt-1">{col.subtitle}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
