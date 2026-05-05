'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="hidden md:flex fixed top-0 left-0 right-0 bg-dw-cream border-b border-dw-sand z-50 shadow-sm">
        <div className="mx-auto w-full max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 font-bold text-2xl text-dw-forest">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
            </svg>
            <span>Digital Works</span>
          </Link>

          <div className="flex items-center space-x-8">
            <Link href="/" className="text-dw-charcoal hover:text-dw-forest font-medium transition">
              Home
            </Link>
            <Link href="/request-worker" className="text-dw-charcoal hover:text-dw-forest font-medium transition">
              Request a Worker
            </Link>
            <Link href="/become-worker" className="text-dw-charcoal hover:text-dw-forest font-medium transition">
              Become a Worker
            </Link>
            <Link href="/services" className="text-dw-charcoal hover:text-dw-forest font-medium transition">
              Services
            </Link>
            <Link href="/success-stories" className="text-dw-charcoal hover:text-dw-forest font-medium transition">
              Success Stories
            </Link>
            <Link href="/contact" className="btn-primary">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      <div className="md:hidden fixed top-0 left-0 right-0 bg-dw-cream border-b border-dw-sand z-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-1 font-bold text-lg text-dw-forest">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
            </svg>
            <span>Digital Works</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-dw-forest focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="bg-dw-cream border-t border-dw-sand">
            <div className="mx-auto w-full max-w-7xl px-4 py-4 space-y-3">
              <Link href="/" className="block text-dw-charcoal hover:text-dw-forest font-medium py-2">
                Home
              </Link>
              <Link href="/request-worker" className="block text-dw-charcoal hover:text-dw-forest font-medium py-2">
                Request a Worker
              </Link>
              <Link href="/become-worker" className="block text-dw-charcoal hover:text-dw-forest font-medium py-2">
                Become a Worker
              </Link>
              <Link href="/services" className="block text-dw-charcoal hover:text-dw-forest font-medium py-2">
                Services
              </Link>
              <Link href="/success-stories" className="block text-dw-charcoal hover:text-dw-forest font-medium py-2">
                Success Stories
              </Link>
              <Link href="/contact" className="btn-primary block text-center">
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-dw-cream border-t border-dw-sand z-50">
        <div className="mx-auto w-full max-w-7xl px-2 py-3 flex justify-around items-center">
          <Link href="/request-worker" className="flex flex-col items-center space-y-1 text-dw-forest hover:text-dw-olive font-medium text-xs">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            <span>Request</span>
          </Link>

          <Link href="/become-worker" className="flex flex-col items-center space-y-1 text-dw-forest hover:text-dw-olive font-medium text-xs">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3.623a1 1 0 01-.97-1.243l2.495-8.385a1 1 0 01.97-.757h12.804a1 1 0 01.97.757l2.495 8.385a1 1 0 01-.97 1.243z" />
            </svg>
            <span>Work</span>
          </Link>

          <Link href="/services" className="flex flex-col items-center space-y-1 text-dw-forest hover:text-dw-olive font-medium text-xs">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Services</span>
          </Link>

          <Link href="/" className="flex flex-col items-center space-y-1 text-dw-forest hover:text-dw-olive font-medium text-xs">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 13l4-8m4 8V9" />
            </svg>
            <span>Home</span>
          </Link>
        </div>
      </div>

      <div className="hidden md:block h-20" />
      <div className="md:hidden h-20" />
    </>
  );
}
