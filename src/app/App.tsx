import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from 'react';
import {
  availability,
  experience,
  highlights,
  profile,
  projects,
  skillGroups,
  type CareerItem,
  type Locale,
} from '../content';
import { cases } from '../content/cases';
import { notePath } from '../content/notes';
import { copy } from './copy';
import { basePath, localePath, pageKind, pdfFileName, pdfPath } from './routes';
import { CopyButton } from './copy-tools';
import { formatAboutForClipboard, formatExperienceForClipboard } from './resume-text';
import { approvedContactEmail, buildContactLinks, type ContactLink } from './contact';
import { EvolutionPage } from './EvolutionPage';
import { NotesPage } from './NotesPage';
import { BrandMark } from './BrandMark';

type Theme = 'system' | 'light' | 'dark';

const themes: Theme[] = ['system', 'light', 'dark'];

type NavigationStatus = 'beta';
interface NavigationItem {
  id: 'resume' | 'projects' | 'preparation' | 'notes';
  status?: NavigationStatus;
}

const navigationItems: readonly NavigationItem[] = [
  { id: 'resume' },
  { id: 'projects' },
  { id: 'preparation', status: 'beta' },
  { id: 'notes', status: 'beta' },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

function OrbitIcon() {
  return (
    <svg className="orbit-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle className="orbit-core" cx="12" cy="12" r="1.8" />
      <g className="orbit-ring orbit-ring-one">
        <ellipse cx="12" cy="12" rx="9" ry="4.5" />
        <circle cx="20.4" cy="10.4" r="1" />
      </g>
      <g className="orbit-ring orbit-ring-two">
        <ellipse cx="12" cy="12" rx="4.5" ry="9" transform="rotate(38 12 12)" />
        <circle cx="7.2" cy="5.6" r="0.85" />
      </g>
    </svg>
  );
}

function ProfilePortrait({
  locale,
  onTripleActivate,
}: {
  locale: Locale;
  onTripleActivate: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const activationCount = useRef(0);
  const resetTimer = useRef<number | undefined>(undefined);
  const longPressTimer = useRef<number | undefined>(undefined);
  const ignoreNextClick = useRef(false);
  const alt = locale === 'ru' ? 'Портрет Евгения Новикова' : 'Portrait of Eugene Novikov';
  const copyModeHint =
    locale === 'ru'
      ? 'Трижды нажмите, удерживайте на сенсорном экране или нажмите Shift+Enter для режима копирования'
      : 'Activate three times, touch and hold, or press Shift+Enter for copy mode';

  useEffect(
    () => () => {
      if (resetTimer.current !== undefined) window.clearTimeout(resetTimer.current);
      if (longPressTimer.current !== undefined) window.clearTimeout(longPressTimer.current);
    },
    [],
  );

  function activate() {
    if (ignoreNextClick.current) {
      ignoreNextClick.current = false;
      return;
    }
    activationCount.current += 1;
    if (resetTimer.current !== undefined) window.clearTimeout(resetTimer.current);
    if (activationCount.current === 3) {
      activationCount.current = 0;
      resetTimer.current = undefined;
      onTripleActivate();
      return;
    }
    resetTimer.current = window.setTimeout(() => {
      activationCount.current = 0;
      resetTimer.current = undefined;
    }, 1_500);
  }

  function clearLongPress() {
    if (longPressTimer.current !== undefined) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = undefined;
  }

  return (
    <button
      type="button"
      className="profile-portrait"
      aria-label={alt}
      title={copyModeHint}
      onClick={activate}
      onKeyDown={(event) => {
        if (event.shiftKey && event.key === 'Enter') {
          event.preventDefault();
          onTripleActivate();
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType === 'mouse') return;
        clearLongPress();
        longPressTimer.current = window.setTimeout(() => {
          ignoreNextClick.current = true;
          longPressTimer.current = undefined;
          onTripleActivate();
        }, 700);
      }}
      onPointerUp={clearLongPress}
      onPointerCancel={clearLongPress}
      onPointerLeave={clearLongPress}
    >
      {failed ? (
        <span className="profile-initials" role="img" aria-label={alt}>
          {locale === 'ru' ? 'ЕН' : 'EN'}
        </span>
      ) : (
        <img
          src={basePath('profile.jpg')}
          width="640"
          height="640"
          alt={alt}
          onError={() => setFailed(true)}
        />
      )}
    </button>
  );
}

function ContactIcon({ service }: { service: 'email' | 'telegram' | 'whatsapp' | 'github' }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      {service === 'email' ? (
        <path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />
      ) : service === 'telegram' ? (
        <path d="M3 11.5 21 4l-3.5 16-6-5-3 3 .5-4 8-7-10 6z" />
      ) : service === 'whatsapp' ? (
        <path d="M12 3a8.5 8.5 0 0 0-7.3 12.9L4 21l5-1.4A8.5 8.5 0 1 0 12 3zm-3 5.5c.5 3 2.5 5 5.5 6l1.5-1 2 1.5c-.5 2-2 2.5-3.5 2-4-1-6.5-3.5-7.5-7.5-.5-1.5 0-3 2-3.5l1.5 2z" />
      ) : (
        <path d="M12 3a9 9 0 0 0-3 17.5v-2c-2 .4-2.5-.8-2.5-.8-.3-.9-.8-1.1-.8-1.1-.7-.5 0-.5 0-.5.8 0 1.2.8 1.2.8.7 1.2 1.8.9 2.2.7.1-.5.3-.9.5-1.1-1.7-.2-3.5-.9-3.5-4a3.2 3.2 0 0 1 .8-2.2c-.1-.2-.4-1 .1-2.2 0 0 .7-.2 2.3.8a8 8 0 0 1 4.2 0c1.6-1 2.3-.8 2.3-.8.5 1.2.2 2 .1 2.2.6.6.8 1.4.8 2.2 0 3.1-1.8 3.8-3.5 4 .3.2.5.7.5 1.4v2.6A9 9 0 0 0 12 3z" />
      )}
    </svg>
  );
}

export interface ContactLauncherHandle {
  open: (opener?: HTMLElement) => void;
  close: () => void;
}

const ContactLauncher = forwardRef(function ContactLauncher(
  { locale }: { locale: Locale },
  ref: Ref<ContactLauncherHandle>,
) {
  const [open, setOpen] = useState(false);
  const [restoreTarget, setRestoreTarget] = useState<HTMLElement | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement>(null);
  const links = buildContactLinks(locale);
  const t = copy[locale];

  useImperativeHandle(
    ref,
    () => ({
      open: (opener) => {
        const target = opener ?? launcherRef.current;
        openerRef.current = target;
        setRestoreTarget(target);
        setOpen(true);
      },
      close: () => setOpen(false),
    }),
    [],
  );

  const closeAndRestoreFocus = useCallback(() => {
    const opener = openerRef.current ?? restoreTarget ?? launcherRef.current;
    setOpen(false);
    window.setTimeout(() => opener?.focus(), 0);
  }, [restoreTarget]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeAndRestoreFocus();
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (
        !panelRef.current?.contains(event.target as Node) &&
        !launcherRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
    };
  }, [closeAndRestoreFocus, open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(approvedContactEmail);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  return (
    <div className="contact-launcher">
      <section
        ref={panelRef}
        className="contact-panel"
        id="contact-panel"
        aria-labelledby="contact-panel-title"
        hidden={!open}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          closeAndRestoreFocus();
        }}
      >
        <h2 id="contact-panel-title">{locale === 'ru' ? 'Связаться со мной' : 'Contact me'}</h2>
        <ul>
          {links.map((link: ContactLink) => (
            <li key={link.label}>
              <a
                href={link.href}
                rel={link.href.startsWith('https://') ? 'noopener noreferrer' : undefined}
                onClick={() => setOpen(false)}
              >
                <ContactIcon service={link.channel === 'email' ? 'email' : link.channel} />
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <button className="contact-copy" type="button" onClick={() => void copyEmail()}>
          {copyState === 'copied'
            ? t.copied
            : copyState === 'failed'
              ? t.copyFailed
              : `${t.copy}: ${approvedContactEmail}`}
        </button>
      </section>
      <button
        ref={launcherRef}
        className="contact-launcher-button"
        type="button"
        aria-expanded={open}
        aria-controls="contact-panel"
        aria-label={locale === 'ru' ? 'Связаться со мной' : 'Contact me'}
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          openerRef.current = launcherRef.current;
          setRestoreTarget(launcherRef.current);
          setOpen(true);
        }}
      >
        <ContactIcon service="email" />
        <span>{locale === 'ru' ? 'Связаться' : 'Contact'}</span>
      </button>
    </div>
  );
});

function AboutContactButton({
  locale,
  onOpen,
}: {
  locale: Locale;
  onOpen: (opener: HTMLElement) => void;
}) {
  return (
    <div className="profile-contacts" id="contacts" aria-labelledby="contacts-title">
      <h3 id="contacts-title" className="visually-hidden">
        {copy[locale].contact}
      </h3>
      <button
        className="about-contact-button"
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
      >
        <ContactIcon service="email" />
        {locale === 'ru' ? 'Связаться со мной' : 'Contact me'}
      </button>
    </div>
  );
}

function ProjectCards({
  locale,
  includeExperiments = false,
}: {
  locale: Locale;
  includeExperiments?: boolean;
}) {
  const t = copy[locale];
  const stageLabel = {
    released: t.released,
    'in-progress': t.inProgress,
    concept: t.concept,
  } as const;
  const renderCards = (items: typeof projects) => (
    <div className="project-grid">
      {items.map((project) => (
        <article className="project-card" key={project.slug}>
          <div className="project-heading">
            <div>
              <p className="project-category">{t.projectCategory[project.category]}</p>
              <h3>{project.title[locale]}</h3>
            </div>
            <span className={`stage stage-${project.stage}`}>{stageLabel[project.stage]}</span>
          </div>
          <p>{project.summary[locale]}</p>
          {project.status && <p className="project-status">{project.status[locale]}</p>}
          {project.tech.length > 0 && (
            <ul className="tags" aria-label={t.skills}>
              {project.tech.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          )}
          {(project.demoUrl !== undefined || project.githubUrl !== undefined) && (
            <div className="project-links">
              {project.demoUrl && (
                <a className="text-link" href={project.demoUrl} rel="noopener noreferrer">
                  {t.openApp} <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.githubUrl && (
                <a className="text-link" href={project.githubUrl} rel="noopener noreferrer">
                  {t.github} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
  const implemented = projects.filter(({ stage }) => stage !== 'concept');
  const experiments = projects.filter(({ stage }) => stage === 'concept');

  return (
    <>
      {renderCards(implemented)}
      {includeExperiments && experiments.length > 0 && (
        <section className="project-experiments" aria-labelledby="experiments-title">
          <h2 id="experiments-title">{t.experiments}</h2>
          <p className="projects-intro">{t.experimentsDetail}</p>
          {renderCards(experiments)}
        </section>
      )}
    </>
  );
}

function ThemeButton({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<Theme>('system');
  const t = copy[locale];
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      // Hydration must initially match SSR; synchronize the persisted external value afterward.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch {
      /* Theme selection still works when storage is unavailable. */
    }
    const frame = window.requestAnimationFrame(() =>
      document.documentElement.classList.add('theme-transitions-ready'),
    );
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function cycleTheme() {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length] ?? 'system';
    setTheme(next);
    if (next === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* Keep the in-memory choice in privacy-restricted browsers. */
    }
  }

  return (
    <button
      type="button"
      className="theme-button"
      onClick={cycleTheme}
      aria-label={`${t.theme}: ${t[theme]}`}
    >
      <span aria-hidden="true">◐</span> {t.theme}: {t[theme]}
    </button>
  );
}

function month(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}-01T00:00:00Z`));
}

function ExperiencePeriod({ item, locale }: { item: CareerItem; locale: Locale }) {
  if (item.datePrecision === 'approximate' && item.end) {
    return (
      <>
        <time dateTime={item.start}>{item.start.slice(0, 4)}</time>–
        <time dateTime={item.end}>{item.end.slice(0, 4)}</time>
      </>
    );
  }
  return (
    <>
      <time dateTime={item.start}>{month(item.start, locale)}</time>
      <span aria-hidden="true"> — </span>
      {item.end ? <time dateTime={item.end}>{month(item.end, locale)}</time> : copy[locale].present}
    </>
  );
}

export function App({
  locale: initialLocale,
  page,
  enableEvolution = false,
  interviewComponent: InterviewComponent,
}: {
  locale: Locale;
  page: string;
  enableEvolution?: boolean;
  interviewComponent?: React.ComponentType<{
    locale: Locale;
    slug?: string;
    view?: 'home' | 'topics' | 'topic' | 'practice' | 'paths' | 'session';
  }>;
}) {
  const kind = pageKind(page, enableEvolution);
  const [locale, setLocale] = useState(initialLocale);
  const t = copy[locale];
  const otherLocale = locale === 'ru' ? 'en' : 'ru';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const contactLauncherRef = useRef<ContactLauncherHandle>(null);
  const [activeSection, setActiveSection] = useState('about');
  const [copyMode, setCopyMode] = useState(false);
  const languageHref =
    kind === 'notes' || kind === 'note'
      ? notePath(otherLocale, kind === 'note' ? page.replace(/^notes\//, '') : undefined)
      : kind.startsWith('interview')
        ? localePath(otherLocale, page)
        : localePath(otherLocale, kind === 'not-found' ? '' : page);
  function syncLocaleLink(event: React.SyntheticEvent<HTMLAnchorElement>) {
    if (kind === 'interview-session')
      event.currentTarget.href = `${localePath(otherLocale, page)}${window.location.search}`;
  }
  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    closeOnDesktop();
    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (kind !== 'resume') return undefined;
    const updateHeaderHeight = () => {
      const height = headerRef.current?.getBoundingClientRect().height ?? 0;
      document.documentElement.style.setProperty('--site-header-height', `${height}px`);
    };
    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    if (headerRef.current) observer.observe(headerRef.current);
    window.addEventListener('resize', updateHeaderHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, [kind]);

  useEffect(() => {
    if (kind !== 'resume') return undefined;
    const sectionIds = ['about', 'experience', 'cases', 'projects', 'skills', 'education'] as const;
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
      const navigation = document.querySelector<HTMLElement>('.section-navigation');
      const threshold = headerHeight + (navigation?.getBoundingClientRect().height ?? 0) + 12;
      let current: (typeof sectionIds)[number] = sectionIds[0];
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sectionIds[sectionIds.length - 1];
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [kind]);

  useEffect(() => {
    if (kind === 'evolution')
      void import('./evolution').then(({ enhanceEvolution }) => enhanceEvolution());
    if (kind === 'notes' || kind === 'note') {
      const requestedLocale = new URLSearchParams(window.location.search).get('lang');
      if (requestedLocale === 'ru' || requestedLocale === 'en') {
        const timer = window.setTimeout(() => setLocale(requestedLocale), 0);
        return () => window.clearTimeout(timer);
      }
    }
    return undefined;
  }, [kind]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header ref={headerRef} className="site-header">
        <div className="header-inner">
          <a className="wordmark" href={localePath(locale)}>
            <BrandMark />
            <span>
              {profile.name[locale]}
              <small>{profile.role[locale]}</small>
            </span>
          </a>
          <nav
            id="site-navigation"
            className={`site-navigation${menuOpen ? ' is-open' : ''}`}
            aria-label={t.navigation}
          >
            {navigationItems.map((item) => {
              const itemData = {
                resume: {
                  href: localePath(locale),
                  label: t.resume,
                  current: kind === 'resume',
                },
                projects: {
                  href: localePath(locale, 'projects'),
                  label: t.projects,
                  current: kind === 'projects',
                },
                preparation: {
                  href: localePath(locale, 'interview'),
                  label: t.preparation,
                  current: kind.startsWith('interview'),
                },
                notes: {
                  href: notePath(locale),
                  label: t.notes,
                  current: kind === 'notes' || kind === 'note',
                },
              }[item.id];
              return (
                <a
                  key={item.id}
                  href={itemData.href}
                  aria-current={itemData.current ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{itemData.label}</span>
                  {item.status === 'beta' && <span className="navigation-status">BETA</span>}
                </a>
              );
            })}

            {enableEvolution && (
              <a
                className="evolution-link"
                href={localePath(locale, 'evolution')}
                aria-label={`Evolution — ${t.openEvolution}`}
                title={t.openEvolution}
                aria-current={kind === 'evolution' ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <OrbitIcon />
                <span>Evolution</span>
              </a>
            )}
            <ThemeButton locale={locale} />
          </nav>
          <a
            className="language-switcher"
            href={languageHref}
            onFocus={syncLocaleLink}
            onPointerDown={syncLocaleLink}
            onContextMenu={syncLocaleLink}
            onClick={(event) => {
              setMenuOpen(false);
              syncLocaleLink(event);
            }}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={
              otherLocale === 'en' ? 'EN — Switch to English' : 'RU — Переключить на русский'
            }
          >
            {otherLocale === 'en' ? 'EN' : 'RU'}
          </a>
          <button
            ref={menuButtonRef}
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            onClick={() => {
              setMenuOpen((open) => !open);
              contactLauncherRef.current?.close();
            }}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="main-content">
        {kind === 'resume' ? (
          <>
            <section className="hero" aria-labelledby="resume-title">
              <p className="eyebrow">{profile.role[locale]}</p>
              <div className="hero-title-row">
                <h1 id="resume-title">
                  {profile.name[locale]}
                  <span className="accent" aria-hidden="true">
                    .
                  </span>
                </h1>
                <p
                  className="availability-status"
                  data-animated={availability.status === 'available' ? 'true' : undefined}
                >
                  <span className="availability-dot" aria-hidden="true">
                    ●
                  </span>
                  <span className="availability-label">{availability.label[locale]}</span>
                </p>
              </div>
              <div className="hero-bottom">
                <div>
                  <p className="hero-context">React / TypeScript / Frontend</p>
                </div>
                <a className="button primary" href={pdfPath(locale)} download={pdfFileName(locale)}>
                  {t.download}
                  <span aria-hidden="true"> ↓</span>
                </a>
              </div>
            </section>
            <nav className="section-navigation" aria-label={t.resume}>
              {(['about', 'experience', 'cases', 'projects', 'skills', 'education'] as const).map(
                (section) => (
                  <a
                    key={section}
                    href={`#${section}`}
                    aria-current={activeSection === section ? 'location' : undefined}
                    onClick={() => setActiveSection(section)}
                  >
                    {t[section]}
                  </a>
                ),
              )}
            </nav>
            <section className="profile-section" id="about" aria-labelledby="about-title">
              <ProfilePortrait
                locale={locale}
                onTripleActivate={() => setCopyMode((active) => !active)}
              />
              <div className="profile-content">
                <h2 id="about-title">{t.about}</h2>
                <div className="copyable-section copyable-block">
                  <p className="lead">{profile.about[locale]}</p>
                  {copyMode && (
                    <CopyButton
                      locale={locale}
                      text={formatAboutForClipboard(profile, locale)}
                      targetLabel={t.copyAbout}
                    />
                  )}
                </div>
                <AboutContactButton
                  locale={locale}
                  onOpen={(opener) => contactLauncherRef.current?.open(opener)}
                />
              </div>
            </section>
            <section className="highlights-section" aria-labelledby="highlights-title">
              <h2 id="highlights-title">{t.highlights}</h2>
              <ol className="highlights">
                {highlights.map((item, index) => (
                  <li key={item.id}>
                    <span className="highlight-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <h3>{item.heading[locale]}</h3>
                      <p>{item.text[locale]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="resume-section" id="experience" aria-labelledby="experience-title">
              <h2 id="experience-title">{t.experience}</h2>
              <div className="experience-list">
                {experience.map((item) => (
                  <article
                    className="experience-card"
                    id={`experience-${item.id}`}
                    key={item.id}
                    aria-labelledby={`${item.id}-title`}
                  >
                    {copyMode && (
                      <CopyButton
                        locale={locale}
                        text={formatExperienceForClipboard(item, locale)}
                        targetLabel={t.copyExperience}
                      />
                    )}
                    <div className="experience-heading">
                      <div>
                        <p className="employer">{item.employer[locale]}</p>
                        <h3 id={`${item.id}-title`}>{item.role[locale]}</h3>
                      </div>
                      <p className="dates">
                        <ExperiencePeriod item={item} locale={locale} />
                      </p>
                    </div>
                    <p className="overview">{item.overview[locale]}</p>
                    <ul className="achievements">
                      {item.achievements.map((achievement) => (
                        <li key={achievement.id}>{achievement.text[locale]}</li>
                      ))}
                    </ul>
                    {item.outcome && <p className="overview">{item.outcome[locale]}</p>}
                    {item.links.length > 0 && (
                      <p
                        aria-label={
                          locale === 'ru'
                            ? `Ссылки на продукты и работы: ${item.employer[locale]}`
                            : `Product and related work links: ${item.employer[locale]}`
                        }
                      >
                        {item.links.map((link, index) => (
                          <React.Fragment key={link.url}>
                            {index > 0 && <span aria-hidden="true"> · </span>}
                            <a className="text-link" href={link.url} rel="noopener noreferrer">
                              {link.label} <span aria-hidden="true">↗</span>
                            </a>
                          </React.Fragment>
                        ))}
                      </p>
                    )}
                    <ul className="tags" aria-label={t.skills}>
                      {item.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
            <section className="resume-section" id="cases" aria-labelledby="cases-title">
              <h2 id="cases-title">{t.cases}</h2>
              <div>
                {cases.map((item) => (
                  <article key={item.slug}>
                    <h3>
                      <a className="text-link" href={localePath(locale, `cases/${item.slug}`)}>
                        {item.title[locale]}
                      </a>
                    </h3>
                    <p>{item.summary[locale]}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="resume-section" id="projects" aria-labelledby="projects-title">
              <h2 id="projects-title">{t.projects}</h2>
              <div>
                <ProjectCards locale={locale} />
                <a className="text-link all-projects-link" href={localePath(locale, 'projects')}>
                  {t.projectsDetail}
                </a>
              </div>
            </section>
            <section className="resume-section" id="skills" aria-labelledby="skills-title">
              <h2 id="skills-title">{t.skills}</h2>
              <div className="skill-groups">
                {skillGroups.map((group) => (
                  <section key={group.id}>
                    <h3>{group.label[locale]}</h3>
                    <ul className="tags skills-list">
                      {group.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </section>
            <section className="resume-section" id="education" aria-labelledby="education-title">
              <h2 id="education-title">{t.education}</h2>
              <p className="education-copy">{profile.education[locale]}</p>
            </section>
          </>
        ) : kind === 'case' ? (
          <article className="standalone-page">
            {cases
              .filter((item) => page === `cases/${item.slug}`)
              .map((item) => (
                <React.Fragment key={item.slug}>
                  <p className="eyebrow">{t.cases}</p>
                  <h1>{item.title[locale]}</h1>
                  <p className="overview">{item.summary[locale]}</p>
                  {Object.entries(item.sections).map(([id, text]) => (
                    <section
                      className="resume-section"
                      id={id}
                      key={id}
                      aria-labelledby={`${id}-title`}
                    >
                      <h2 id={`${id}-title`}>{t[id as keyof typeof item.sections]}</h2>
                      <p>{text[locale]}</p>
                    </section>
                  ))}
                </React.Fragment>
              ))}
            <a className="text-link" href={localePath(locale)}>
              {t.back}
            </a>
          </article>
        ) : kind === 'evolution' ? (
          <EvolutionPage locale={locale} />
        ) : kind === 'notes' || kind === 'note' ? (
          <NotesPage
            locale={locale}
            slug={kind === 'note' ? page.replace(/^notes\//, '') : undefined}
          />
        ) : kind.startsWith('interview') && InterviewComponent ? (
          <InterviewComponent
            locale={locale}
            slug={
              kind === 'interview-exercise'
                ? page.replace(/^interview\/(?:practice\/)?/, '')
                : kind === 'interview-topic'
                  ? page.replace(/^interview\/topics\//, '')
                  : kind === 'interview-session'
                    ? page.replace(/^interview\/session\//, '')
                    : undefined
            }
            view={
              kind === 'interview-session'
                ? 'session'
                : kind === 'interview-topics'
                  ? 'topics'
                  : kind === 'interview-topic'
                    ? 'topic'
                    : kind === 'interview-practice' || kind === 'interview-exercise'
                      ? 'practice'
                      : kind === 'interview-paths'
                        ? 'paths'
                        : 'home'
            }
          />
        ) : (
          <section
            className={`standalone-page${kind === 'projects' ? ' projects-page' : ''}`}
            aria-labelledby="page-title"
          >
            <p className="eyebrow">{kind === 'projects' ? t.projectsDetail : '404'}</p>
            <h1 id="page-title">{kind === 'projects' ? t.projects : t.notFound}</h1>
            {kind === 'projects' ? (
              <>
                <p className="projects-intro">{t.emptyDetail}</p>
                <ProjectCards locale={locale} includeExperiments />
              </>
            ) : (
              <div className="empty-state">
                <p>{t.notFoundDetail}</p>
              </div>
            )}
            <a className="button" href={localePath(locale)}>
              {t.back} <span aria-hidden="true">→</span>
            </a>
          </section>
        )}
      </main>
      {kind === 'resume' && <ContactLauncher ref={contactLauncherRef} locale={locale} />}
      <footer className="site-footer">
        <div>
          <span>{profile.name[locale]} · </span>
          <a
            className="footer-contact-link"
            href={kind === 'resume' ? '#contacts' : `${localePath(locale)}#contacts`}
          >
            {t.contact}
          </a>
          <p>{t.footer}</p>
          <p className="footer-attribution">{t.attribution}</p>
        </div>
        <p>
          {t.updated}: <time dateTime={profile.updated}>{profile.updated}</time>
        </p>
      </footer>
    </>
  );
}
