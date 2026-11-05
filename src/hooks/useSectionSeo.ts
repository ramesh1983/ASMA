import { useEffect, useState } from 'react';

export interface SectionSeoMetadata {
  sectionId: string;
  label: string;
  title: string;
  description: string;
  keywords: string;
  canonicalHash: string;
}

export const SECTION_SEO_CONFIG: Record<string, SectionSeoMetadata> = {
  hero: {
    sectionId: 'hero',
    label: 'Overview',
    title: 'ASMA Intelligent Systems – Intelligence That Drives Innovation',
    description:
      'Transforming businesses through intelligent technology. Enterprise AI solutions, Cloud & DevOps, Cybersecurity, IT Infrastructure Management, and Custom Software Engineering.',
    keywords:
      'ASMA Intelligent Systems, Enterprise AI Solutions, Cloud DevOps Services, Cybersecurity Solutions, IT Infrastructure Management, Custom Software Engineering',
    canonicalHash: '',
  },
  about: {
    sectionId: 'about',
    label: 'Who We Are',
    title: 'Who We Are – Enterprise Digital Transformation | ASMA Intelligent Systems',
    description:
      'ASMA Intelligent Systems delivers innovative digital solutions across artificial intelligence, cloud technologies, cybersecurity, infrastructure management, and enterprise software.',
    keywords:
      'About ASMA Intelligent Systems, Digital Transformation Partner, Enterprise IT Consultancy India, Sovereign AI Architecture',
    canonicalHash: '#about',
  },
  services: {
    sectionId: 'services',
    label: 'Services',
    title: 'AI, Cloud, Cybersecurity & Software Services | ASMA Intelligent Systems',
    description:
      'Explore ASMA core practices: Machine Learning & Predictive Analytics, AWS & Azure Cloud Migration, Zero-Trust Cybersecurity, Data Center Infrastructure, and Custom Software.',
    keywords:
      'Machine Learning Solutions, Predictive Analytics, AWS Azure DevOps, Kubernetes Management, Threat Monitoring SOC, Custom Enterprise Software',
    canonicalHash: '#services',
  },
  'why-us': {
    sectionId: 'why-us',
    label: 'Why Choose Us',
    title: 'Proven Enterprise SLA & 24/7 NOC/SOC Support | ASMA Intelligent Systems',
    description:
      '100+ successful enterprise projects, 99% client satisfaction, and 24/7 technical support backed by ISO 27001 and zero-trust architecture standards.',
    keywords:
      '24/7 IT Technical Support, 99.99% Cloud SLA, Enterprise NOC SOC India, Proven IT Solutions Partner',
    canonicalHash: '#why-us',
  },
  technology: {
    sectionId: 'technology',
    label: 'Technology Stack',
    title: 'Enterprise AI, Azure, AWS, Kubernetes & React Stack | ASMA Intelligent Systems',
    description:
      'Production-hardened technology stack featuring Artificial Intelligence, Microsoft Azure, AWS, Docker, Kubernetes, Python, React, Node.js, and DevSecOps tooling.',
    keywords:
      'Enterprise AI Stack, Microsoft Azure Solutions, AWS Cloud Architecture, Kubernetes Orchestration, Python ML, React Node.js Microservices',
    canonicalHash: '#technology',
  },
  industries: {
    sectionId: 'industries',
    label: 'Industry Solutions',
    title: 'Healthcare, Finance, Manufacturing & Gov IT Solutions | ASMA Intelligent Systems',
    description:
      'Compliance-ready vertical technology solutions for Healthcare, Finance, Education, Manufacturing, Retail, Startups, Government, and Global Enterprises.',
    keywords:
      'Healthcare HIPAA AI, FinTech Fraud Detection Cloud, Smart Manufacturing IoT, Sovereign Government Cloud, Enterprise ERP Modernization',
    canonicalHash: '#industries',
  },
  testimonials: {
    sectionId: 'testimonials',
    label: 'Testimonials',
    title: 'Client Testimonials & Executive Case Outcomes | ASMA Intelligent Systems',
    description:
      'Read verified executive reviews from CTOs and VPs across Finance, Healthcare, and Manufacturing on ASMA Intelligent Systems cloud, AI, and cybersecurity delivery.',
    keywords:
      'ASMA Intelligent Systems Reviews, Enterprise Cloud Migration Case Study, Healthcare Cybersecurity Testimonials',
    canonicalHash: '#testimonials',
  },
  faq: {
    sectionId: 'faq',
    label: 'FAQ',
    title: 'Enterprise AI, Cloud Migration & Security FAQ | ASMA Intelligent Systems',
    description:
      'Frequently asked questions about private VPC AI deployment, zero-downtime cloud cutovers, ISO 27001/SOC 2 compliance, and 24/7 enterprise SLA support.',
    keywords:
      'Enterprise AI Privacy FAQ, Zero-Downtime Cloud Migration, SOC 2 HIPAA Compliance IT, 24/7 Managed Infrastructure SLA',
    canonicalHash: '#faq',
  },
  contact: {
    sectionId: 'contact',
    label: 'Contact',
    title: 'Contact ASMA Intelligent Systems (+91 81050 13336) | Free Consultation',
    description:
      'Schedule a free architecture consultation with ASMA Intelligent Systems. Call +91 81050 13336 or message our AI, Cloud, Cybersecurity, and Software Engineering desk.',
    keywords:
      'Contact ASMA Intelligent Systems, Schedule IT Consultation, +91 81050 13336, Bengaluru Enterprise IT Solutions',
    canonicalHash: '#contact',
  },
};

const upsertMetaTag = (attrName: 'name' | 'property', attrValue: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const upsertCanonicalLink = (href: string) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

export function useSectionSeo(): SectionSeoMetadata {
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  useEffect(() => {
    const sectionOrder = [
      'hero',
      'about',
      'services',
      'why-us',
      'technology',
      'industries',
      'testimonials',
      'faq',
      'contact',
    ];

    const evaluateActiveSection = () => {
      const scrollY = window.scrollY;
      if (scrollY < 260) {
        setActiveSectionId('hero');
        return;
      }

      const viewportMid = scrollY + window.innerHeight * 0.35;
      let matched = 'hero';

      for (const id of sectionOrder) {
        if (id === 'hero') continue;
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (viewportMid >= top) {
            matched = id;
          }
        }
      }

      setActiveSectionId(matched);
    };

    evaluateActiveSection();
    window.addEventListener('scroll', evaluateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', evaluateActiveSection);
  }, []);

  const currentMeta = SECTION_SEO_CONFIG[activeSectionId] || SECTION_SEO_CONFIG.hero;

  useEffect(() => {
    // 1. Update Document Title
    document.title = currentMeta.title;

    // 2. Update Meta Description & Keywords
    upsertMetaTag('name', 'description', currentMeta.description);
    upsertMetaTag('name', 'keywords', currentMeta.keywords);

    // 3. Update OpenGraph & Twitter Title/Description/URL
    const baseUrl = window.location.origin + window.location.pathname;
    const canonicalUrl = `${baseUrl}${currentMeta.canonicalHash}`;

    upsertMetaTag('property', 'og:title', currentMeta.title);
    upsertMetaTag('property', 'og:description', currentMeta.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', `${window.location.origin}/assets/aistudio/ASMA_86ea6f4f.jpeg`);
    upsertMetaTag('name', 'twitter:title', currentMeta.title);
    upsertMetaTag('name', 'twitter:description', currentMeta.description);

    // 4. Update Canonical Link
    upsertCanonicalLink(canonicalUrl);
  }, [currentMeta]);

  return currentMeta;
}
