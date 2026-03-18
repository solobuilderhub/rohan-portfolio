import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10">
          {/* Brand */}
          <div>
            <span className="font-display font-semibold text-white text-xl tracking-tight block mb-3">
              Rohan Ahmed
            </span>
            <p className="leading-relaxed text-white/50 mb-5" style={{ fontSize: 'var(--text-sm)', maxWidth: '32ch' }}>
              Fractional Chief Product Officer helping companies build and scale world-class products.
            </p>
            <a
              href="https://www.linkedin.com/in/kmrohanahmed/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-muted hover:text-accent-light transition-colors"
              style={{ fontSize: 'var(--text-sm)' }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4" style={{ fontSize: 'var(--text-sm)' }}>Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About', href: '/about-us' },
                { label: 'Case Studies', href: '/case-study' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact-us' },
                { label: 'Fractional CPO', href: '/fractional-chief-product-officer' },
                { label: 'PM as a Service', href: '/product-management-as-a-service' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white transition-colors"
                    style={{ fontSize: 'var(--text-sm)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-white/30" style={{ fontSize: 'var(--text-xs)' }}>
            © {year} Rohan Ahmed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
