
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SeoHeadProps {
  title: string;
  description: string;
  schema?: object | object[];
  type?: 'website' | 'article';
  imageUrl?: string;
  publishedTime?: string;
  authorName?: string;
  canonicalPath?: string;
  noIndex?: boolean;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ 
  title, 
  description, 
  schema, 
  type = 'website',
  imageUrl,
  publishedTime,
  authorName,
  canonicalPath,
  noIndex = false
}) => {
  const location = useLocation();
  const rawPath = canonicalPath ?? location.pathname;
  const normalizedPath = rawPath === '/' ? '' : rawPath.replace(/\/+$/, '');
  const canonicalUrl = `https://www.wrkpersonaltraining.co.nz${normalizedPath}`;
  const schemaJson = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    // 1. Update Title
    document.title = title;

    // 2. Update Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // 3. Update OG Tags (Basic implementation)
    const updateMeta = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('og:title', title);
    updateMeta('og:description', description);
    updateMeta('og:url', canonicalUrl);
    updateMeta('og:type', type);
    if (imageUrl) updateMeta('og:image', imageUrl);

    // 4. Inject or clear route-specific JSON-LD Schema without touching base index.html @graph
    let script = document.querySelector('script[type="application/ld+json"][data-seo-head="true"]');
    if (schemaJson) {
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-seo-head', 'true');
        document.head.appendChild(script);
      }
      script.textContent = schemaJson;
    } else if (script) {
      script.remove();
    }

    // 5. Inject or remove preview robots directive
    let robotsMeta = document.querySelector('meta[name="robots"][data-seo-head-noindex="true"]');
    if (noIndex) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        robotsMeta.setAttribute('data-seo-head-noindex', 'true');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    } else if (robotsMeta) {
      robotsMeta.remove();
    }

    // 6. Update Canonical Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    return () => {
      // Stale route scripts are replaced or removed on subsequent SeoHead updates
    };
  }, [title, description, schemaJson, canonicalUrl, type, imageUrl, noIndex]);

  return null; // This component does not render UI
};
