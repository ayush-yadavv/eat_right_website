import React from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  icon?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  align = 'left',
  icon,
  className,
}: PageHeaderProps) {
  const isCenter = align === 'center';

  return (
    <section className={cn('space-y-4', isCenter ? 'text-center' : 'text-left', className)}>
      {icon && <div className={cn(isCenter && 'flex justify-center')}>{icon}</div>}
      <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-normal tracking-normal text-text-main text-balance">
        {title}
      </h1>
      {description && (
        <p
          className={cn(
            'text-base md:text-lg text-text-muted leading-relaxed text-pretty',
            isCenter ? 'max-w-xl mx-auto' : 'max-w-3xl'
          )}
        >
          {description}
        </p>
      )}
    </section>
  );
}
