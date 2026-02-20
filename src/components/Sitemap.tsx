import { useEffect } from 'react';

export function Sitemap() {
  useEffect(() => {
    // Generate a virtual sitemap for SEO purposes
    const pages = [
      { url: '/', priority: '1.0', changefreq: 'daily' },
      { url: '/#services', priority: '0.9', changefreq: 'weekly' },
      { url: '/#about', priority: '0.8', changefreq: 'monthly' },
      { url: '/#portfolio', priority: '0.8', changefreq: 'weekly' },
      { url: '/#blog', priority: '0.9', changefreq: 'daily' },
      { url: '/#contact', priority: '0.8', changefreq: 'monthly' },
    ];

    // Add canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', window.location.href);

    // Add alternate language links for international SEO
    const languages = [
      { hreflang: 'en', href: window.location.href },
      { hreflang: 'x-default', href: window.location.href },
    ];

    languages.forEach(({ hreflang, href }) => {
      let alternateLink = document.querySelector(`link[hreflang="${hreflang}"]`);
      if (!alternateLink) {
        alternateLink = document.createElement('link');
        alternateLink.setAttribute('rel', 'alternate');
        alternateLink.setAttribute('hreflang', hreflang);
        document.head.appendChild(alternateLink);
      }
      alternateLink.setAttribute('href', href);
    });

    // Add breadcrumb structured data
    const breadcrumbData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: window.location.origin,
        },
      ],
    };

    let breadcrumbScript = document.getElementById('breadcrumb-data');
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'breadcrumb-data';
      breadcrumbScript.type = 'application/ld+json';
      document.head.appendChild(breadcrumbScript);
    }
    breadcrumbScript.textContent = JSON.stringify(breadcrumbData);

  }, []);

  return null;
}
