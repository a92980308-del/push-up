import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageName } from '../types';

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    cartCount,
    wishlistCount,
    setIsSearchOpen,
    setIsAccountOpen,
    setIsCartDrawerOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageName }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Shop', page: 'shop' },
    { label: 'Collections', page: 'collections' },
    { label: 'About Us', page: 'about' },
    { label: 'Contact Us', page: 'contact' },
  ];

  const handleNavClick = (page: PageName) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#102341]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#102341] hover:bg-[#FFF5F8] transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102341] rounded-md"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M14 2.5L24.5 10.5L14 25.5L3.5 10.5L14 2.5Z"
                fill="#FCE7EF"
                stroke="#102341"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M3.5 10.5H24.5" stroke="#102341" strokeWidth="1.3" />
              <path d="M9.5 10.5L14 25.5L18.5 10.5" stroke="#317FA8" strokeWidth="1.3" />
            </svg>
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#102341]">
              Asma Jewelery
            </span>
          </button>
        </div>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = route.page === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#102341]' : 'text-[#42597A] hover:text-[#102341]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-200 origin-left ${
                    isActive
                      ? 'bg-[#C75B87] scale-x-100'
                      : 'bg-[#317FA8] scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search jewellery"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#102341] hover:bg-[#EEF8FD] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => navigate('wishlist')}
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#102341] hover:bg-[#FFF5F8] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C75B87] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsAccountOpen(true)}
            aria-label="Account and saved orders"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#102341] hover:bg-[#EEF8FD] transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex items-center gap-1.5 h-10 px-3 rounded-full bg-[#FFF5F8] border border-[#F4C4D7] text-[#102341] hover:bg-[#FBE4ED] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[17px] h-[17px]" />
            <span className="text-xs font-semibold tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#102341]/10 bg-white px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = route.page === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FFF5F8] text-[#102341]'
                    : 'text-[#42597A] hover:bg-[#F0F8FD] hover:text-[#102341]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('faq')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#42597A] hover:bg-[#F0F8FD] hover:text-[#102341]"
          >
            FAQ & Care Guide
          </button>
        </div>
      )}
    </header>
  );
};
