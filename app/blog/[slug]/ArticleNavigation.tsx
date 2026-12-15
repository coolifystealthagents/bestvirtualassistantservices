'use client';

import { useEffect, useRef, useState } from 'react';

export type ArticleNavigationItem = {
  id: string;
  label: string;
};

function NavigationLinks({ items, activeId, onNavigate }: {
  items: ArticleNavigationItem[];
  activeId: string;
  onNavigate: (id: string) => void;
}) {
  return (
    <ol className="article-navigation-list">
      {items.map((item) => (
        <li key={item.id}>
          <a
            className={activeId === item.id ? 'is-active' : undefined}
            href={`#${item.id}`}
            aria-current={activeId === item.id ? 'location' : undefined}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function ArticleNavigation({ items }: { items: ArticleNavigationItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');

  useEffect(() => {
    const headings = items.flatMap((item) => {
      const heading = document.getElementById(item.id);
      return heading ? [heading] : [];
    });
    if (!headings.length) return;

    const updateActiveHeading = () => {
      const headerOffset = 112;
      const current = headings.reduce<HTMLElement | null>((active, heading) => {
        return heading.getBoundingClientRect().top <= headerOffset ? heading : active;
      }, null);
      setActiveId(current?.id || headings[0].id);
    };

    const observer = new IntersectionObserver(updateActiveHeading, {
      rootMargin: '-112px 0px -65% 0px',
      threshold: [0, 1],
    });
    headings.forEach((heading) => observer.observe(heading));
    updateActiveHeading();

    return () => observer.disconnect();
  }, [items]);

  const mobileDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const setHeaderOffset = () => {
      const header = document.querySelector<HTMLElement>('[data-site-header]');
      const offset = Math.ceil(header?.getBoundingClientRect().height || 82) + 8;
      document.documentElement.style.setProperty('--article-sticky-top', `${offset}px`);
    };
    setHeaderOffset();
    window.addEventListener('resize', setHeaderOffset);
    return () => window.removeEventListener('resize', setHeaderOffset);
  }, []);

  if (!items.length) return null;

  return (
    <div className="article-navigation">
      <aside className="article-sidebar owner-full-height-sidebar" aria-label="Article sections">
        <div className="owner-toc-card">
          <strong>Table of contents</strong>
          <nav aria-label="Table of contents">
            <NavigationLinks items={items} activeId={activeId} onNavigate={setActiveId} />
          </nav>
        </div>
        <div className="owner-consult-card">
          <p className="eyebrow">Plan the handoff</p>
          <p className="consult-title">Need help choosing the right role?</p>
          <p>Tell us what fills your week. We will help you shape a clear starting role.</p>
          <a className="btn owner-sidebar-cta" href="/contact-us">Contact Us</a>
        </div>
      </aside>

      <details className="article-navigation-mobile" ref={mobileDetailsRef}>
        <summary>Table of contents</summary>
        <nav aria-label="Article sections on mobile" onClick={() => { if (mobileDetailsRef.current) mobileDetailsRef.current.open = false; }}>
          <NavigationLinks items={items} activeId={activeId} onNavigate={setActiveId} />
        </nav>
      </details>
    </div>
  );
}
