'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, navLinks } from '@/data/site';
import { AnnuraButton } from '@/components/annura-button';
import { Link000 } from '@/components/skiper40';
import { ThemeToggleButton3 } from '@/components/skiper4';

interface SiteHeaderProps {
  isHome?: boolean;
}

export function SiteHeader({ isHome = false }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const resolveHref = (href: string) => {
    if (!isHome && href.startsWith('#')) {
      return `/${href}`;
    }
    return href;
  };

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] md:w-max md:min-w-[42rem] max-w-5xl rounded-full bg-surface/75 backdrop-blur-2xl ring-1 ring-border/80 flex items-center justify-between gap-6 px-5 sm:px-6 py-2.5 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.08)]"
      >
        <Link href="/" className="font-sans font-medium tracking-tight text-lg z-50 whitespace-nowrap">
          {siteConfig.name}
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-text-muted">
          {navLinks.map((link) => (
            <Link000
              key={link.label}
              href={resolveHref(link.href)}
              className="hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              {link.label}
            </Link000>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggleButton3
            variant="circle-blur"
            start="top-right"
            blur={true}
            className="size-9 p-2 rounded-full border border-border/80 bg-surface/80 hover:bg-surface text-text-main"
          />

          <AnnuraButton
            asChild
            variant="default"
            className="hidden sm:inline-flex rounded-full h-10 pl-4 pr-1.5 text-sm font-medium"
          >
            <a
              href={siteConfig.links.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5"
            >
              <span>Pre-Register</span>
              <span className="w-7 h-7 rounded-full bg-primary-foreground/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight className="size-3.5 shrink-0" strokeWidth={1.35} />
              </span>
            </a>
          </AnnuraButton>

          {/* Morphing Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden relative size-9 inline-flex items-center justify-center rounded-full border border-border/80 bg-surface/80 hover:bg-surface text-text-main transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Full-Viewport Glass Navigation Overlay (Mobile) */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 md:hidden backdrop-blur-3xl bg-background/88 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col justify-between px-6 pt-32 pb-12 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-5">
          <span
            className={`inline-flex w-max items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              mobileMenuOpen ? 'translate-y-0 opacity-100 delay-75' : 'translate-y-8 opacity-0'
            }`}
          >
            Navigation
          </span>
          {navLinks.map((link, index) => (
            <Link
              key={link.label}
              href={resolveHref(link.href)}
              onClick={() => setMobileMenuOpen(false)}
              style={{ transitionDelay: mobileMenuOpen ? `${100 + index * 55}ms` : '0ms' }}
              className={`font-heading text-4xl font-normal tracking-normal text-text-main hover:text-primary transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] py-1 ${
                mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div
          style={{ transitionDelay: mobileMenuOpen ? '420ms' : '0ms' }}
          className={`pt-6 border-t border-border/60 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <AnnuraButton asChild variant="default" className="w-full h-14 pl-6 pr-2 justify-between text-sm">
            <a
              href={siteConfig.links.playStore}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between w-full"
            >
              <span>Pre-Register on Google Play</span>
              <span className="w-10 h-10 rounded-full bg-primary-foreground/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.35} />
              </span>
            </a>
          </AnnuraButton>
        </div>
      </div>
    </>
  );
}
