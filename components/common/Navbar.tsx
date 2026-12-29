'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useI18n } from './I18nProvider';

interface NavbarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  savedCount?: number;
}

export function Navbar({
  activeTab = 'Buy',
  onTabChange,
  savedCount = 0,
}: NavbarProps) {
  const { dict } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ key: string; label: string; href: string }> = [
    { key: 'Buy', label: dict.nav.buy, href: '/?type=sale' },
    { key: 'Rent', label: dict.nav.rent, href: '/?type=rent' },
    { key: 'Sell', label: dict.nav.sell, href: '/' },
    { key: 'Saved Homes', label: dict.nav.savedHomes, href: '/' },
  ];

  const handleTabClick = (tabKey: string, e: React.MouseEvent) => {
    if (onTabChange) {
      e.preventDefault();
      onTabChange(tabKey);
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background-light/95 backdrop-blur-md border-b border-nordic-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo — always navigates Home */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={dict.nav.homeAria}
            className="flex-shrink-0 flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mosque"
          >
            <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center text-white">
              <Icon name="apartment" className="text-lg" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-nordic-dark">
              LuxeEstate
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(({ key, label, href }) => {
              const isActive = activeTab === key;
              return (
                <Link
                  key={key}
                  href={href}
                  onClick={(e) => handleTabClick(key, e)}
                  className={
                    isActive
                      ? 'text-mosque font-medium text-sm border-b-2 border-mosque px-1 py-1'
                      : 'text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all'
                  }
                >
                  {label}
                  {key === 'Saved Homes' && savedCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-mosque/10 text-mosque rounded-full">
                      {savedCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <LanguageSwitcher />

            <Link
              href="/"
              aria-label={dict.nav.searchAria}
              className="hidden sm:inline-flex text-nordic-dark hover:text-mosque transition-colors"
            >
              <Icon name="search" className="text-2xl" />
            </Link>

            <button
              type="button"
              aria-label={dict.nav.notificationsAria}
              className="hidden sm:inline-flex text-nordic-dark hover:text-mosque transition-colors relative cursor-pointer"
            >
              <Icon name="notifications_none" className="text-2xl" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light" />
            </button>

            <button
              type="button"
              aria-label={dict.nav.profileAria}
              className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-mosque transition-all relative">
                <Image
                  alt="Profile"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAWhQZ663Bd08kmzjbOPmUk4UIxYooNONShMEFXLR-DtmVi6Oz-TiaY77SPwFk7g0OobkeZEOMvt6v29mSOD0Xm2g95WbBG3ZjWXmiABOUwGU0LOySRfVDo-JTXQ0-gtwjWxbmue0qDm91m-zEOEZwAW6iRFB1qC1bAU-wkjxm67Sbztq8w7srHkFT9bVEC86qG-FzhOBTomhAurNRmx9l8Yfqabk328NfdKuVLckgCdaPsNFE3yN65MeoRi05GA_gXIMwG4YDIeA"
                  width={36}
                  height={36}
                  unoptimized
                />
              </div>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label={dict.nav.toggleMenuAria}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-nordic-dark hover:text-mosque transition-colors cursor-pointer"
            >
              <Icon
                name={mobileMenuOpen ? 'close' : 'menu'}
                className="text-2xl"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`md:hidden border-t border-nordic-dark/5 bg-background-light overflow-hidden transition-all duration-300 ${
          mobileMenuOpen ? 'max-h-72 py-2' : 'max-h-0 py-0'
        }`}
      >
        <div className="px-4 space-y-1">
          {navItems.map(({ key, label, href }) => {
            const isActive = activeTab === key;
            return (
              <Link
                key={key}
                href={href}
                onClick={(e) => handleTabClick(key, e)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'text-mosque bg-mosque/10'
                    : 'text-nordic-dark hover:bg-black/5'
                }`}
              >
                {label}
                {key === 'Saved Homes' && savedCount > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-mosque text-white rounded-full">
                    {savedCount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
