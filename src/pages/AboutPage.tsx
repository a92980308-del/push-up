import React from 'react';
import { Award, Gem, HeartHandshake, Sparkles } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../data/catalog';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  const pillars = [
    {
      icon: Sparkles,
      title: 'Beautiful Jewellery',
      body: 'Every silhouette begins with gentle proportions—delicate pastel gemstones, lustrous pearls, and graceful curves that flatter natural radiance.',
    },
    {
      icon: Gem,
      title: 'Quality Products',
      body: 'We use skin-safe 925 sterling silver, surgical steel bases, and multi-micron 18K rose gold and 22K gold finishes sealed against everyday tarnish.',
    },
    {
      icon: Award,
      title: 'Elegant Designs',
      body: 'From heritage bridal kundan chokers to airy sky-blue topaz solitaires, our atelier balances tradition with crisp modern minimalism.',
    },
    {
      icon: HeartHandshake,
      title: 'Customer Satisfaction',
      body: 'Personalised sizing guidance, attentive WhatsApp styling support, and velvet gift packaging ensure every unboxing feels memorable.',
    },
  ];

  return (
    <div className="pb-20 space-y-16">
      <section className="bg-gradient-to-br from-[#FFF5F8] via-white to-[#EEF8FD] border-b border-[#102341]/8 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C75B87] font-semibold">
              Our Brand Story
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
              The Beauty of Every Moment
            </h1>
            <p className="text-base text-[#42597A] leading-relaxed">
              Founded with a devotion to feminine grace and attainable luxury, Asma Jewelery creates timeless adornments meant to be worn, gifted, and treasured through life’s milestones.
            </p>
            <p className="text-sm text-[#42597A] leading-relaxed">
              We believe fine jewellery shouldn’t sit locked away for rare occasions alone. Whether it is an intimate engagement morning, a festive celebration, or a quiet Tuesday coffee, each Asma Jewelery piece brings luminous confidence within effortless reach.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('collections')}
                className="px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
              >
                Explore Collections
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-6 py-3 rounded-full bg-white border border-[#102341]/20 text-[#102341] text-xs font-semibold hover:bg-[#FFF5F8] transition-colors cursor-pointer"
              >
                Speak With Our Concierge
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white shadow-md">
              <JewelleryImage
                src={IMAGES.bridalKundan}
                alt="Handcrafted bridal kundan jewellery by Asma Jewelery"
              />
            </div>
            <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white shadow-md mt-8">
              <JewelleryImage
                src={IMAGES.pearlEarrings}
                alt="Freshwater pearl and tourmaline drops"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
            Our Promise
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102341]">
            Affordable Luxury, Crafted Without Compromise
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-white border border-[#102341]/10 space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#FFF5F8] text-[#C75B87] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#102341]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#42597A] leading-relaxed">{pillar.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#FBE4ED] via-white to-[#DDF0FA] border border-[#102341]/10 p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="font-serif text-4xl font-semibold text-[#102341] tabular-nums">10+</p>
            <p className="text-xs text-[#42597A] mt-1">Curated Signature Collections</p>
          </div>
          <div>
            <p className="font-serif text-4xl font-semibold text-[#102341] tabular-nums">100%</p>
            <p className="text-xs text-[#42597A] mt-1">Nickel-Free & Skin-Safe Craft</p>
          </div>
          <div>
            <p className="font-serif text-4xl font-semibold text-[#102341] tabular-nums">7 Days</p>
            <p className="text-xs text-[#42597A] mt-1">Effortless Concierge Exchange</p>
          </div>
        </div>
      </section>
    </div>
  );
};
