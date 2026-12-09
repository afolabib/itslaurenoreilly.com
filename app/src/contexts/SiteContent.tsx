/**
 * SiteContent — loads page content from Freemi Firestore in real time.
 * Each section's editable fields are stored under:
 *   websites/{SITE_ID}/pages/{PAGE_ID} → content: { [sectionKey]: { heading, body, cta, ctaSecondary } }
 *
 * Components read via useSectionContent('hero') etc., falling back to
 * their hardcoded defaults when no Firestore content exists.
 */
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Lauren O'Reilly — Firestore site & page IDs
const SITE_ID = '7YPUFfSUXrIsMF7LjrBb';
const PAGE_ID = 'home';

type SectionContent = {
  heading?: string;
  body?: string;
  cta?: string;
  ctaSecondary?: string;
  image?: string;
  extra?: Record<string, string>;
};

type ContentMap = Record<string, SectionContent>;

const SiteContentContext = createContext<ContentMap>({});

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentMap>({});

  useEffect(() => {
    const ref = doc(db, 'websites', SITE_ID, 'pages', PAGE_ID);
    const unsub = onSnapshot(ref, snap => {
      if (snap.exists()) {
        const data = snap.data();
        if (data.content) setContent(data.content as ContentMap);
      }
    });
    return () => unsub();
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

// Normalise section name → camelCase key (matches dashboard toKey())
function toKey(name: string): string {
  return name
    .split(/\s+/)
    .map((w, i) => i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

/**
 * Hook: returns CMS content for a named section.
 * Use as: const c = useSectionContent('Hero')
 * Then: c.heading ?? 'Default heading'
 */
export function useSectionContent(sectionName: string): SectionContent {
  const ctx = useContext(SiteContentContext);
  return ctx[toKey(sectionName)] ?? {};
}
