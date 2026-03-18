'use client';

import Link from 'next/link';
import { useState } from 'react';

const services = [
  { label: 'Fractional Chief Product Officer', href: '/fractional-chief-product-officer' },
  { label: 'Product Management as a Service', href: '/product-management-as-a-service' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-cream-muted shadow-none">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="font-display font-semibold text-ink text-xl tracking-tight">Rohan Ahmed</span>
            <span className="hidden sm:inline text-ink-tertiary border-l border-cream-muted pl-2.5" style={{ fontSize: 'var(--text-sm)' }}>
              Fractional PM
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {/* Services dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-ink-secondary hover:text-ink transition-colors"
                style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                Services
                <svg className="w-3.5 h-3.5 text-ink-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {servicesOpen && (
                <div
                  className="absolute top-full left-0 mt-1.5 w-64 bg-white rounded-lg shadow-md border border-cream-muted py-1.5"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  {services.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="block px-4 py-2.5 text-ink-secondary hover:bg-accent-light hover:text-accent transition-colors"
                      style={{ fontSize: 'var(--text-sm)' }}
                      onClick={() => setServicesOpen(false)}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/case-study" className="text-ink-secondary hover:text-ink transition-colors" style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>
              Case Studies
            </Link>
            <Link href="/blog" className="text-ink-secondary hover:text-ink transition-colors" style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>
              Blog
            </Link>
            <Link href="/about-us" className="text-ink-secondary hover:text-ink transition-colors" style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>
              About
            </Link>
            <Link
              href="/contact-us"
              className="bg-accent hover:bg-accent-hover text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              style={{ fontSize: 'var(--text-sm)' }}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-ink-secondary hover:bg-cream-subtle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-cream-muted py-3 space-y-1">
            <div className="px-3 py-2">
              <p className="font-semibold text-ink-tertiary uppercase tracking-widest mb-1" style={{ fontSize: 'var(--text-xs)' }}>Services</p>
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="block py-1.5 text-ink-secondary hover:text-accent"
                  style={{ fontSize: 'var(--text-sm)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {s.label}
                </Link>
              ))}
            </div>
            <Link href="/case-study" className="block px-3 py-2 text-ink-secondary hover:bg-cream-subtle rounded-lg" style={{ fontSize: 'var(--text-sm)' }} onClick={() => setMobileOpen(false)}>
              Case Studies
            </Link>
            <Link href="/blog" className="block px-3 py-2 text-ink-secondary hover:bg-cream-subtle rounded-lg" style={{ fontSize: 'var(--text-sm)' }} onClick={() => setMobileOpen(false)}>
              Blog
            </Link>
            <Link href="/about-us" className="block px-3 py-2 text-ink-secondary hover:bg-cream-subtle rounded-lg" style={{ fontSize: 'var(--text-sm)' }} onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link href="/contact-us" className="block px-3 py-2 font-semibold bg-accent hover:bg-accent-hover text-white rounded-lg" style={{ fontSize: 'var(--text-sm)' }} onClick={() => setMobileOpen(false)}>
              Contact Us
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
