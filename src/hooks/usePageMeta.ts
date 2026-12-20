import { useEffect } from 'react';
import { useContent } from '../context/ContentContext';

const setMeta = (name: string, content: string) => {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const setProperty = (property: string, content: string) => {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export function usePageMeta(title: string, description?: string) {
  const { content } = useContent();
  const site = content.site;
  useEffect(() => {
    document.title = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`;
    if (description) setMeta('description', description);
    setProperty('og:title', title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`);
    if (description) setProperty('og:description', description);
  }, [title, description, site.name, site.tagline]);
}
