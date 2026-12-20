'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

// Never shown; it only reserves the right width until the real number arrives
const PLACEHOLDER_COUNT = 5000;

// Matches the server's cache time; asking more often would return the same number
const REFRESH_INTERVAL_MS = 60_000;

export const VisitorCounter: React.FC = () => {
  const { t, locale } = useLanguage();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const refreshWhenVisible = () => {
      if (!document.hidden) fetchCount();
    };

    const fetchCount = async () => {
      try {
        // Fetch with no-store cache control
        const res = await fetch(`/api/visitors?_t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (typeof data.count === 'number') {
            setCount(data.count);
          }
        }
      } catch {
        // Silently fail — visitor counter is non-critical
      }
    };

    // Defer execution until browser idle to ensure 0 impact on initial page load speed
    const deferFetch = () => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        window.requestIdleCallback(() => {
          fetchCount();
          intervalId = setInterval(refreshWhenVisible, REFRESH_INTERVAL_MS);
        });
      } else {
        setTimeout(() => {
          fetchCount();
          intervalId = setInterval(refreshWhenVisible, REFRESH_INTERVAL_MS);
        }, 300);
      }
    };

    deferFetch();

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  // Until the number arrives (or if it can't load), keep its space free so the footer doesn't move
  const isReady = count !== null;

  return (
    <span aria-hidden={!isReady} className={`tabular-nums ${isReady ? '' : 'invisible'}`}>
      {(count ?? PLACEHOLDER_COUNT).toLocaleString(locale)} {t('footer.visits')}
    </span>
  );
};
