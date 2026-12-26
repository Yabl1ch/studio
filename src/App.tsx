import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  MessageSquare,
  Monitor,
  Presentation,
  Radio,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  AGENCY_OFFERS,
  AGENCY_TERMS_NOTE,
  CONTACT_LINKS,
  HERO_HIGHLIGHTS,
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  PROFILE,
  SERVICES,
  type AgencyOfferItem,
  type ContactLink,
  type PortfolioItem,
  type ProcessStep,
  type ServiceItem,
} from './data/siteData';
import { GitHubIcon, KworkIcon, TelegramIcon } from './components/Icons';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { SpotlightCard } from './components/SpotlightCard';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--accent-primary)]';
  switch (icon) {
    case 'bot':
      return <Bot className={cls} strokeWidth={1.85} />;
    case 'miniapp':
      return <Smartphone className={cls} strokeWidth={1.85} />;
    case 'ai':
      return <Sparkles className={cls} strokeWidth={1.85} />;
    case 'windows':
      return <Monitor className={cls} strokeWidth={1.85} />;
    case 'server':
      return <Server className={cls} strokeWidth={1.85} />;
    case 'landing':
      return <Globe className={cls} strokeWidth={1.85} />;
  }
}

function ProcessIcon({ icon }: { icon: ProcessStep['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--accent-primary)]';
  switch (icon) {
    case 'message':
      return <MessageSquare className={cls} strokeWidth={1.85} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.85} />;
    case 'rocket':
      return <Rocket className={cls} strokeWidth={1.85} />;
  }
}

function ContactIcon({ icon }: { icon: ContactLink['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--accent-primary)]';
  switch (icon) {
    case 'telegram':
      return <TelegramIcon className={cls} />;
    case 'channel':
      return <Radio className={cls} strokeWidth={1.85} />;
    case 'kwork':
      return <KworkIcon className={cls} />;
    case 'github':
      return <GitHubIcon className={cls} />;
  }
}

function AgencyIcon({ icon }: { icon: AgencyOfferItem['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--accent-primary)]';
  switch (icon) {
    case 'layout':
      return <LayoutGrid className={cls} strokeWidth={1.85} />;
    case 'globe':
      return <Globe className={cls} strokeWidth={1.85} />;
    case 'bot':
      return <Bot className={cls} strokeWidth={1.85} />;
    case 'presentation':
      return <Presentation className={cls} strokeWidth={1.85} />;
  }
}

function ProjectCard({
  project,
  horizontal = false,
  tabIndex,
  eager = false,
}: {
  project: PortfolioItem;
  horizontal?: boolean;
  tabIndex?: number;
  eager?: boolean;
}) {
  const cta = project.demoUrl ? (
    <a
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      className="ds-btn-primary !min-h-[40px] w-full !rounded-[12px] !py-2 text-[13.5px]"
    >
      <span>{project.demoLabel ?? 'Открыть демо'}</span>
      <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.1} />
    </a>
  ) : (
    <a
      href={PROFILE.links.channel}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      className="ds-btn-secondary !min-h-[40px] w-full !rounded-[12px] !py-2 text-[13px]"
    >
      <span>Обзор в канале</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={2} />
    </a>
  );

  if (horizontal) {
    return (
      <SpotlightCard cornerMarks className="h-full p-4 sm:p-5 lg:p-6">
        <div className="grid h-full grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-[rgba(134,239,172,0.18)] bg-[#07130E] lg:col-span-7">
            <img
              src={project.image}
              alt={`Превью проекта ${project.title}`}
              width={800}
              height={450}
              loading="lazy"
              className="ds-preview-zoom h-full w-full object-cover object-top"
            />
            <span className="font-mono-hud absolute top-2.5 left-2.5 rounded-full border border-[rgba(134,239,172,0.28)] bg-[rgba(6,16,12,0.84)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-bright)] backdrop-blur-md">
              {project.category}
            </span>
          </div>

          <div className="flex h-full flex-col justify-between gap-5 px-1 lg:col-span-5 lg:py-1">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-hud rounded-full border border-[rgba(74,222,128,0.26)] bg-[rgba(74,222,128,0.1)] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-bright)]">
                  Флагман · {project.index}
                </span>
              </div>
              <h3 className="font-display mt-3 text-[clamp(1.15rem,2vw,1.55rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="mt-3 text-[14.2px] leading-[1.64] text-[var(--text-secondary)]">
                {project.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[rgba(134,239,172,0.15)] bg-[rgba(4,12,9,0.56)] px-2.5 py-1 text-[11.5px] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="border-t border-[var(--glass-hairline)] pt-4">{cta}</div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard className="h-full p-4 sm:p-5">
      <div className="flex h-full flex-col justify-between gap-4">
        <div>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-[rgba(134,239,172,0.15)] bg-[#07130E]">
            <img
              src={project.image}
              alt={`Превью проекта ${project.title}`}
              width={800}
              height={450}
              loading={eager ? 'eager' : 'lazy'}
              className="ds-preview-zoom h-full w-full object-cover object-top"
            />
            <span className="font-mono-hud absolute top-2.5 left-2.5 rounded-full border border-[rgba(134,239,172,0.22)] bg-[rgba(6,16,12,0.82)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-bright)] backdrop-blur-md">
              {project.category}
            </span>
          </div>

          <div className="mt-4 px-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[16.5px] font-semibold leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
                {project.title}
              </h3>
              <span className="font-mono-hud shrink-0 pt-0.5 text-[11px] text-[var(--text-muted)]">
                {project.index}
              </span>
            </div>
            <p className="mt-2 text-[13.8px] leading-[1.6] text-[var(--text-secondary)]">
              {project.description}
            </p>
          </div>
        </div>

        <div className="space-y-3.5 px-1 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[rgba(134,239,172,0.13)] bg-[rgba(4,12,9,0.52)] px-2.5 py-1 text-[11.5px] text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="border-t border-[var(--glass-hairline)] pt-3.5">{cta}</div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const featuredProjects = PORTFOLIO_PROJECTS.filter((item) => item.featured);
  const extraProjects = PORTFOLIO_PROJECTS.filter((item) => !item.featured);
  const flagshipProject = featuredProjects[0];
  const gridFlagships = featuredProjects.slice(1);

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktopPointer || prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((selector: string) => {
    if (selector === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.querySelector<HTMLElement>(selector);
    if (!target) {
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -88, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div id="top" className="ds-canvas min-h-[100dvh] pb-10">
      <Navbar onNavigate={handleNavigate} />

      <main className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6 sm:pt-8">
        {/* HERO BENTO */}
        <section aria-label="Представление" className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          <Reveal immediate className="min-w-0 lg:col-span-8">
            <SpotlightCard
              interactive={false}
              sweep={false}
              cornerMarks
              className="h-full p-5 sm:p-8 lg:p-9"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                    <div className="relative shrink-0">
                      <div
                        className="rounded-full p-[3px]"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(74, 222, 128, 0.85), rgba(34, 197, 94, 0.35))',
                          boxShadow: '0 0 28px rgba(74, 222, 128, 0.28)',
                        }}
                      >
                        <img
                          src={PROFILE.avatar}
                          alt={PROFILE.name}
                          width={88}
                          height={88}
                          className="block h-[72px] w-[72px] rounded-full bg-[#06100C] object-cover sm:h-[86px] sm:w-[86px]"
                        />
                      </div>
                    </div>

                    <div className="flex min-w-0 flex-col gap-2">
                      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(74,222,128,0.28)] bg-[rgba(74,222,128,0.1)] px-3 py-1">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          style={{ boxShadow: '0 0 10px rgba(74, 222, 128, 0.85)' }}
                          aria-hidden="true"
                        />
                        <span className="font-mono-hud text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-bright)] sm:text-[11px]">
                          {PROFILE.roleBadge}
                        </span>
                      </div>

                      <h1 className="font-display text-[clamp(1.38rem,3.5vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
                        {PROFILE.name}
                      </h1>
                    </div>
                  </div>

                  <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.66] text-[var(--text-secondary)] sm:mt-6 sm:text-[16.5px]">
                    {PROFILE.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--glass-hairline)] pt-5 sm:gap-2">
                    {['Python / Telegram API', 'React / TypeScript', 'Mini Apps', 'Discord-боты', 'Windows / Chrome', 'VPS 24/7'].map(
                      (stack) => (
                        <span
                          key={stack}
                          className="font-mono-hud rounded-full border border-[rgba(134,239,172,0.16)] bg-[rgba(4,12,9,0.56)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--text-secondary)]"
                        >
                          {stack}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                {/* 3 main CTAs */}
                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={PROFILE.links.kwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-primary w-full !px-4 !py-2.5 text-[13px] sm:w-auto sm:text-[13.5px]"
                  >
                    <KworkIcon className="h-[16px] w-[16px] shrink-0" />
                    <span>Заказать на Kwork</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  </a>

                  <a
                    href={PROFILE.links.miniApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-secondary w-full !px-3.5 !py-2.5 text-[13px] sm:w-auto sm:text-[13.5px]"
                  >
                    <Smartphone className="h-[16px] w-[16px] shrink-0 text-[var(--accent-primary)]" strokeWidth={1.9} />
                    <span>Попробовать Mini App в Telegram</span>
                  </a>

                  <a
                    href={PROFILE.links.channel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-secondary w-full !px-3.5 !py-2.5 text-[13px] sm:w-auto sm:text-[13.5px]"
                  >
                    <TelegramIcon className="h-[16px] w-[16px] shrink-0 text-[var(--accent-primary)]" />
                    <span>Канал с работами</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Hero Summary Bento */}
          <Reveal immediate delay={0.08} className="min-w-0 lg:col-span-4">
            <SpotlightCard
              interactive={false}
              sweep={false}
              className="h-full p-5 sm:p-6"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3">
                    <span className="font-mono-hud text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      Yabl1ch Studio
                    </span>
                    <span className="font-mono-hud text-[11px] font-medium text-[var(--accent-primary)]">
                      6 направлений
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    {HERO_HIGHLIGHTS.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[18px] border border-[rgba(134,239,172,0.13)] bg-[rgba(4,12,9,0.56)] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-hud text-[10.5px] uppercase tracking-[0.09em] text-[var(--text-muted)]">
                            {item.label}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-bright)]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={2} />
                            {item.value}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={PROFILE.links.miniApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-[16px] border border-[rgba(74,222,128,0.24)] bg-[rgba(74,222,128,0.09)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[rgba(74,222,128,0.48)] hover:bg-[rgba(74,222,128,0.15)]"
                >
                  <span>Интерактивный расчёт бюджета</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* SECTION 01: SERVICES */}
        <section id="services" aria-labelledby="services-heading" className="mt-16 sm:mt-20">
          <Reveal>
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <span className="ds-section-eyebrow">01 / Услуги</span>
                <h2
                  id="services-heading"
                  className="font-display text-[clamp(1.4rem,2.5vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
                >
                  Направления разработки
                </h2>
              </div>
              <p className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
                Ориентировочные стартовые цены с прямыми ссылками на кворки. Точную оценку даю после короткого обсуждения задачи.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.045} className="h-full min-w-0">
                <a
                  href={service.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full text-inherit no-underline"
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="ds-icon-lift flex h-11 w-11 items-center justify-center rounded-[14px] border border-[rgba(134,239,172,0.18)] bg-[rgba(74,222,128,0.1)]">
                            <ServiceIcon icon={service.icon} />
                          </div>
                          <span className="font-mono-hud rounded-full border border-[rgba(74,222,128,0.28)] bg-[rgba(74,222,128,0.11)] px-3 py-1 text-[12px] font-semibold text-[var(--accent-bright)]">
                            {service.priceFrom}
                          </span>
                        </div>

                        <div className="mt-5">
                          <span className="font-mono-hud text-[10.5px] uppercase tracking-[0.11em] text-[var(--text-muted)]">
                            {service.index} / Kwork
                          </span>
                          <h3 className="font-display mt-1.5 text-[16.5px] font-semibold leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
                            {service.title}
                          </h3>
                          <p className="mt-2.5 text-[14px] leading-[1.62] text-[var(--text-secondary)]">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[rgba(134,239,172,0.13)] bg-[rgba(4,12,9,0.52)] px-2.5 py-1 text-[11.5px] text-[var(--text-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-[var(--glass-hairline)] pt-3.5 text-[13px] font-medium text-[var(--accent-bright)]">
                          <span>Открыть кворк</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={2}
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 02: PORTFOLIO */}
        <section id="portfolio" aria-labelledby="portfolio-heading" className="mt-16 sm:mt-20">
          <Reveal>
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <span className="ds-section-eyebrow">02 / Портфолио</span>
                <h2
                  id="portfolio-heading"
                  className="font-display text-[clamp(1.4rem,2.5vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
                >
                  Избранные работы и живые демо
                </h2>
              </div>
              <p className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
                Десять разноплановых коммерческих продуктов на первом плане — от Telegram Mini App, юнит-экономики WB/Ozon и квизов до B2B-каталогов и карт. Ещё {extraProjects.length} работ спрятаны ниже.
              </p>
            </div>
          </Reveal>

          {flagshipProject && (
            <Reveal className="mb-4 min-w-0 sm:mb-5">
              <ProjectCard project={flagshipProject} horizontal />
            </Reveal>
          )}

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {gridFlagships.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04} className="h-full min-w-0">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          {extraProjects.length > 0 && (
            <div className="mt-5 sm:mt-6">
              {showAllProjects && (
                <div
                  id="portfolio-extra-grid"
                  className="ds-expand-panel grid grid-cols-1 gap-4 pt-1 pb-2 sm:gap-5 md:grid-cols-2 lg:grid-cols-3"
                >
                  {extraProjects.map((project) => (
                    <div key={project.id} className="h-full min-w-0">
                      <ProjectCard project={project} eager />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAllProjects}
                  aria-controls="portfolio-extra-grid"
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  className="ds-btn-secondary !rounded-full !px-6 !py-2.5 text-[13.5px]"
                >
                  <span>
                    {showAllProjects
                      ? 'Свернуть дополнительные работы'
                      : `Показать остальные ${extraProjects.length} работ`}
                  </span>
                  {showAllProjects ? (
                    <ChevronUp className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={2} />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={2} />
                  )}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* SECTION 03: FOR DIGITAL AGENCIES */}
        <section id="agencies" aria-labelledby="agencies-heading" className="mt-16 sm:mt-20">
          <Reveal>
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <span className="ds-section-eyebrow">03 / Для агентств</span>
                <h2
                  id="agencies-heading"
                  className="font-display text-[clamp(1.38rem,2.4vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
                >
                  Для digital-агентств и студий
                </h2>
              </div>
              <p className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
                Быстрый субподряд без срывов и конструкторов. Прозрачные вилки для расчёта с клиентом до старта.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {AGENCY_OFFERS.map((offer, idx) => (
              <Reveal key={offer.id} delay={idx * 0.045} className="h-full min-w-0">
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="ds-icon-lift flex h-10 w-10 items-center justify-center rounded-[12px] border border-[rgba(134,239,172,0.18)] bg-[rgba(74,222,128,0.1)]">
                          <AgencyIcon icon={offer.icon} />
                        </div>
                        <span className="font-mono-hud text-[11px] text-[var(--text-muted)]">
                          {offer.index}
                        </span>
                      </div>

                      <h3 className="font-display mt-4 text-[15.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
                        {offer.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-[1.58] text-[var(--text-secondary)]">
                        {offer.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {offer.link && (
                        <a
                          href={offer.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--accent-bright)] no-underline transition-colors hover:text-[var(--text-primary)]"
                        >
                          <span>{offer.link.label}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={2}
                          />
                        </a>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-hairline)] pt-3.5">
                        <span className="font-mono-hud text-[13.5px] font-semibold text-[var(--accent-bright)]">
                          {offer.price}
                        </span>
                        <span className="font-mono-hud inline-flex items-center gap-1 rounded-full border border-[rgba(74,222,128,0.22)] bg-[rgba(74,222,128,0.09)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-mint)]">
                          <Clock className="h-3 w-3 text-[var(--accent-primary)]" strokeWidth={2} />
                          {offer.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-4 sm:mt-5">
            <SpotlightCard interactive={false} sweep={false} className="p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[rgba(74,222,128,0.26)] bg-[rgba(74,222,128,0.12)]">
                    <ShieldCheck className="h-5 w-5 text-[var(--accent-primary)]" strokeWidth={1.9} />
                  </div>
                  <p className="max-w-[68ch] text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {AGENCY_TERMS_NOTE}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
                  <a
                    href={PROFILE.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-primary w-full !px-5 !py-2.5 text-[13.5px] sm:w-auto"
                  >
                    <TelegramIcon className="h-[16px] w-[16px] shrink-0" />
                    <span>Обсудить субподряд</span>
                  </a>
                  <a
                    href="./Subcontract_Price_2027.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-secondary w-full !px-4 !py-2.5 text-[13.5px] sm:w-auto"
                  >
                    <FileText className="h-[16px] w-[16px] shrink-0 text-[var(--accent-primary)]" strokeWidth={1.9} />
                    <span>Прайс для агентств (PDF)</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* SECTION 04: PROCESS */}
        <section id="process" aria-labelledby="process-heading" className="mt-16 sm:mt-20">
          <Reveal>
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <span className="ds-section-eyebrow">04 / Процесс</span>
                <h2
                  id="process-heading"
                  className="font-display text-[clamp(1.4rem,2.5vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
                >
                  Как проходит работа
                </h2>
              </div>
              <p className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
                Три понятных этапа без лишней переписки и скрытых условий.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05} className="h-full min-w-0">
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="ds-icon-lift flex h-11 w-11 items-center justify-center rounded-[14px] border border-[rgba(134,239,172,0.18)] bg-[rgba(74,222,128,0.1)]">
                        <ProcessIcon icon={step.icon} />
                      </div>
                      <span className="font-mono-hud text-[22px] font-semibold tracking-tight text-[rgba(134,239,172,0.34)]">
                        {step.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.62] text-[var(--text-secondary)]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 05: CONTACTS & FOOTER */}
        <section id="contacts" aria-labelledby="contacts-heading" className="mt-16 sm:mt-20">
          <Reveal>
            <SpotlightCard
              interactive={false}
              sweep={false}
              cornerMarks
              className="p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-3">
                  <span className="ds-section-eyebrow">05 / Контакты</span>
                  <h2
                    id="contacts-heading"
                    className="font-display text-[clamp(1.4rem,2.5vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
                  >
                    Обсудим вашу задачу
                  </h2>
                  <p className="max-w-[54ch] text-[14.5px] leading-[1.62] text-[var(--text-secondary)]">
                    Напишите в Telegram или оформите заказ через Kwork. Отвечу с предложением по реализации, сроками и бюджетом.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={PROFILE.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-primary text-[14px]"
                  >
                    <TelegramIcon className="h-[18px] w-[18px]" />
                    <span>Написать в Telegram</span>
                  </a>
                  <a
                    href={PROFILE.links.kwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-secondary text-[14px]"
                  >
                    <KworkIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
                    <span>Профиль Kwork</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-4 rounded-[18px] border border-[rgba(134,239,172,0.15)] bg-[rgba(4,12,9,0.58)] p-4 text-inherit no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(74,222,128,0.44)] hover:bg-[rgba(16,38,28,0.75)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[rgba(134,239,172,0.18)] bg-[rgba(74,222,128,0.1)]">
                        <ContactIcon icon={link.icon} />
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--text-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                        strokeWidth={2}
                      />
                    </div>
                    <div>
                      <div className="font-display text-[14.5px] font-semibold text-[var(--text-primary)]">
                        {link.label}
                      </div>
                      <div className="font-mono-hud mt-0.5 text-[11.5px] text-[var(--accent-bright)]">
                        {link.handle}
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-[1.48] text-[var(--text-muted)]">
                        {link.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-3 px-2 py-4 text-[12.5px] text-[var(--text-muted)] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.brand}
              width={24}
              height={24}
              className="h-6 w-6 rounded-full border border-[rgba(74,222,128,0.4)] object-cover"
            />
            <span className="font-display text-[12.5px] font-medium text-[var(--text-secondary)]">
              {PROFILE.brand}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={PROFILE.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--accent-bright)]"
            >
              Telegram
            </a>
            <a
              href={PROFILE.links.channel}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--accent-bright)]"
            >
              Канал
            </a>
            <a
              href={PROFILE.links.kwork}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--accent-bright)]"
            >
              Kwork
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--accent-bright)]"
            >
              GitHub
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
