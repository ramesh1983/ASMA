export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: 'ai' | 'cloud' | 'security' | 'infra' | 'software';
  summary: string;
  capabilities: string[];
  deliverables: string[];
  impactMetric: string;
  impactDetail: string;
  colSpan: string;
}

export interface StatCounterItem {
  id: string;
  numericValue: number;
  suffix: string;
  displayOverride?: string;
  label: string;
  context: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  domain: 'AI & Data' | 'Cloud & Infrastructure' | 'DevOps & Containers' | 'Engineering & Security';
  role: string;
  enterpriseUse: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  sectorCode: string;
  headline: string;
  description: string;
  solutions: string[];
  outcomeMetric: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  industry: string;
  rating: number;
  verifiedImpact: string;
}

export const COMPANY_INFO = {
  name: 'ASMA Intelligent Systems',
  tagline: 'Intelligence That Drives Innovation',
  phone: '+91 81050 13336',
  phoneHref: 'tel:+918105013336',
  email: 'contact@asmaintelligent.com',
  headquarters: 'Salem, Tamil Nadu, India',
  regionalOffice: 'Bengaluru Technology Corridor, Karnataka, India',
  heroHeadline: 'Transforming Businesses Through Intelligent Technology',
  heroSubheadline:
    'Empowering organizations with AI-driven solutions, secure digital infrastructure, cloud innovation, and world-class software engineering.',
  aboutContent:
    'ASMA Intelligent Systems is a technology-driven company delivering innovative digital solutions that help businesses accelerate growth, improve security, and embrace digital transformation. Our expertise spans artificial intelligence, cloud technologies, cybersecurity, infrastructure management, and enterprise software development.',
  mission:
    'To architect resilient, intelligent digital systems that turn complex operational data into measurable competitive advantage, ironclad security, and sustained enterprise velocity.',
  vision:
    'To be the trusted global engineering partner for organizations pioneering autonomous enterprise operations, zero-trust security postures, and cloud-native scalability.',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-solutions',
    index: '01',
    title: 'Artificial Intelligence Solutions',
    shortTitle: 'AI Solutions',
    category: 'ai',
    summary:
      'Production-grade neural models, predictive decision engines, and autonomous workflows engineered for measurable operational ROI.',
    capabilities: [
      'Machine Learning',
      'Predictive Analytics',
      'AI Automation',
      'Intelligent Chatbots',
    ],
    deliverables: [
      'Custom fine-tuned domain models and RAG knowledge pipelines',
      'Real-time demand forecasting and anomaly detection engines',
      'Multi-channel conversational agents with enterprise ERP integration',
    ],
    impactMetric: '3.4x Faster Decision Cycles',
    impactDetail: 'Average reduction in manual data triage across deployed enterprise workflows.',
    colSpan: 'lg:col-span-7',
  },
  {
    id: 'cloud-devops',
    index: '02',
    title: 'Cloud & DevOps Services',
    shortTitle: 'Cloud & DevOps',
    category: 'cloud',
    summary:
      'High-availability multi-cloud architectures, zero-downtime migrations, and automated delivery pipelines across AWS and Azure.',
    capabilities: [
      'Cloud Migration',
      'AWS & Azure Solutions',
      'CI/CD Pipelines',
      'Kubernetes Management',
    ],
    deliverables: [
      'Infrastructure-as-Code (Terraform/Bicep) landing zones',
      'Automated GitOps release pipelines with policy-as-code gates',
      'Multi-region Kubernetes orchestration and FinOps cost governance',
    ],
    impactMetric: '99.99% Availability SLA',
    impactDetail: 'Engineered across mission-critical hybrid and multi-cloud environments.',
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity Solutions',
    shortTitle: 'Cybersecurity',
    category: 'security',
    summary:
      'Continuous threat detection, zero-trust network hardening, and regulatory compliance engineering that safeguard enterprise assets.',
    capabilities: [
      'Security Assessments',
      'Threat Monitoring',
      'Vulnerability Management',
      'Compliance Solutions',
    ],
    deliverables: [
      '24/7 SOC telemetry correlation and automated incident containment',
      'Penetration testing, red-team audits, and attack surface reduction',
      'ISO 27001, SOC 2 Type II, GDPR, and HIPAA compliance automation',
    ],
    impactMetric: '< 12 Min Mean Time to Contain',
    impactDetail: 'Automated threat isolation across monitored cloud and on-premise endpoints.',
    colSpan: 'lg:col-span-4',
  },
  {
    id: 'infrastructure',
    index: '04',
    title: 'IT Infrastructure Management',
    shortTitle: 'Infrastructure',
    category: 'infra',
    summary:
      'Resilient data center fabric, low-latency software-defined networking, and proactive 24/7 systems observability.',
    capabilities: [
      'Data Center Management',
      'Network Architecture',
      'IT Operations',
      'System Monitoring',
    ],
    deliverables: [
      'Hybrid data center modernization and high-density compute clusters',
      'SD-WAN and zero-trust network segmentation for distributed campuses',
      'Full-stack observability with predictive hardware failure alerts',
    ],
    impactMetric: '42% Lower TCO',
    impactDetail: 'Achieved through workload consolidation and automated infrastructure operations.',
    colSpan: 'lg:col-span-4',
  },
  {
    id: 'software-engineering',
    index: '05',
    title: 'Software Engineering & Custom Development',
    shortTitle: 'Software Engineering',
    category: 'software',
    summary:
      'Bespoke enterprise platforms, high-throughput APIs, and cross-platform mobile applications built for scale and longevity.',
    capabilities: [
      'Web Applications',
      'Mobile Apps',
      'Enterprise Solutions',
      'Custom Software Development',
    ],
    deliverables: [
      'Distributed microservices and event-driven transactional backends',
      'Responsive web portals and native-grade iOS/Android applications',
      'Legacy ERP/CRM modernization with zero operational disruption',
    ],
    impactMetric: '2.8x Release Velocity',
    impactDetail: 'Accelerated product delivery through modular architecture and automated QA.',
    colSpan: 'lg:col-span-4',
  },
];

export const WHY_CHOOSE_STATS: StatCounterItem[] = [
  {
    id: 'projects',
    numericValue: 100,
    suffix: '+',
    label: 'Successful Projects',
    context: 'Delivered across AI, cloud migration, cybersecurity hardening, and custom enterprise platforms.',
  },
  {
    id: 'satisfaction',
    numericValue: 99,
    suffix: '%',
    label: 'Client Satisfaction',
    context: 'Verified through post-deployment executive reviews and multi-year retention partnerships.',
  },
  {
    id: 'support',
    numericValue: 24,
    suffix: '/7',
    label: 'Technical Support',
    context: 'Always-on NOC/SOC engineering response with dedicated SLA escalation paths.',
  },
  {
    id: 'technologies',
    numericValue: 100,
    suffix: '%',
    displayOverride: 'Next-Gen',
    label: 'Cutting-Edge Technologies',
    context: 'Cloud-native, AI-first, and zero-trust reference architectures built for tomorrow.',
  },
];

export const TECH_STACK_DATA: TechStackItem[] = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    domain: 'AI & Data',
    role: 'Neural Inference & Autonomous Agents',
    enterpriseUse: 'LLM orchestration, computer vision, predictive analytics, and enterprise RAG.',
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    domain: 'Cloud & Infrastructure',
    role: 'Enterprise Cloud & Hybrid Fabric',
    enterpriseUse: 'Azure OpenAI, AKS clusters, Entra ID governance, and global landing zones.',
  },
  {
    id: 'aws',
    name: 'AWS',
    domain: 'Cloud & Infrastructure',
    role: 'Hyperscale Cloud Computing',
    enterpriseUse: 'Serverless architectures, EKS, Bedrock AI pipelines, and multi-AZ resilience.',
  },
  {
    id: 'docker',
    name: 'Docker',
    domain: 'DevOps & Containers',
    role: 'Immutable Application Packaging',
    enterpriseUse: 'Hardened multi-stage container images with automated vulnerability scanning.',
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    domain: 'DevOps & Containers',
    role: 'Container Orchestration & Mesh',
    enterpriseUse: 'Self-healing microservice clusters, horizontal autoscaling, and Istio service mesh.',
  },
  {
    id: 'python',
    name: 'Python',
    domain: 'AI & Data',
    role: 'Data Science & ML Engineering',
    enterpriseUse: 'PyTorch/TensorFlow model training, FastAPI inference services, and ETL automation.',
  },
  {
    id: 'react',
    name: 'React',
    domain: 'Engineering & Security',
    role: 'Modern Web Interfaces',
    enterpriseUse: 'High-performance TypeScript enterprise consoles, design systems, and micro-frontends.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    domain: 'Engineering & Security',
    role: 'Event-Driven API Gateways',
    enterpriseUse: 'High-concurrency microservices, real-time telemetry streams, and GraphQL layers.',
  },
  {
    id: 'cybersecurity-tools',
    name: 'Cybersecurity Tools',
    domain: 'Engineering & Security',
    role: 'SIEM, SOAR & Zero-Trust Defense',
    enterpriseUse: 'Continuous posture management, endpoint detection, and automated compliance auditing.',
  },
  {
    id: 'devops-tools',
    name: 'DevOps Tools',
    domain: 'DevOps & Containers',
    role: 'CI/CD & Infrastructure-as-Code',
    enterpriseUse: 'Terraform, GitHub Actions, ArgoCD, and Prometheus/Grafana observability stacks.',
  },
  {
    id: 'cloud-platforms',
    name: 'Cloud Platforms',
    domain: 'Cloud & Infrastructure',
    role: 'Multi-Cloud & Sovereign Cloud',
    enterpriseUse: 'Cross-cloud disaster recovery, distributed databases, and edge compute networks.',
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    sectorCode: 'HLTH · 01',
    headline: 'HIPAA-Compliant Clinical AI & Interoperable Health Cloud',
    description:
      'Accelerating diagnostic precision and patient care coordination with secure EHR integration, medical imaging AI, and zero-trust patient data protection.',
    solutions: ['Clinical Triage AI', 'Encrypted Health Data Lakes', 'Telehealth Infrastructure'],
    outcomeMetric: '38% faster diagnostic reporting turnaround',
  },
  {
    id: 'finance',
    name: 'Finance',
    sectorCode: 'FIN · 02',
    headline: 'Real-Time Fraud Detection & Low-Latency Core Banking',
    description:
      'Hardening financial institutions with algorithmic risk scoring, PCI-DSS compliant cloud vaults, and high-throughput payment processing engines.',
    solutions: ['Real-Time Anomaly Detection', 'Zero-Trust Vault Architecture', 'Automated Regulatory Reporting'],
    outcomeMetric: '99.995% transaction processing reliability',
  },
  {
    id: 'education',
    name: 'Education',
    sectorCode: 'EDU · 03',
    headline: 'Adaptive Learning Platforms & Campus Cloud Infrastructure',
    description:
      'Powering universities and EdTech leaders with AI tutoring assistants, scalable virtual classrooms, and unified student analytics.',
    solutions: ['Adaptive AI Learning Engines', 'High-Concurrency LMS Cloud', 'Campus Network Security'],
    outcomeMetric: '250K+ concurrent learners supported seamlessly',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    sectorCode: 'MFG · 04',
    headline: 'Predictive Maintenance & Industrial IoT Digital Twins',
    description:
      'Connecting factory floor telemetry with cloud AI to eliminate unplanned downtime, optimize supply chains, and automate quality inspection.',
    solutions: ['Edge IoT Telemetry Pipelines', 'Computer Vision QA', 'Supply Chain Forecasting'],
    outcomeMetric: '31% reduction in unplanned equipment downtime',
  },
  {
    id: 'retail',
    name: 'Retail',
    sectorCode: 'RTL · 05',
    headline: 'Omnichannel Commerce & AI Demand Intelligence',
    description:
      'Unifying digital storefronts and physical supply chains with real-time inventory optimization, personalized recommendation engines, and elastic cloud scale.',
    solutions: ['Dynamic Inventory Forecasting', 'Headless Commerce Platforms', 'Customer 360 Analytics'],
    outcomeMetric: '+27% conversion lift during peak seasonal traffic',
  },
  {
    id: 'startups',
    name: 'Startups',
    sectorCode: 'STRT · 06',
    headline: 'Rapid MVP Engineering & Elastic Cloud Foundations',
    description:
      'Helping high-growth ventures go from concept to production-ready AI and SaaS platforms with scalable architecture and automated CI/CD.',
    solutions: ['Full-Stack Product Engineering', 'Cloud Cost Optimization', 'SOC 2 Readiness Sprints'],
    outcomeMetric: '60% faster time-to-market for Series A/B launches',
  },
  {
    id: 'government',
    name: 'Government',
    sectorCode: 'GOV · 07',
    headline: 'Sovereign Cloud Infrastructure & Citizen Digital Services',
    description:
      'Delivering highly secure, accessible public-sector portals, smart-city telemetry platforms, and defence-grade cybersecurity operations.',
    solutions: ['Sovereign Data Residency', 'Accessible Citizen Portals', 'Critical Infrastructure Defense'],
    outcomeMetric: '100% adherence to national security compliance frameworks',
  },
  {
    id: 'enterprises',
    name: 'Enterprises',
    sectorCode: 'ENT · 08',
    headline: 'Global ERP Modernization & Autonomous Enterprise AI',
    description:
      'Transforming multi-national operations by bridging legacy core systems with modern microservices, enterprise knowledge AI, and hybrid cloud governance.',
    solutions: ['Legacy Core Modernization', 'Enterprise Copilot Ecosystems', 'Global NOC/SOC Management'],
    outcomeMetric: '42% reduction in annual infrastructure operating costs',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'ASMA Intelligent Systems migrated our core financial clearing platform to a multi-region Azure Kubernetes architecture while embedding real-time fraud detection. We achieved zero downtime during cutover and cut infrastructure latency in half.',
    author: 'Vikramaditya Rao',
    role: 'Chief Technology Officer',
    organization: 'Meridian FinCorp Global',
    industry: 'Finance · Enterprise Cloud & AI',
    rating: 5,
    verifiedImpact: '54% Latency Reduction · Zero-Downtime Cutover',
  },
  {
    id: 't2',
    quote:
      'Their cybersecurity and infrastructure engineering teams overhauled our hospital network across 14 facilities. Automated threat containment and HIPAA compliance auditing reduced our security audit preparation from months to days.',
    author: 'Dr. Ananya Deshmukh',
    role: 'VP of Digital Health & Security',
    organization: 'Aegis Healthcare Network',
    industry: 'Healthcare · Cybersecurity & Infrastructure',
    rating: 5,
    verifiedImpact: 'ISO 27001 & HIPAA Certified · <10m Threat Containment',
  },
  {
    id: 't3',
    quote:
      'Partnering with ASMA Intelligent Systems for our predictive supply chain AI and custom ERP portal transformed our manufacturing operations. Their engineers deliver with the rigor and architectural clarity of a tier-one global consultancy.',
    author: 'Siddharth Menon',
    role: 'Head of Global Operations',
    organization: 'Vanguard Precision Industries',
    industry: 'Manufacturing · AI & Software Engineering',
    rating: 5,
    verifiedImpact: '31% Less Unplanned Downtime · 4.2x ROI in Year 1',
  },
];
