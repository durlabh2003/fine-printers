import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  ogImage?: string;
}

export function SEO({
  title = 'Fine Printer - Professional Printing Services in Jaipur | Quality Printing Solutions',
  description = 'Fine Printer offers high-quality printing services in Jaipur including digital printing, offset printing, packaging solutions, and design services. Fast turnaround, competitive prices, and exceptional quality.',
  keywords = 'printing services jaipur, digital printing jaipur, offset printing, business cards jaipur, brochures, packaging, large format printing, design services, commercial printing jaipur, print shop jaipur, vaishali nagar printing',
  author = 'Fine Printer',
  ogImage = 'https://images.unsplash.com/photo-1758183961426-88d64eb5f787?w=1200&h=630',
}: SEOProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Update or create meta tags
    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'author', content: author },
      { name: 'robots', content: 'index, follow' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      
      // Open Graph / Facebook
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: ogImage },
      { property: 'og:site_name', content: 'Fine Printer' },
      
      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
    ];

    metaTags.forEach(({ name, property, content }) => {
      const attribute = name ? 'name' : 'property';
      const value = name || property;
      
      let element = document.querySelector(`meta[${attribute}="${value}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, value!);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    });

    // Add structured data for local business
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Fine Printer',
      description: 'Professional printing services for businesses in Jaipur',
      image: ogImage,
      '@id': 'https://fineprinter.com',
      url: 'https://fineprinter.com',
      telephone: '+91-9799210786',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Prestige Tower, B-16, Amrapali Marg, Block E, Vaishali Nagar',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        postalCode: '302021',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 26.9124,
        longitude: 75.7873,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '09:00',
          closes: '16:00',
        },
      ],
      sameAs: [
        'https://www.instagram.com/fineprintersjaipur/',
      ],
    };

    let scriptElement = document.getElementById('structured-data');
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'structured-data';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(structuredData);

  }, [title, description, keywords, author, ogImage]);

  return null;
}