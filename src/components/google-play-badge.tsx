import Image from 'next/image';
import { siteConfig } from '@/data/site';

export type GooglePlayBadgeVariant = 'pre-register' | 'get-it-on';

const BADGE_ASSETS: Record<
  GooglePlayBadgeVariant,
  { src: string; width: number; height: number; alt: string }
> = {
  'pre-register': {
    src: '/images/badges/pre-register-on-google-play.png',
    width: 270,
    height: 80,
    alt: 'Pre-register on Google Play',
  },
  'get-it-on': {
    src: '/images/badges/get-it-on-google-play.svg',
    width: 239,
    height: 71,
    alt: 'Get it on Google Play',
  },
};

interface GooglePlayBadgeProps {
  variant?: GooglePlayBadgeVariant;
  href?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Renders the unaltered official Google Play badge with at least 1/4 badge height clear space.
 */
export function GooglePlayBadge({
  variant = 'pre-register',
  href = siteConfig.links.playStore,
  className = '',
  imgClassName = 'h-12 w-auto sm:h-[52px]',
}: GooglePlayBadgeProps) {
  const asset = BADGE_ASSETS[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={asset.alt}
      className={`inline-flex shrink-0 items-center justify-center p-3.5 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`.trim()}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        unoptimized
        className={imgClassName}
      />
    </a>
  );
}
