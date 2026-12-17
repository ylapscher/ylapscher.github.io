'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { BOOKING_URL, LINKEDIN_URL, RESUME_URL } from '../lib/site';
import { monoStyles } from '../lib/typography';

/** Normalises a path so "/", "" and "/foo/" compare correctly. */
const normalize = (p?: string) => (!p || p === '/' ? '/' : p.replace(/\/$/, ''));

/** The persistent booking button, same square orange as the hero CTA. */
function GetInTouch({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center bg-signal text-signal-ink font-semibold hover:brightness-110 transition
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal
                  ${compact ? 'h-8 px-3 text-xs' : 'h-8 px-4 text-sm'}`}
    >
      Get in touch
    </a>
  );
}

/** Extracted so the desktop and mobile clusters stop duplicating 24 path points. */
function LinkedInLink({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label="LinkedIn profile"
      className="w-8 h-8 flex items-center justify-center border border-rule-hi hover:border-signal transition-colors"
    >
      <svg className="w-4 h-4 text-ink" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    </a>
  );
}

const navLinks = [
  { href: '/', label: 'Experience' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/hobbies', label: 'Hobbies' },
  { href: '/travel', label: 'Travel' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean | null>(null);
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('');

  // The blocking script in app/layout.tsx has already resolved the theme and
  // stamped the class before paint, so this only needs to read it back --
  // it must not re-derive it, or it would fight the script.
  useEffect(() => {
    setIsDarkMode(document.documentElement.classList.contains('dark'));
  }, []);

  // Handle theme toggle
  const toggleDarkMode = () => {
    if (typeof window !== 'undefined') {
      const newDarkMode = !isDarkMode;
      
      // Update DOM
      if (newDarkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      
      // Update state
      setIsDarkMode(newDarkMode);
    }
  };

  // Renders in every state. Previously this returned null until the effect
  // ran, so the button popped in after hydration and shifted the nav.
  const renderDarkModeToggle = () => (
    <button
      onClick={toggleDarkMode}
      className="w-8 h-8 flex items-center justify-center border border-rule-hi hover:border-signal transition-colors"
      aria-label="Toggle dark mode"
    >
      {isDarkMode ? (
        <SunIcon className="w-4 h-4 text-muted" />
      ) : (
        <MoonIcon className="w-4 h-4 text-muted" />
      )}
    </button>
  );

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // While the mobile menu is open: lock page scroll, close on Escape, and
  // close if the viewport grows past the md breakpoint.
  useEffect(() => {
    if (!isMenuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false);
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = () => mq.matches && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [isMenuOpen]);

  // Add intersection observer for section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px',
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* z-40 keeps the bar (and the open mobile menu) above page-level sticky
          layers such as ScrollStack's pinned cards and its z-30 year pill. The
          bar goes fully opaque while the menu is open so nothing bleeds through. */}
      <nav
        className={`sticky top-0 z-40 border-b border-rule ${
          isMenuOpen ? 'bg-paper' : 'bg-paper/85 backdrop-blur-sm'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-[0.2em] font-medium text-ink hover:text-signal transition-colors py-3 -my-3"
            >
              Lapscher
            </Link>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center">
              {/* Navigation Links */}
              <div className="flex gap-8 mr-8 border-r border-rule pr-8">
                {navLinks.map(({ href, label }) => {
                  const resolvedHref = href === '/' ? '/#experience' : href;
                  const isActive = normalize(pathname) === normalize(href);
                  return (
                    <Link
                      key={href}
                      href={resolvedHref}
                      aria-current={isActive ? 'page' : undefined}
                      className={`${monoStyles.label} relative transition-colors
                        ${isActive
                          ? 'text-ink after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:bg-signal'
                          : 'text-muted hover:text-ink'
                        }
                      `}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>

              {/* Resume, LinkedIn, and Dark Mode Toggle */}
              <div className="flex items-center gap-4">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${monoStyles.label} text-muted hover:text-signal transition-colors`}
                >
                  Resume
                </a>
                <LinkedInLink />
                {renderDarkModeToggle()}
                <GetInTouch />
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-3">
              <GetInTouch compact />
              {renderDarkModeToggle()}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-10 h-10 -mr-2 flex items-center justify-center"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                <svg
                  className="w-6 h-6 text-ink"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div
              id="mobile-menu"
              className="md:hidden mt-4 pt-2 pb-3 border-t border-rule max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain"
            >
              <div className="flex flex-col">
                {navLinks.map(({ href, label }) => {
                  const resolvedHref = href === '/' ? '/#experience' : href;
                  // Uses the same normalize() as desktop. The old check here
                  // compared raw strings, so a trailing slash lost the highlight.
                  const isActive = normalize(pathname) === normalize(href);
                  return (
                    <Link
                      key={href}
                      href={resolvedHref}
                      onClick={() => setIsMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`${monoStyles.label} transition-colors px-2 py-3
                        ${isActive
                          ? 'text-ink border-l-2 border-signal -ml-0.5 pl-2.5'
                          : 'text-muted hover:text-ink'
                        }
                      `}
                    >
                      {label}
                    </Link>
                  );
                })}
                <div className="flex items-center gap-4 px-2 pt-3">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className={`${monoStyles.label} text-muted hover:text-signal transition-colors`}
                  >
                    Resume
                  </a>
                  <LinkedInLink onClick={() => setIsMenuOpen(false)} />
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Tap-outside-to-close scrim. Lives outside <nav> because the nav's
          backdrop-filter would otherwise trap this fixed element inside it. */}
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="md:hidden fixed inset-0 z-[35] bg-black/40"
        />
      )}
    </>
  );
} 