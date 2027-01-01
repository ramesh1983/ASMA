import { useEffect } from 'react';

export type PageId = 'home' | 'about' | 'services' | 'products' | 'technology' | 'industries' | 'contact';

export interface SectionSeoMetadata {
  sectionId: PageId;
  label: string;
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
}

export const PAGE_SEO_CONFIG: Record<PageId, SectionSeoMetadata> = {
  home: {
    sectionId: 'home',
    label: 'Home',
    title: 'ASMA Intelligent Systems – Intelligence That Drives Innovation',
    description:
      'Transforming businesses through intelligent technology. Enterprise AI solutions, Cloud & DevOps, Cybersecurity, IT Infrastructure Management, and Custom Software Engineering.',
    keywords:
      'ASMA Intelligent Systems, Enterprise AI Solutions, Cloud DevOps Services, Cybersecurity Solutions, IT Infrastructure Management, Custom Software Engineering',
    canonicalPath: '#home',
  },
  about: {
    sectionId: 'about',
    label: 'About Us',
    title: 'Who We Are – Mission, Vision & Leadership | ASMA Intelligent Systems',
    description:
      'ASMA Intelligent Systems is a technology-driven company delivering innovative digital solutions across artificial intelligence, cloud technologies, cybersecurity, infrastructure management, and enterprise software.',
    keywords:
      'About ASMA Intelligent Systems, Who We Are, Digital Transformation Partner, Enterprise IT Consultancy India, Sovereign AI Architecture',
    canonicalPath: '#about',
  },
  services: {
    sectionId: 'services',
    label: 'Services',
    title: 'AI, Cloud, Cybersecurity, Infrastructure & Software Services | ASMA Intelligent Systems',
    description:
      'Explore ASMA core practices: Machine Learning & Predictive Analytics, AWS & Azure Cloud Migration, Zero-Trust Cybersecurity, Data Center Infrastructure, and Custom Software.',
    keywords:
      'Machine Learning Solutions, Predictive Analytics, AWS Azure DevOps, Kubernetes Management, Threat Monitoring SOC, Custom Enterprise Software',
    canonicalPath: '#services',
  },
  products: {
    sectionId: 'products',
    label: 'Products',
    title: 'Nexus Cloud ERP – 37-Module AI Education & Enterprise Platform | ASMA Intelligent Systems',
    description:
      'Explore Nexus Cloud ERP (ramesh-edunexgen): 37 integrated ERP modules, 18 cloud-native microservices, 15-layer architecture, Keycloak OIDC multi-tenancy, Flutter mobile apps, AI copilots, and AWS EKS + KEDA observability.',
    keywords:
      'Nexus Cloud ERP, EduNexus ERP, ramesh-edunexgen, Multi-Tenant Education ERP, School ERP India, TN EMIS UDISE APAAR, Keycloak OIDC RBAC, KEDA Kubernetes ERP, AI Copilot ERP',
    canonicalPath: '#products',
  },
  technology: {
    sectionId: 'technology',
    label: 'Technology Stack',
    title: 'Enterprise AI, Azure, AWS, Kubernetes & React Stack | ASMA Intelligent Systems',
    description:
      'Production-hardened technology stack featuring Artificial Intelligence, Microsoft Azure, AWS, Docker, Kubernetes, Python, React, Node.js, and DevSecOps tooling.',
    keywords:
      'Enterprise AI Stack, Microsoft Azure Solutions, AWS Cloud Architecture, Kubernetes Orchestration, Python ML, React Node.js Microservices',
    canonicalPath: '#technology',
  },
  industries: {
    sectionId: 'industries',
    label: 'Industry Solutions',
    title: 'Healthcare, Finance, Manufacturing & Gov IT Solutions | ASMA Intelligent Systems',
    description:
      'Compliance-ready vertical technology solutions for Healthcare, Finance, Education, Manufacturing, Retail, Startups, Government, and Global Enterprises.',
    keywords:
      'Healthcare HIPAA AI, FinTech Fraud Detection Cloud, Smart Manufacturing IoT, Sovereign Government Cloud, Enterprise ERP Modernization',
    canonicalPath: '#industries',
  },
  contact: {
    sectionId: 'contact',
    label: 'Contact Us',
    title: 'Contact ASMA Intelligent Systems (+91 81050 13336) | Free Consultation',
    description:
      'Schedule a free architecture consultation with ASMA Intelligent Systems. Call +91 81050 13336 or message our AI, Cloud, Cybersecurity, and Software Engineering desk.',
    keywords:
      'Contact ASMA Intelligent Systems, Schedule IT Consultation, +91 81050 13336, Salem Corporate Headquarters Tamil Nadu, Bengaluru Regional Office Enterprise IT Solutions',
    canonicalPath: '#contact',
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

export function useSectionSeo(activePage: PageId): SectionSeoMetadata {
  const currentMeta = PAGE_SEO_CONFIG[activePage] || PAGE_SEO_CONFIG.home;

  useEffect(() => {
    document.title = currentMeta.title;

    upsertMetaTag('name', 'description', currentMeta.description);
    upsertMetaTag('name', 'keywords', currentMeta.keywords);

    const baseUrl = window.location.origin + window.location.pathname;
    const canonicalUrl =
      currentMeta.sectionId === 'home' ? baseUrl : `${baseUrl}${currentMeta.canonicalPath}`;

    upsertMetaTag('property', 'og:title', currentMeta.title);
    upsertMetaTag('property', 'og:description', currentMeta.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', currentMeta.title);
    upsertMetaTag('name', 'twitter:description', currentMeta.description);

    upsertCanonicalLink(canonicalUrl);
  }, [currentMeta]);

  return currentMeta;
}
