import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { APP_CONFIG, AppRoute } from '../config/appConfig';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: AppRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2ECE6] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-[#0A2E1D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A]"
        >
          {APP_CONFIG.appName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#375244]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0A2E1D] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A] ${
              currentRoute === '/' ? 'text-[#0A2E1D] font-semibold' : ''
            }`}
          >
            Home
          </a>
          <a
            href="/#features"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/', 'features');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0A2E1D] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A]"
          >
            Features
          </a>
          <a
            href="/#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/', 'about');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0A2E1D] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A]"
          >
            About
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/privacy-policy');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0A2E1D] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A] ${
              currentRoute === '/privacy-policy' ? 'text-[#0A2E1D] font-semibold underline' : ''
            }`}
          >
            Privacy Policy
          </a>
          <a
            href="/terms-and-conditions"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/terms-and-conditions');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0A2E1D] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A] ${
              currentRoute === '/terms-and-conditions'
                ? 'text-[#0A2E1D] font-semibold underline'
                : ''
            }`}
          >
            Terms
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#0A2E1D] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4E4DA] text-[#0A2E1D] transition-colors hover:bg-[#F3F8F5] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E2ECE6] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#0A2E1D] hover:bg-[#F3F8F5]"
            >
              Home
            </a>
            <a
              href="/#features"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/', 'features');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#375244] hover:bg-[#F3F8F5]"
            >
              Features
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/', 'about');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#375244] hover:bg-[#F3F8F5]"
            >
              About
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/privacy-policy');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#375244] hover:bg-[#F3F8F5]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/terms-and-conditions');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#375244] hover:bg-[#F3F8F5]"
            >
              Terms & Conditions
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact');
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#0A2E1D] px-4 text-base font-semibold text-white hover:bg-[#14532D]"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
