import { useEffect } from 'react';

type SeoProps = {
  title?: string;
  description?: string;
  /** page path used for the canonical URL, e.g. "/" */
  path?: string;
  /** absolute URL or a path in /public, ideally 1200x630 */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  /** true = ask search engines not to index this page */
  noindex?: boolean;
  /** production origin, e.g. "https://yourdomain.com". Falls back to VITE_SITE_URL, then the current origin */
  siteUrl?: string;
  /** adds Organization structured data. Only use this on the real company's own site */
  organization?: { name: string; url: string; logo?: string; sameAs?: string[] };
  /** logs LCP and CLS to the console while developing */
  logVitals?: boolean;
};

const DEFAULTS = {
  title: 'Simbian – AI security that defends your whole stack',
  description:
    'Simbian reads everything you already run, from SIEM and EDR to identity and cloud, and acts back into it. Your team keeps the gate and your data stays in your tenant.',
  image: '/og-image.png',
  imageAlt: 'Simbian: AI security for the AI era',
};

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string, extra: Record<string, string> = {}) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"][href="${href}"]`);
  if (!el && rel === 'canonical') el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  el.setAttribute('rel', rel);
  el.setAttribute('href', href);
  Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
}

function setJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

// dev helper: prints Largest Contentful Paint and Cumulative Layout Shift
function watchVitals() {
  if (typeof PerformanceObserver === 'undefined') return () => {};
  const observers: PerformanceObserver[] = [];
  const watch = (type: string, cb: (entries: PerformanceEntryList) => void) => {
    try {
      const po = new PerformanceObserver((list) => cb(list.getEntries()));
      po.observe({ type, buffered: true });
      observers.push(po);
    } catch {
      // entry type not supported in this browser
    }
  };
  watch('largest-contentful-paint', (e) => {
    const last = e[e.length - 1];
    console.info(`[vitals] LCP ${Math.round(last.startTime)}ms (good < 2500ms)`);
  });
  let cls = 0;
  watch('layout-shift', (e) => {
    e.forEach((x) => {
      const shift = x as PerformanceEntry & { value: number; hadRecentInput: boolean };
      if (!shift.hadRecentInput) cls += shift.value;
    });
    console.info(`[vitals] CLS ${cls.toFixed(3)} (good < 0.1)`);
  });
  return () => observers.forEach((o) => o.disconnect());
}

export function Seo({
  title = DEFAULTS.title,
  description = DEFAULTS.description,
  path = '/',
  image = DEFAULTS.image,
  imageAlt = DEFAULTS.imageAlt,
  type = 'website',
  noindex = false,
  siteUrl,
  organization,
  logVitals = false,
}: SeoProps) {
  useEffect(() => {
    const origin = (siteUrl ?? (import.meta.env.VITE_SITE_URL as string | undefined) ?? window.location.origin).replace(/\/$/, '');
    const url = origin + path;
    const imageUrl = image.startsWith('http') ? image : origin + image;

    document.documentElement.lang = 'en';
    document.title = title;

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('name', 'theme-color', '#000000');
    setMeta('name', 'color-scheme', 'dark');

    // Open Graph (link previews on LinkedIn, Slack, WhatsApp, Facebook)
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', 'Simbian');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', imageAlt);

    // X / Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('name', 'twitter:image:alt', imageAlt);

    setLink('canonical', url);

    // performance: open connections to the font hosts early
    setLink('preconnect', 'https://fonts.googleapis.com');
    setLink('preconnect', 'https://fonts.gstatic.com', { crossorigin: '' });

    // structured data
    const graph: Record<string, unknown>[] = [
      { '@type': 'WebSite', '@id': `${origin}/#website`, url: origin, name: 'Simbian' },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { '@id': `${origin}/#website` },
        primaryImageOfPage: imageUrl,
        inLanguage: 'en',
      },
    ];
    if (organization) {
      graph.push({
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: organization.name,
        url: organization.url,
        ...(organization.logo ? { logo: organization.logo } : {}),
        ...(organization.sameAs ? { sameAs: organization.sameAs } : {}),
      });
    }
    setJsonLd('seo-jsonld', { '@context': 'https://schema.org', '@graph': graph });

    return logVitals && import.meta.env.DEV ? watchVitals() : undefined;
  }, [title, description, path, image, imageAlt, type, noindex, siteUrl, organization, logVitals]);

  return null;
}