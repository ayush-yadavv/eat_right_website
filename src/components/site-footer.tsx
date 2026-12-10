'use client';

import React from 'react';
import Link from 'next/link';
import { AnnuraLogo } from '@/components/annura-logo';
import { Link000 } from '@/components/skiper40';
import { footerLinks, googleApiNotice, siteConfig } from '@/data/site';
import { openConsentBanner } from '@/lib/consent';
import { cn } from '@/lib/utils';

interface SiteFooterProps {
  /** Renders tighter spacing for subpage content containers (max-w-3xl / max-w-4xl). */
  compact?: boolean;
  /** Shows the Google APIs & Play disclosure below the footer row. */
  showGoogleApiNotice?: boolean;
  className?: string;
}

/**
 * Shared site footer with the Annura AI brand lockup, navigation links,
 * cookie consent trigger, and optional Google APIs disclosure.
 */
export function SiteFooter({
  compact = false,
  showGoogleApiNotice = false,
  className,
}: SiteFooterProps) {
  return (
    <footer
      className={cn(
        'border-t border-border',
        compact ? 'pt-8 pb-4' : 'py-16 px-4 sm:px-6',
        className
      )}
    >
      <div
        className={cn(
          'mx-auto flex flex-col gap-6',
          compact
            ? 'sm:flex-row sm:flex-wrap sm:items-center sm:justify-between'
            : 'max-w-7xl md:flex-row items-center justify-between'
        )}
      >
        <div
          className={cn(
            'flex flex-col gap-2',
            compact ? 'items-center sm:items-start' : 'items-center md:items-start'
          )}
        >
          <Link href="/" className="font-sans font-medium tracking-tight text-lg">
            <AnnuraLogo highlightAccent />
          </Link>
          <p className="text-sm font-medium text-text-muted">{siteConfig.tagLine}</p>
        </div>

        <div
          className={cn(
            'flex flex-wrap justify-center items-center text-sm font-medium text-text-muted',
            compact ? 'gap-x-6 gap-y-2' : 'gap-8'
          )}
        >
          {footerLinks.map((link) => (
            <Link000
              key={link.label}
              href={link.href}
              className="hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              {link.label}
            </Link000>
          ))}
          <button
            type="button"
            onClick={openConsentBanner}
            className="hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
          >
            Cookie settings
          </button>
        </div>

        <p className="text-sm text-text-muted text-center">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>

      {showGoogleApiNotice && (
        <p
          className={cn(
            'mx-auto mt-8 pt-6 border-t border-border/50 text-xs text-text-muted leading-relaxed text-center md:text-left',
            !compact && 'max-w-7xl'
          )}
        >
          {googleApiNotice}
        </p>
      )}
    </footer>
  );
}
