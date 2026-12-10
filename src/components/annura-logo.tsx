import Image from 'next/image';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

interface AnnuraLogoProps {
  className?: string;
  iconClassName?: string;
  highlightAccent?: boolean;
}

/**
 * Renders the Annura icon mark paired with the Annura AI wordmark.
 */
export function AnnuraLogo({
  className,
  iconClassName = 'h-6 w-auto shrink-0',
  highlightAccent = false,
}: AnnuraLogoProps) {
  return (
    <span className={cn('inline-flex items-baseline gap-2', className)}>
      <Image
        src={siteConfig.logo}
        alt=""
        width={615}
        height={865}
        unoptimized
        aria-hidden="true"
        className={cn('translate-y-[0.04em]', iconClassName)}
      />
      <span className="leading-none">
        {highlightAccent ? (
          <>
            {siteConfig.name.substring(0, 3)}
            <span className="text-primary">{siteConfig.name.substring(3)}</span>
          </>
        ) : (
          siteConfig.name
        )}
      </span>
    </span>
  );
}
