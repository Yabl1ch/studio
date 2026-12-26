import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/siteData';

const NAV_ITEMS = [
  { href: '#services', label: 'Услуги' },
  { href: '#portfolio', label: 'Портфолио' },
  { href: '#agencies', label: 'Агентствам' },
  { href: '#process', label: 'Процесс' },
  { href: '#contacts', label: 'Контакты' },
] as const;

interface NavbarProps {
  onNavigate?: (selector: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <nav
          aria-label="Основная навигация"
          className="ds-nav-shell grid grid-cols-[1fr_auto] items-center gap-3 px-3 py-2 sm:px-4 md:grid-cols-[1fr_auto_1fr]"
        >
          {/* Left: Brand */}
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('#top');
              }
            }}
            className="inline-flex items-center gap-2.5 justify-self-start rounded-full pr-2 text-[var(--text-primary)] no-underline transition-opacity hover:opacity-90"
          >
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={32}
              height={32}
              className="h-8 w-8 rounded-full border border-[rgba(74,222,128,0.45)] object-cover"
            />
            <span className="font-display text-[13px] font-semibold tracking-tight sm:text-sm">
              {PROFILE.brand}
            </span>
          </a>

          {/* Center: Links (strictly centered on desktop) */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(item.href);
                  }
                }}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] no-underline transition-colors hover:bg-[rgba(74,222,128,0.1)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right: CTA */}
          <div className="justify-self-end">
            <a
              href={PROFILE.links.kwork}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn-primary !min-h-[38px] !rounded-full !px-4 !py-2 text-[12.5px] sm:text-[13px]"
            >
              <span>Заказать</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.1} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
