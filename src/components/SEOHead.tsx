import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../config';

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogImageAlt?: string;
  schemaType?: 'EducationalOrganization' | 'Course' | 'FAQPage' | 'Article';
  faqs?: { question: string; answer: string }[];
  article?: {
    title: string;
    date: string;
    author: string;
    category: string;
  };
  course?: {
    name: string;
    description: string;
    provider?: string;
  };
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  path,
  ogImage,
  ogImageAlt,
  faqs,
  article,
  course,
}) => {
  useEffect(() => {
    // 1. Update Document Title
    const fullTitle = `${title} | ${SITE_CONFIG.shortName} – ${SITE_CONFIG.domain}`;
    document.title = fullTitle;

    // 2. Helper to set or create <meta> by attribute name
    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Standard meta tags
    setMeta('name', 'description', description);

    // Canonical link
    const canonicalUrl = `https://${SITE_CONFIG.domain}${path}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // OpenGraph social share card
    const resolvedOgImage = ogImage
      ? (ogImage.startsWith('http') ? ogImage : `https://${SITE_CONFIG.domain}${ogImage.startsWith('/') ? ogImage : `/images/${ogImage}.jpg`}`)
      : `https://${SITE_CONFIG.domain}/images/hero-classroom.jpg`;
    const resolvedOgImageAlt = ogImageAlt || `${title} - Himalayan Synergy Academia`;

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:site_name', SITE_CONFIG.name);
    setMeta('property', 'og:type', article ? 'article' : 'website');
    setMeta('property', 'og:image', resolvedOgImage);
    setMeta('property', 'og:image:alt', resolvedOgImageAlt);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');

    // Twitter Card
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', resolvedOgImage);
    setMeta('name', 'twitter:image:alt', resolvedOgImageAlt);

    // 4. Update Schema.org JSON-LD structured data
    let scriptTag = document.getElementById('hsa-json-ld');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'hsa-json-ld';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }

    const graphItems: Record<string, unknown>[] = [
      {
        '@type': 'EducationalOrganization',
        '@id': `https://${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.shortName,
        url: `https://${SITE_CONFIG.domain}`,
        logo: `https://${SITE_CONFIG.domain}/images/hero-classroom.jpg`,
        description: SITE_CONFIG.tagline,
        telephone: SITE_CONFIG.primaryPhone,
        email: SITE_CONFIG.email,
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: SITE_CONFIG.offices.siliguri.addressLine1,
            addressLocality: SITE_CONFIG.offices.siliguri.city,
            addressRegion: SITE_CONFIG.offices.siliguri.state,
            postalCode: SITE_CONFIG.offices.siliguri.pin,
            addressCountry: 'IN',
          },
          {
            '@type': 'PostalAddress',
            streetAddress: SITE_CONFIG.offices.kathmandu.addressLine1,
            addressLocality: SITE_CONFIG.offices.kathmandu.city,
            postalCode: SITE_CONFIG.offices.kathmandu.pin,
            addressCountry: 'NP',
          },
        ],
        sameAs: [
          SITE_CONFIG.socials.instagram,
          SITE_CONFIG.socials.facebook,
          SITE_CONFIG.socials.youtube,
          SITE_CONFIG.socials.linkedin,
        ],
      },
    ];

    // FAQ Schema
    if (faqs && faqs.length > 0) {
      graphItems.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    // Course Schema
    if (course) {
      graphItems.push({
        '@type': 'Course',
        name: course.name,
        description: course.description,
        provider: {
          '@type': 'EducationalOrganization',
          name: SITE_CONFIG.name,
          sameAs: `https://${SITE_CONFIG.domain}`,
        },
      });
    }

    // Article / Blog Schema
    if (article) {
      graphItems.push({
        '@type': 'BlogPosting',
        headline: article.title,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        datePublished: article.date,
        articleSection: article.category,
        publisher: {
          '@type': 'EducationalOrganization',
          name: SITE_CONFIG.name,
          logo: {
            '@type': 'ImageObject',
            url: `https://${SITE_CONFIG.domain}/images/hero-classroom.jpg`,
          },
        },
      });
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': graphItems,
    };

    scriptTag.textContent = JSON.stringify(structuredData);
  }, [title, description, path, ogImage, ogImageAlt, faqs, article, course]);

  return null;
};
