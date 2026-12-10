import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, IMAGES, PRODUCTS, TESTIMONIALS } from '../data/catalog';
import { ProductCategory } from '../types';

export const HomePage: React.FC = () => {
  const { navigate, showToast } = useStore();
  const [showcaseTab, setShowcaseTab] = useState<'bestsellers' | 'new' | 'trending'>('bestsellers');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const categories: { title: ProductCategory; image: string; count: number }[] = [
    {
      title: 'Necklaces',
      image: IMAGES.heroNecklace,
      count: PRODUCTS.filter((p) => p.category === 'Necklaces').length,
    },
    {
      title: 'Earrings',
      image: IMAGES.pearlEarrings,
      count: PRODUCTS.filter((p) => p.category === 'Earrings').length,
    },
    {
      title: 'Rings',
      image: IMAGES.skyTopazRing,
      count: PRODUCTS.filter((p) => p.category === 'Rings').length,
    },
    {
      title: 'Bangles',
      image: IMAGES.banglesStack,
      count: PRODUCTS.filter((p) => p.category === 'Bangles').length,
    },
    {
      title: 'Bridal Sets',
      image: IMAGES.bridalKundan,
      count: PRODUCTS.filter((p) => p.category === 'Bridal Sets').length,
    },
  ];

  const showcasedProducts = useMemo(() => {
    if (showcaseTab === 'bestsellers') {
      return PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);
    }
    if (showcaseTab === 'new') {
      return PRODUCTS.filter((p) => p.isNewArrival).slice(0, 6);
    }
    return PRODUCTS.filter((p) => p.isTrending).slice(0, 6);
  }, [showcaseTab]);

  const featuredCollections = COLLECTIONS.slice(0, 4);

  const galleryItems = [
    { src: IMAGES.heroNecklace, label: 'Celestia Morganite Suite' },
    { src: IMAGES.pearlEarrings, label: 'Aurore Pearl Drops' },
    { src: IMAGES.skyTopazRing, label: 'Azura Sky Topaz Duo' },
    { src: IMAGES.banglesStack, label: 'Elara Filigree Stack' },
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Welcome to the Asma Jewelery inner circle');
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-[#FFF5F8] via-[#FFFFFF] to-[#EEF8FD] border-b border-[#102341]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#317FA8] font-semibold">
                Fine Boutique Jewellery
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-semibold text-[#102341]">
                Elegance That Makes You Shine
              </h1>

              <p className="text-base sm:text-lg text-[#42597A] leading-relaxed max-w-md">
                Discover timeless beauty with Asma Jewelery. Thoughtfully crafted pieces uniting soft pastel gemstones, freshwater pearls, and lasting brilliance.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#102341] text-white text-sm font-semibold hover:bg-[#1B3258] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('collections')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#102341]/20 text-[#102341] text-sm font-semibold hover:bg-[#FFF5F8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                </button>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#102341]/10 text-xs text-[#42597A]">
                <div>
                  <p className="font-semibold text-[#102341]">Free Shipping</p>
                  <p>Orders ₹2,999+</p>
                </div>
                <div>
                  <p className="font-semibold text-[#102341]">7-Day Exchange</p>
                  <p>Easy concierge care</p>
                </div>
                <div>
                  <p className="font-semibold text-[#102341]">WhatsApp Order</p>
                  <p>Instant confirmation</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full min-h-[300px] sm:min-h-[420px] rounded-3xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(16,35,65,0.16)] border border-white">
                <JewelleryImage
                  src={IMAGES.heroNecklace}
                  alt="Asma Jewelery signature blush morganite and sky aquamarine necklace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
              Curated Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341] mt-1">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#317FA8] hover:text-[#102341] transition-colors cursor-pointer"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => navigate('shop', { initialCategory: cat.title })}
              className="group text-left bg-white rounded-2xl border border-[#102341]/8 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
            >
              <div className="aspect-[4/3] bg-[#FFF5F8] overflow-hidden">
                <JewelleryImage
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#102341]">{cat.title}</h3>
                  <p className="text-xs text-[#42597A] tabular-nums">{cat.count} pieces</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#42597A] group-hover:text-[#102341] group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Best Sellers, New Arrivals & Trending Jewellery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
              Signature Edit
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341] mt-1">
              Most Loved Pieces
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 rounded-full bg-[#F0F8FD] border border-[#102341]/10 self-start"
            role="tablist"
            aria-label="Product showcase filters"
          >
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'bestsellers'}
              onClick={() => setShowcaseTab('bestsellers')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                showcaseTab === 'bestsellers'
                  ? 'bg-[#102341] text-white shadow-xs'
                  : 'text-[#42597A] hover:text-[#102341]'
              }`}
            >
              Best Selling
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'new'}
              onClick={() => setShowcaseTab('new')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                showcaseTab === 'new'
                  ? 'bg-[#102341] text-white shadow-xs'
                  : 'text-[#42597A] hover:text-[#102341]'
              }`}
            >
              New Arrivals
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'trending'}
              onClick={() => setShowcaseTab('trending')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                showcaseTab === 'trending'
                  ? 'bg-[#102341] text-white shadow-xs'
                  : 'text-[#42597A] hover:text-[#102341]'
              }`}
            >
              Trending Now
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {showcasedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Exclusive Collections & Special Offers */}
      <section className="bg-gradient-to-r from-[#FFF5F8] via-[#FFFFFF] to-[#EEF8FD] border-y border-[#102341]/8 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
                Exclusive Collections & Boutique Offer
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341]">
                Bridal Heirloom & Pastel Atelier Suites
              </h2>
              <p className="text-sm sm:text-base text-[#42597A] leading-relaxed">
                Enjoy up to 20% celebratory savings on selected bridal sets and complimentary insured shipping on orders above ₹2,999. Every piece arrives in our keepsake pastel velvet box.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('collections', { collectionSlug: 'bridal-collection' })}
                  className="px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
                >
                  Shop Bridal Collection
                </button>
                <button
                  type="button"
                  onClick={() => navigate('collections')}
                  className="px-6 py-3 rounded-full bg-white border border-[#102341]/20 text-[#102341] text-xs font-semibold hover:bg-[#FFF5F8] transition-colors cursor-pointer"
                >
                  All 10 Collections
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {featuredCollections.map((col) => (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => navigate('collections', { collectionSlug: col.slug })}
                  className="group text-left bg-white p-3 rounded-2xl border border-[#102341]/8 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#FFF5F8] mb-3">
                    <JewelleryImage
                      src={col.image}
                      alt={col.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#102341]">{col.title}</h3>
                  <p className="text-xs text-[#42597A] line-clamp-1 mt-0.5">{col.subtitle}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials & Instagram-style Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
              Client Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341] mt-1">
              Worn & Cherished Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="p-6 rounded-2xl bg-white border border-[#102341]/8 flex flex-col justify-between gap-5"
              >
                <p className="text-sm text-[#42597A] leading-relaxed">“{t.quote}”</p>
                <footer className="pt-4 border-t border-[#102341]/8">
                  <p className="font-serif text-base font-semibold text-[#102341]">
                    {t.name} · {t.city}
                  </p>
                  <p className="text-xs text-[#C75B87] mt-0.5">{t.piece}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
                @asmajewelery
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#102341]">
                Styled in Real Moments
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="text-xs font-semibold text-[#317FA8] hover:underline cursor-pointer"
            >
              Shop the Lookbook
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryItems.map((item) => (
              <div
                key={item.label}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FFF5F8] border border-[#102341]/8"
              >
                <JewelleryImage
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#102341]/80 via-[#102341]/30 to-transparent">
                  <p className="text-xs font-medium text-white">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#FBE4ED] via-[#FFFDFE] to-[#DDF0FA] border border-[#102341]/10 p-8 sm:p-12 text-center space-y-5">
          <Sparkles className="w-6 h-6 text-[#C75B87] mx-auto" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341]">
            Receive Private Preview Invitations
          </h2>
          <p className="text-sm text-[#42597A] max-w-lg mx-auto">
            Join our boutique list for early access to limited pastel gemstone editions, bridal trunk shows, and seasonal privileges.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#102341]/15 text-xs font-semibold text-[#102341]">
              <Check className="w-4 h-4 text-[#317FA8]" />
              <span>You’re subscribed to Asma Jewelery updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-1"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="flex-1 px-4 py-3 rounded-full bg-white border border-[#102341]/15 text-sm text-[#102341] placeholder-[#7286A3] focus:outline-none focus:border-[#317FA8]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
