import { cn } from '@/lib/utils';

/*
 * The H1 block at the top of every page except Home, which has its own hero.
 * Keeping it in one component is what makes the pages feel like one site.
 */

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}

export function PageHeader({ title, subtitle, eyebrow, className }: PageHeaderProps) {
  return (
    <div className={cn('border-b border-border', className)}>
      <div className="container flex flex-col gap-4 py-16 md:py-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="text-display-lg">{title}</h1>
        {subtitle && (
          <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
