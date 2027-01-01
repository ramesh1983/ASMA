export type ProductExplorerTab = 'erp-modules' | 'enterprise-ai' | 'security' | 'devops';

export type ErpModuleGroup =
  | 'Core Student & Academics'
  | 'Finance, HR & Operations'
  | 'Campus, Safety & Co-Curricular'
  | 'Compliance, AI & Governance';

export interface ProductOverviewStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface CapabilityPillar {
  id: ProductExplorerTab;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  highlights: string[];
  badge: string;
}

export interface ProductErpModule {
  id: number;
  code: string;
  title: string;
  group: ErpModuleGroup;
  summary: string;
  boardCoverage: string[];
  keyFeatures: string[];
}

export interface ArchitectureLayerSpec {
  layerNumber: number;
  layer: string;
  technology: string;
  category:
    | 'Client & Edge'
    | 'Core & AI Engines'
    | 'Data & Streaming'
    | 'Gateway & Cloud'
    | 'GitOps & Infra'
    | 'Observability';
  specification: string;
}

export interface MicroserviceSpec {
  name: string;
  runtime: string;
  port: number;
  kongPath: string;
  target: string;
  category:
    | 'Core Academic & Student'
    | 'Administration & Finance'
    | 'Campus Life & Operations'
    | 'Intelligence & Gateway';
}

export interface KeycloakPortalRole {
  role: 'student' | 'faculty' | 'dean' | 'admin';
  realmRoleName: string;
  displayName: string;
  personaTitle: string;
  authLevel: string;
  tokenLifetime: string;
  isolationScope: string;
  description: string;
  compositeRoles: string[];
  sampleCapabilities: string[];
}

export interface KedaScaledObjectSpec {
  name: string;
  targetDeployment: string;
  kind: 'ScaledObject' | 'ScaledJob';
  minReplicas: number;
  maxReplicas: number;
  triggers: string[];
}

export interface KafkaEventTopicSpec {
  topic: string;
  partitions: number;
  replicationFactor: number;
  domain: string;
}

export interface ProductAiFeature {
  title: string;
  category: 'Copilot & Chatbot' | 'RAG & Analytics' | 'Academic Automation' | 'Operations & Vision';
  description: string;
}

export interface MobileRoleApp {
  name: string;
  stack: string;
  capabilities: string[];
}

export interface ProductSearchEntry {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  targetTab: ProductExplorerTab;
  keywords: string[];
}

export const PRODUCT_OVERVIEW = {
  id: 'ramesh-edunexgen',
  name: 'Nexus Cloud ERP',
  subtitle: 'EduNexus Enterprise Education & Autonomous AI Platform',
  kicker: 'Flagship Product · Cloud-Native Multi-Tenant ERP',
  tagline:
    'Next-generation, cloud-native, multi-tenant Education & Enterprise ERP engineered for schools, colleges, autonomous institutes, and universities.',
  description:
    'Built to unify the complete institutional lifecycle—from admissions CRM, multi-board academics (State Board, Matriculation, CBSE, ICSE), OBE/NAAC/NBA tracking, and UPI fee collections to biometric attendance, fleet GPS telemetry, double-entry accounting, multi-currency consolidation, Keycloak OIDC RBAC, autonomous AI advisory, and Amazon EKS deployment.',
  repoContext: 'Sourced directly from the ramesh-edunexgen platform codebase',
  regionAndSovereignty: 'AWS Mumbai (ap-south-1) · Multi-AZ VPC across 3 Availability Zones',
  stats: [
    {
      id: 'modules',
      value: '37',
      label: 'Integrated ERP Modules',
      detail: 'MOD-01 to MOD-37 across academics, finance, campus ops, and AI governance',
    },
    {
      id: 'microservices',
      value: '18',
      label: 'Containerized Microservices',
      detail: 'Spring Boot 3.3, FastAPI 0.111, Go 1.23, and Node.js 20 behind Kong Gateway',
    },
    {
      id: 'layers',
      value: '15',
      label: 'Enterprise Stack Layers',
      detail: 'Prescribed architecture from Next.js/Flutter edge to OpenTelemetry tracing',
    },
    {
      id: 'boards',
      value: '4',
      label: 'School Boards Supported',
      detail: 'TN State Board (Samacheer Kalvi), Matriculation, CBSE, and CISCE (ICSE/ISC)',
    },
  ] as ProductOverviewStat[],
};

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'erp-modules',
    index: '01',
    title: 'Education ERP & School Suite',
    shortLabel: '37 ERP Modules',
    badge: 'MOD-01 – MOD-37',
    summary:
      'Complete institutional operations covering K–12 multi-board schools and higher-ed lifecycles: SIS, Admissions CRM, Timetable, Attendance, Fees, Exams, HPC Report Cards, LMS, Transport, Hostel, Library, Health/POCSO, and India regulatory exports.',
    highlights: [
      'TN EMIS, UDISE+, APAAR ID, DigiLocker & RTE 25% quota tracking',
      'Samacheer Kalvi, Matriculation, CBSE (OASIS/LOC) & CISCE board coverage',
      'Biometric, RFID, QR, Face-ID attendance & AIS-140 GPS fleet tracking',
    ],
  },
  {
    id: 'enterprise-ai',
    index: '02',
    title: 'Enterprise Finance, Mobile & AI Copilot',
    shortLabel: 'Finance, Mobile & AI',
    badge: 'DeanAI · EduBot · Flutter',
    summary:
      'Double-entry trust accounting with Tally Prime sync, statutory payroll (EPF/ESI/PT/TDS), multi-currency FX consolidation (INR, USD, EUR, GBP, SGD), native Flutter mobile apps, and AI copilots powered by server-side Gemini APIs and pgvector RAG.',
    highlights: [
      'DeanAI strategic copilot & EduBot 24×7 bilingual (Tamil/English) enquiry desk',
      'Flutter native suite: Student, Staff & Management apps with offline SQLite',
      'Double-entry general ledger, UPI reconciliation, Form 16 & cost centers',
    ],
  },
  {
    id: 'security',
    index: '03',
    title: 'Multi-Tenant Auth & Keycloak RBAC',
    shortLabel: 'Auth & Tenancy',
    badge: 'OIDC · RS256 · DPDPA',
    summary:
      'Keycloak realm (edunexus-erp) enforcing RFC 7519 RS256 JWTs, composite role hierarchies across 4 portal personas and 17 school roles, maker-checker approvals, Tenant Customization Studio, and dual schema-pool / dedicated-silo isolation.',
    highlights: [
      'Shared Multi-Tenant Pool (Schema-per-Tenant) or Dedicated Isolated Pods',
      'AAL1/OTP up to AAL3/FIDO2 hardware key assurance across portal roles',
      'AES-256 at rest, TLS 1.3 in transit, WORM audit trail & DPDPA 2023 consent',
    ],
  },
  {
    id: 'devops',
    index: '04',
    title: 'SRE, Cloud, DevOps & KEDA Stack',
    shortLabel: 'Cloud & Observability',
    badge: 'EKS v1.30 · KEDA · OTel',
    summary:
      'Production-oriented AWS EKS v1.30 blueprint with Kong Gateway 3.6 KIC, 18 microservices, 5 KEDA event-driven ScaledObject/ScaledJob definitions, Kafka MSK topics, DevSecOps scanning, Prometheus/Grafana dashboards, and OpenTelemetry tracing.',
    highlights: [
      '4 deployment modes: Native K8s, Helm Umbrella, Argo CD GitOps & shell scripts',
      'KEDA scaling on Kafka lag, Redis streams, Prometheus & Cron schedules',
      'Gitleaks, Trivy CVE scan & CycloneDX v1.5 SBOM in CI/CD pipelines',
    ],
  },
];

export const ERP_MODULE_GROUPS: ErpModuleGroup[] = [
  'Core Student & Academics',
  'Finance, HR & Operations',
  'Campus, Safety & Co-Curricular',
  'Compliance, AI & Governance',
];

export const ERP_37_MODULES: ProductErpModule[] = [
  {
    id: 1,
    code: 'MOD-01',
    title: 'Student Management System (SIS)',
    group: 'Core Student & Academics',
    summary:
      '360-degree student lifecycle from registration, EMIS/APAAR ID, sibling linking, and documents to QR-verified TC/Bonafide generation.',
    boardCoverage: ['TN State Board', 'Matriculation', 'CBSE', 'ICSE'],
    keyFeatures: [
      'Admission No, Roll No & TN EMIS Number generation',
      'QR / RFID digital ID card & house allocation',
      'Sibling linking & family ID for fee concessions',
      'QR-verified Transfer Certificate (TC) & Bonafide certificates',
      'Bulk Excel/CSV import/export & duplicate detection',
    ],
  },
  {
    id: 2,
    code: 'MOD-02',
    title: 'Admission Management / Admission CRM',
    group: 'Core Student & Academics',
    summary:
      'Multi-channel admission enquiry pipeline, entrance tests, merit lists, RTE 25% quota tracking, and one-click conversion to SIS.',
    boardCoverage: ['Grades LKG–12', 'RTE 25% Quota', 'All Boards'],
    keyFeatures: [
      'Walk-in, phone, website, QR & WhatsApp lead capture',
      'Stage pipeline from Enquiry to Enrolled',
      'UPI / gateway application fee collection',
      'Entrance exam marks, merit & waiting lists',
      'One-click applicant-to-student conversion',
    ],
  },
  {
    id: 3,
    code: 'MOD-03',
    title: 'Academic Management',
    group: 'Core Student & Academics',
    summary:
      'Multi-board academic structure, Samacheer/CBSE/ICSE streams, NEP 2020 competency mapping, Ennum Ezhuthum FLN, and lesson planning.',
    boardCoverage: ['Samacheer Kalvi', 'CBSE NCF', 'ICSE/ISC', 'NEP 2020'],
    keyFeatures: [
      'Pre-KG to Class 12 class, section & stream setup',
      'Annual, monthly, weekly & daily lesson plans with HOD approval',
      'Teacher daily teaching diary & syllabus completion tracking',
      'NEP 2020 / NCF / Ennum Ezhuthum competency mapping',
      'Remedial, Olympiad, NEET & JEE foundation batch tracking',
    ],
  },
  {
    id: 4,
    code: 'MOD-04',
    title: 'Timetable Management',
    group: 'Core Student & Academics',
    summary:
      'AI auto-timetable generator, clash detection, teacher workload balancing, and automatic substitution alerts for absent teachers.',
    boardCoverage: ['Grades 1–12', 'Lab & Activity Periods'],
    keyFeatures: [
      'Class, teacher, room & lab-wise scheduling',
      'Double period & zero-period configuration',
      'Automatic teacher, room & subject clash detection',
      'Daily substitution finder with instant staff notifications',
    ],
  },
  {
    id: 5,
    code: 'MOD-05',
    title: 'Attendance Management',
    group: 'Core Student & Academics',
    summary:
      'Daily, period-wise, and session attendance via Mobile App, Biometric, RFID, QR, and Facial Recognition with instant parent alerts.',
    boardCoverage: ['TN EMIS Live Push', '75% DGE Board Rule'],
    keyFeatures: [
      'Morning/afternoon & period-wise attendance modes',
      'Biometric, RFID, QR, facial recognition & mobile app input',
      'Instant absence alerts via SMS, WhatsApp & App push',
      'Defaulter warning list below 75% board threshold',
      'Cutoff lock & audited backdated edit permissions',
    ],
  },
  {
    id: 6,
    code: 'MOD-06',
    title: 'Fees Management',
    group: 'Finance, HR & Operations',
    summary:
      'TN Fee Determination Committee compliant fee structures, UPI/Gateway collection, sibling/RTE waivers, receipts, and Tally export.',
    boardCoverage: ['TN Fee Committee Norms', 'RTE 25% Waiver', 'UPI 2.0'],
    keyFeatures: [
      'Multi-head & flexible installment fee structures',
      'UPI, QR, card, net banking, cash, cheque & DD modes',
      'Sibling, merit, EWS & RTE 100% waiver approvals',
      'A4/A5/thermal/PDF receipts with WhatsApp share',
      'Student/family ledgers, BRS & Tally export',
    ],
  },
  {
    id: 7,
    code: 'MOD-07',
    title: 'Examination Management',
    group: 'Core Student & Academics',
    summary:
      'FA/SA, Quarterly, Half-Yearly, Annual, Pre-Board & SSLC/HSC Public Exam scheduling, seating plans, hall tickets, moderation, and rank analysis.',
    boardCoverage: ['TN DGE SSLC/HSC', 'CBSE CCE/Term', 'ICSE/ISC'],
    keyFeatures: [
      'Exam hall seating plans, invigilator charts & admit cards',
      '8-point / 9-point / GPA / CGPA / percentage grading scales',
      'Grace marks, moderation & multi-level verification lock',
      'Result publishing, topper lists & pass/fail analytics',
    ],
  },
  {
    id: 8,
    code: 'MOD-08',
    title: 'Report Card Management',
    group: 'Core Student & Academics',
    summary:
      'Customizable CBSE, ICSE, Samacheer State Board, and NEP 2020 Holistic Progress Cards (HPC) with digital signatures and bulk PDF printing.',
    boardCoverage: ['CBSE Pattern', 'ICSE/ISC', 'TN Samacheer', 'NEP 2020 HPC'],
    keyFeatures: [
      'Board-ready templates & NEP 2020 Holistic Progress Card',
      'Co-scholastic, sports, health & attendance summaries',
      'AI-assisted teacher remark bank & digital signatures',
      'Bulk PDF generation & parent digital acknowledgement',
    ],
  },
  {
    id: 9,
    code: 'MOD-09',
    title: 'Homework, Assignment and School Diary',
    group: 'Core Student & Academics',
    summary:
      'Daily class/subject homework, voice/PDF attachments, online submission grading, holiday homework, and two-way parent digital diary.',
    boardCoverage: ['Grades LKG–12', 'Tamil & English Medium'],
    keyFeatures: [
      'PDF, Word, image, audio note & video attachments',
      'Online student submissions & teacher rubric feedback',
      'Parent alerts for homework & non-submission tracking',
      'Two-way parent-teacher digital diary with read receipts',
    ],
  },
  {
    id: 10,
    code: 'MOD-10',
    title: 'Learning Management System (LMS)',
    group: 'Core Student & Academics',
    summary:
      'Digital repository for Samacheer/NCERT textbooks, recorded video lessons, Google Meet/Zoom live classes, MCQ quizzes, and AI learning paths.',
    boardCoverage: ['DIKSHA / TNTP Sync', 'NEET/JEE/CUET Prep'],
    keyFeatures: [
      'Chapter-wise notes, PDFs, e-books & video lecture library',
      'Zoom, Google Meet & Microsoft Teams live integration',
      'Bloom’s taxonomy tagged question banks & auto-graded quizzes',
      'Engagement telemetry & completion certificates',
    ],
  },
  {
    id: 11,
    code: 'MOD-11',
    title: 'Parent Portal and Parent Mobile App',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Single login with multi-child switcher, live bus GPS map, 1-click UPI fee payment, homework, report cards, PTM booking, and Tamil/English UI.',
    boardCoverage: ['iOS & Android', 'Tamil + English Bilingual'],
    keyFeatures: [
      'Multi-child sibling switcher & digital student ID',
      'Live bus GPS tracking with pickup/drop ETA alerts',
      'Online UPI fee payments, receipts & leave requests',
      'PTM slot booking & English/Tamil push notifications',
    ],
  },
  {
    id: 12,
    code: 'MOD-12',
    title: 'Teacher Mobile App and Teacher Portal',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Quick attendance marking, homework posting, exam marks entry, lesson plan tracker, substitution alerts, leave application, and payslip download.',
    boardCoverage: ['BT Assistants', 'PG Assistants', 'PRT/TGT/PGT'],
    keyFeatures: [
      'Under-60-second classroom attendance marking',
      'Camera/file homework posting & exam marks entry',
      'Self-attendance (GPS/selfie/biometric) & leave tracking',
      'Payslip, tax statement & substitution notifications',
    ],
  },
  {
    id: 13,
    code: 'MOD-13',
    title: 'Communication Management',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'TRAI DLT-compliant SMS, Official WhatsApp Business API, Email, Push notifications, and emergency voice broadcasts in Tamil & English.',
    boardCoverage: ['TRAI DLT Approved', 'WhatsApp Business API'],
    keyFeatures: [
      'Targeted broadcasts by wing, class, bus route, hostel or defaulters',
      'DLT SMS templates, WhatsApp Business API, Email & IVR voice',
      'Automated absent, fee confirmation & bus boarding triggers',
      'Emergency rain-holiday / closure alerts & delivery reports',
    ],
  },
  {
    id: 14,
    code: 'MOD-14',
    title: 'Transport Management',
    group: 'Finance, HR & Operations',
    summary:
      'TN RTO compliance (FC, Insurance, Permit, Speed Governor), AIS-140 GPS live tracking, RFID boarding alerts, fuel/maintenance logs, and route fee slabs.',
    boardCoverage: ['TN RTO School Bus Norms', 'AIS-140 GPS & RFID'],
    keyFeatures: [
      'FC, Insurance, Permit, PUC & Speed Governor expiry alerts',
      'Driver/conductor police verification & license tracking',
      'RFID/QR boarding & real-time GPS route playback',
      'Geo-fencing, overspeeding, fuel & mileage logs',
    ],
  },
  {
    id: 15,
    code: 'MOD-15',
    title: 'Library Management',
    group: 'Core Student & Academics',
    summary:
      'Barcode/RFID book cataloguing, DDC classification, issue/return/renewal, overdue fine sync with fee ledger, digital e-books, and stock verification.',
    boardCoverage: ['Barcode & RFID', 'NDLI & Samacheer e-Books'],
    keyFeatures: [
      'ISBN lookup, accession numbering & barcode/RFID tagging',
      'Koha / MARC21 & NDLI compatible digital library access',
      'Overdue fine sync & TC/staff no-dues clearance',
      'Annual stock audit & footfall analytics',
    ],
  },
  {
    id: 16,
    code: 'MOD-16',
    title: 'Hostel / Boarding Management',
    group: 'Finance, HR & Operations',
    summary:
      'Boys/Girls hostel blocks, room/bed allocation, night roll-call attendance, parent-approved gate outpass, weekly mess menu, and warden incident logs.',
    boardCoverage: ['Residential & Day-Cum-Boarding'],
    keyFeatures: [
      'Block, floor, AC/Non-AC room & bed allocation matrix',
      'Morning & night biometric roll-call attendance',
      'Parent app/OTP approved gate outpass & visitor log',
      'Weekly mess menu, stock consumption & pocket money wallet',
    ],
  },
  {
    id: 17,
    code: 'MOD-17',
    title: 'HR and Staff Management',
    group: 'Finance, HR & Operations',
    summary:
      'Complete staff lifecycle from recruitment, TN-TET/TRB verification, and biometric attendance to leave management, KPI appraisals, and F&F exit clearance.',
    boardCoverage: ['TN-TET / TRB / CBSE Norms', 'Teaching & Non-Teaching'],
    keyFeatures: [
      'Recruitment pipeline, qualification & police verification',
      'Biometric/RFID/geo-fenced attendance & leave policies',
      '360-degree appraisals & 50-hour CPD training tracking',
      'Resignation, no-dues clearance & F&F settlement',
    ],
  },
  {
    id: 18,
    code: 'MOD-18',
    title: 'Payroll Management',
    group: 'Finance, HR & Operations',
    summary:
      'Automated monthly payroll with Basic/DA/HRA, PF/ESI/TN Professional Tax/TDS deductions, LOP sync, bank NEFT advice file, and Form 16 generation.',
    boardCoverage: ['EPF / ESI / TN PT / TDS', '7th Pay & Private Scales'],
    keyFeatures: [
      'UGC 7th Pay Commission & private school pay scales',
      'EPF, ESI, Professional Tax, TDS & loan EMI deductions',
      'One-click payroll lock, payslip PDF & bank NEFT advice export',
      'Form 16 projections & gratuity calculation',
    ],
  },
  {
    id: 19,
    code: 'MOD-19',
    title: 'Accounting and Finance',
    group: 'Finance, HR & Operations',
    summary:
      'Double-entry accounting: Chart of Accounts, Cash/Bank Book, Payment/Receipt/Contra/Journal Vouchers, Trial Balance, P&L, Balance Sheet, and Tally integration.',
    boardCoverage: ['Educational Trust / Society Accounting', 'Tally Prime XML'],
    keyFeatures: [
      'Cost centers & auto-posting from fees, payroll & purchases',
      'Payment, Receipt, Contra & Journal vouchers + BRS',
      'Fixed asset register, depreciation & budget vs actuals',
      'Trial Balance, P&L, Balance Sheet & Tally/Zoho Books export',
    ],
  },
  {
    id: 20,
    code: 'MOD-20',
    title: 'Inventory, Store and Asset Management',
    group: 'Finance, HR & Operations',
    summary:
      'Procurement workflow (PR to PO to GRN to Invoice), uniform & book store sales, lab consumables, and QR fixed asset tagging.',
    boardCoverage: ['Central Store', 'Labs & Smart Classrooms'],
    keyFeatures: [
      'Multi-store setup across labs, sports, infirmary & central store',
      'PR, vendor quotation comparison, PO & GRN quality checks',
      'Uniform/book kit distribution & reorder level alerts',
      'Barcode/QR asset tagging, AMC & warranty tracking',
    ],
  },
  {
    id: 21,
    code: 'MOD-21',
    title: 'School Website and Digital Presence',
    group: 'Compliance, AI & Governance',
    summary:
      'Dynamic school website CMS synced with ERP for notices, events, topper lists, Mandatory Public Disclosure (CBSE/TN), career portal, and online admission links.',
    boardCoverage: ['SEO Ready', 'CBSE OASIS Public Disclosure'],
    keyFeatures: [
      'No-code CMS synced with ERP notices, circulars & events',
      'CBSE / State Board Mandatory Public Disclosure pages',
      'Public TC verification, admission enquiry & fee payment links',
      'HR-connected career portal, gallery & SEO metadata',
    ],
  },
  {
    id: 22,
    code: 'MOD-22',
    title: 'Visitor, Gate and Security Management',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Mobile OTP & photo visitor check-in, instant badge printing, pre-approved parent appointments, student early departure OTP verification, and material gate passes.',
    boardCoverage: ['Safe School Gate Protocol', 'QR & OTP Verification'],
    keyFeatures: [
      'Photo, mobile OTP & ID proof scan visitor check-in',
      'Pre-approved appointment QR & blacklist alerts',
      'Early departure & primary pickup photo/OTP verification',
      'Material inward/outward & emergency evacuation lists',
    ],
  },
  {
    id: 23,
    code: 'MOD-23',
    title: 'Student Health, Infirmary and Child Safety',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Electronic student health card, BMI/dental/eye camp logs, infirmary visit parent alerts, psychological counselling records, and POCSO safety audits.',
    boardCoverage: ['TN School Health Program', 'POCSO & NCPCR Norms'],
    keyFeatures: [
      'Electronic health card, allergies & vaccination records',
      'Sick-bay visit logs with instant parent alerts',
      'SEN / IEP tracking & role-restricted counselling notes',
      'POCSO awareness, anti-bullying & safety drill logs',
    ],
  },
  {
    id: 24,
    code: 'MOD-24',
    title: 'Activity, Club, Sports and Event Management',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      '4-House system points leaderboard, Eco/Robotics/Tamil Mandram clubs, SDAT sports tournaments, Kalaignar Sports Kit tracking, and field trip digital consent.',
    boardCoverage: ['Kalai Thiruvizha', 'SDAT / SGFI Sports', 'NCC / Bharat Scouts'],
    keyFeatures: [
      'Chola, Chera, Pandya & Pallava house leaderboard',
      'Clubs, NCC, NSS, Scouts & Guides enrolment',
      'Event draws, judge scoring & bulk certificate generator',
      'Excursion itineraries, bus allocation & digital parent consent',
    ],
  },
  {
    id: 25,
    code: 'MOD-25',
    title: 'Parent-Teacher Meeting (PTM) Management',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Class-wise PTM slot scheduling, parent booking via app, online video PTM links, 360° student snapshot during PTM, action items, and feedback surveys.',
    boardCoverage: ['Offline & Online Video PTM', 'SMC Meetings'],
    keyFeatures: [
      'Time-slot booking via mobile app to avoid crowding',
      'Virtual video PTM link generation',
      'Live attendance, marks & fee snapshot during meetings',
      'Discussion action items & post-PTM feedback surveys',
    ],
  },
  {
    id: 26,
    code: 'MOD-26',
    title: 'CBSE / ICSE / State Board Compliance',
    group: 'Compliance, AI & Governance',
    summary:
      'TN DGE SSLC/HSC nominal rolls, CBSE OASIS & LOC data export, CISCE registration, affiliation renewal reminders, and board result analytics.',
    boardCoverage: ['TN DGE SSLC & HSC', 'CBSE OASIS & LOC', 'CISCE Portal'],
    keyFeatures: [
      'UDISE+, Affiliation, NOC, Fire & Sanitary renewal alerts',
      'CBSE OASIS & LOC Class IX–XII export validation',
      'ICSE/ISC & TN DGE SSLC/HSC subject validation',
      'Board-prescribed practical/internal marks export',
    ],
  },
  {
    id: 27,
    code: 'MOD-27',
    title: 'India-Specific Regulatory & Government Features',
    group: 'Compliance, AI & Governance',
    summary:
      'TN EMIS sync, UDISE+ Student/Teacher/Infrastructure DCF export, 12-digit APAAR ID & PEN tracking, DigiLocker marklists, RTE 25% reimbursement, and NEP 2020 5+3+3+4.',
    boardCoverage: ['TN EMIS Portal', 'UDISE+ DCF', 'APAAR / DigiLocker', 'RTE 25%'],
    keyFeatures: [
      'UDISE+ Student, Teacher & Infrastructure DCF readiness',
      'PEN, TN EMIS & APAAR ID consent tracking',
      'Masked Aadhaar storage & DigiLocker readiness',
      'Mid-Day Meal / CM Breakfast Scheme / PM POSHAN logs',
      'DPDPA 2023 verifiable parental consent for minors',
    ],
  },
  {
    id: 28,
    code: 'MOD-28',
    title: 'Student Scholarship and Financial Aid',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Government and Trust Merit Scholarships with eligibility rules, verification workflow, and automatic fee ledger adjustment.',
    boardCoverage: ['TN State Scholarships', 'NSP', 'Trust Merit Aid'],
    keyFeatures: [
      'Government, Trust, Merit, Sports, EWS & Staff Ward schemes',
      'Marks, attendance, income & category eligibility rules',
      'Verification workflow & automatic fee due adjustment',
      'Academic-performance based renewal tracking',
    ],
  },
  {
    id: 29,
    code: 'MOD-29',
    title: 'Alumni Management',
    group: 'Campus, Safety & Co-Curricular',
    summary:
      'Automatic alumni conversion after Class 10/12 graduation, batch-wise global directory, reunion ticketing, mentorship, and 80G endowment donations.',
    boardCoverage: ['Class 10 & 12 Graduates', 'Endowment & Mentorship'],
    keyFeatures: [
      'Auto-conversion of graduated cohorts to alumni directory',
      'Batch & profession directory with profile updates',
      'Reunion ticketing & career mentorship scheduling',
      'Endowment fund donations with 80G receipt generation',
    ],
  },
  {
    id: 30,
    code: 'MOD-30',
    title: 'Principal, Correspondent & Management Dashboard',
    group: 'Compliance, AI & Governance',
    summary:
      'Real-time morning snapshot of student/staff attendance, fee collection vs target, admission funnel, board exam trends, bus fleet status, and pending approvals.',
    boardCoverage: ['Correspondent / Secretary', 'Principal / Dean'],
    keyFeatures: [
      'Daily attendance, substitute coverage & running buses view',
      'Admission funnel, fee collections & overdue summary',
      'Pending approval queue (Concessions, Leaves, POs, Vouchers)',
      'Multi-branch KPI comparison & PTR analytics',
    ],
  },
  {
    id: 31,
    code: 'MOD-31',
    title: 'Reports, MIS and Custom Report Builder',
    group: 'Compliance, AI & Governance',
    summary:
      '200+ ready-to-print statutory & management reports across all modules plus drag-and-drop Custom Report Builder with scheduled MIS dispatch.',
    boardCoverage: ['Excel / PDF / CSV / Tally', 'Scheduled Email Reports'],
    keyFeatures: [
      '200+ operational & statutory pre-built registers',
      'Drag-and-drop custom report builder with grouping & filters',
      'Excel, CSV, PDF & print-ready export options',
      'Automated daily/weekly MIS report delivery',
    ],
  },
  {
    id: 32,
    code: 'MOD-32',
    title: 'Multi-Branch / School Group / Trust Management',
    group: 'Compliance, AI & Governance',
    summary:
      'Centralized Chairman/Correspondent command center across multiple campuses with inter-branch transfers and consolidated financials.',
    boardCoverage: ['Multi-Campus Trust', 'Kubernetes Namespace Isolation'],
    keyFeatures: [
      'Trust chairman dashboard with branch switcher & isolation',
      'Inter-branch student & staff transfer workflows',
      'Centralized procurement, fee heads & academic policies',
      'Separate branch branding, receipt series & bank accounts',
    ],
  },
  {
    id: 33,
    code: 'MOD-33',
    title: 'System Administration, Security and Privacy',
    group: 'Compliance, AI & Governance',
    summary:
      'Keycloak OIDC RBAC, 2FA/OTP, field-level encryption, maker-checker approvals, immutable audit logs, KEDA autoscaling, and DPDPA parental consent.',
    boardCoverage: ['Keycloak RS256 OIDC', 'AWS EKS + KEDA', 'DPDPA 2023'],
    keyFeatures: [
      'Granular module/screen/action RBAC & maker-checker flows',
      'MFA (OTP/2FA) & SSO (Google, Microsoft, Keycloak OIDC)',
      'Immutable audit logs with old-vs-new value diffs',
      'Year-end rollover wizard, cloud backup & point-in-time recovery',
    ],
  },
  {
    id: 34,
    code: 'MOD-34',
    title: 'Dedicated Mobile Apps / Role Views',
    group: 'Compliance, AI & Governance',
    summary:
      'Role-tailored mobile views for Parent, Student, Teacher, Principal/Management, Driver/Attendant, Security Gate Guard, and Hostel Warden.',
    boardCoverage: ['PWA & Native Simulator', '12 Role Personas'],
    keyFeatures: [
      'Parent & Student App with LMS, fees, attendance & bus map',
      'Teacher App for attendance, marks, diary & payslips',
      'Principal App for live KPIs & one-tap approvals',
      'Driver, Security Gate & Hostel Warden specialized views',
    ],
  },
  {
    id: 35,
    code: 'MOD-35',
    title: 'Practical AI Features for Modern Schools',
    group: 'Compliance, AI & Governance',
    summary:
      'AI capabilities including bilingual Tamil/English chatbot, timetable optimizer, question paper generator, at-risk student predictor, and OCR scanner.',
    boardCoverage: ['Tamil + English NLP', 'NEP 2020 Bloom Taxonomy'],
    keyFeatures: [
      '24×7 bilingual Admission & Parent Helpdesk Chatbot',
      'Syllabus-grounded question paper, quiz & lesson plan generator',
      'At-Risk Student Early Warning & fee cashflow forecasting',
      'OCR document scanning & natural language principal search',
    ],
  },
  {
    id: 36,
    code: 'MOD-36',
    title: 'Essential Integrations & Open APIs',
    group: 'Compliance, AI & Governance',
    summary:
      'Pre-built connectors for UPI payment gateways, TRAI DLT SMS, WhatsApp Cloud API, Biometric/RFID/AIS-140 GPS, Tally Prime, DigiLocker, and UDISE+.',
    boardCoverage: ['REST APIs & Webhooks', 'Hardware & FinTech Ready'],
    keyFeatures: [
      'Razorpay, PayU, Easebuzz, CCAvenue, Paytm, Cashfree, BillDesk & BBPS',
      'WhatsApp Business API, DLT SMS, AWS SES/SendGrid, IVR & FCM/APNs',
      'eSSL/ZKTeco/Matrix biometric, UHF RFID, AIS-140 GPS & barcode scanners',
      'Google Workspace, M365, Zoom, Tally Prime, Zoho Books & REST webhooks',
    ],
  },
  {
    id: 37,
    code: 'MOD-37',
    title: 'Recommended ERP User Roles (17 Roles)',
    group: 'Compliance, AI & Governance',
    summary:
      'Pre-configured RBAC personas spanning Chairman/Trustee and Principal to Class Teacher, Accountant, Librarian, Warden, Driver, Parent, and Student.',
    boardCoverage: ['17 Pre-Configured School Roles', 'Maker-Checker Governed'],
    keyFeatures: [
      'Leadership: Chairman/Correspondent, Director, Principal, Wing Head',
      'Operations: Admin, Admission Counsellor, Exam Controller, Cashier/Accountant',
      'Academic & Campus: HR/Payroll, Teachers, Librarian, Transport & Store Managers',
      'Safety & Community: Hostel Warden/Nurse, Gate Security, Parent, Student/Alumni',
    ],
  },
];

export const ARCHITECTURE_15_LAYERS: ArchitectureLayerSpec[] = [
  {
    layerNumber: 1,
    layer: 'Web',
    technology: 'Next.js + TypeScript',
    category: 'Client & Edge',
    specification:
      'React 18 / Next.js 14 App Router with SSR, PWA support, TanStack Query, dynamic multi-tenant routing, and W3C traceparent propagation.',
  },
  {
    layerNumber: 2,
    layer: 'Mobile',
    technology: 'Flutter',
    category: 'Client & Edge',
    specification:
      'Single Dart codebase compiling to native ARM64 for Android & iOS covering Student, Staff, and Management apps with offline SQLite cache.',
  },
  {
    layerNumber: 3,
    layer: 'Core Backend',
    technology: 'Java Spring Boot',
    category: 'Core & AI Engines',
    specification:
      'Spring Boot 3.3.0 on Java 21 LTS; Spring Data JPA multi-tenant routing, Resilience4j circuit breakers, Micrometer Actuator, GraalVM ready.',
  },
  {
    layerNumber: 4,
    layer: 'AI Backend',
    technology: 'Python FastAPI',
    category: 'Core & AI Engines',
    specification:
      'FastAPI 0.111 on Python 3.11 with async ASGI event loop, Pydantic v2 data contracts, and LangChain/LlamaIndex agent pipelines.',
  },
  {
    layerNumber: 5,
    layer: 'Database',
    technology: 'PostgreSQL',
    category: 'Data & Streaming',
    specification:
      'Amazon Aurora PostgreSQL 16.2 Multi-AZ Serverless v2 (2–32 ACUs) with schema-per-tenant isolation, Row-Level Security (RLS), and PgBouncer.',
  },
  {
    layerNumber: 6,
    layer: 'Cache',
    technology: 'Redis',
    category: 'Data & Streaming',
    specification:
      'AWS ElastiCache Redis 7.2 Multi-AZ replication group with TLS in-transit encryption for sessions, token buckets, and live GPS coordinates.',
  },
  {
    layerNumber: 7,
    layer: 'Messaging',
    technology: 'Apache Kafka',
    category: 'Data & Streaming',
    specification:
      'Apache Kafka 3.6 on AWS MSK for domain event topics (biometric punches, UPI webhooks, bus telematics) with Snappy compression and TLS.',
  },
  {
    layerNumber: 8,
    layer: 'AI Vector Storage',
    technology: 'pgvector',
    category: 'Data & Streaming',
    specification:
      'Native PostgreSQL vector extension with HNSW & IVFFlat indexing for syllabus semantic search, recommendations, and Bloom’s taxonomy RAG.',
  },
  {
    layerNumber: 9,
    layer: 'API Gateway',
    technology: 'Kong Gateway',
    category: 'Gateway & Cloud',
    specification:
      'Kong Gateway 3.6 with Kubernetes Ingress Controller (KIC): tenant rate limiting (1,000 req/min), JWT auth, CORS, and tracing plugins.',
  },
  {
    layerNumber: 10,
    layer: 'Containerization',
    technology: 'Docker',
    category: 'Gateway & Cloud',
    specification:
      'Multi-stage distroless Alpine images running as non-root UID 10001; Trivy scanned for Critical/High CVEs with CycloneDX SBOM signing.',
  },
  {
    layerNumber: 11,
    layer: 'Orchestration',
    technology: 'Kubernetes + KEDA + Cluster Autoscaler',
    category: 'Gateway & Cloud',
    specification:
      'Amazon EKS 1.30 in ap-south-1 across 3 AZs with 3 node groups (Spring Boot, FastAPI AI, System/Kong), HPA v2, KEDA ScaledObjects & NetworkPolicies.',
  },
  {
    layerNumber: 12,
    layer: 'Deployment',
    technology: 'Helm + Argo CD',
    category: 'GitOps & Infra',
    specification:
      'Declarative GitOps App-of-Apps pattern syncing standalone microservice Helm charts, umbrella chart overrides, or pure native kubectl/Kustomize.',
  },
  {
    layerNumber: 13,
    layer: 'Infrastructure',
    technology: 'Terraform',
    category: 'GitOps & Infra',
    specification:
      'HashiCorp Terraform 1.8+ with S3 remote state and DynamoDB locking provisioning VPC (10.0.0.0/16), EKS, Aurora, ElastiCache, and MSK.',
  },
  {
    layerNumber: 14,
    layer: 'Monitoring',
    technology: 'Prometheus + Grafana',
    category: 'Observability',
    specification:
      'Prometheus Operator with custom PrometheusRule alerts (5xx, crashloops, Kafka lag) paired with multi-tier Grafana dashboards.',
  },
  {
    layerNumber: 15,
    layer: 'Tracing',
    technology: 'OpenTelemetry',
    category: 'Observability',
    specification:
      'OpenTelemetry Collector DaemonSet capturing W3C traceparent spans across Web, Kong, Spring Boot, FastAPI, databases, and Kafka.',
  },
];

export const MICROSERVICES_TOPOLOGY: MicroserviceSpec[] = [
  { name: 'admissions-service', runtime: 'Java Spring Boot 3.3', port: 8081, kongPath: '/api/v1/admissions', target: 'Aurora PostgreSQL', category: 'Core Academic & Student' },
  { name: 'admission-crm-service', runtime: 'Java Spring Boot 3.3', port: 8082, kongPath: '/api/v1/crm', target: 'Aurora PostgreSQL', category: 'Core Academic & Student' },
  { name: 'student-sis-service', runtime: 'Java Spring Boot 3.3', port: 8083, kongPath: '/api/v1/sis', target: 'Aurora PostgreSQL', category: 'Core Academic & Student' },
  { name: 'academics-obe-service', runtime: 'Java Spring Boot 3.3', port: 8084, kongPath: '/api/v1/academics', target: 'Aurora PostgreSQL', category: 'Core Academic & Student' },
  { name: 'lms-core-service', runtime: 'Java Spring Boot 3.3', port: 8085, kongPath: '/api/v1/lms', target: 'Aurora PostgreSQL', category: 'Core Academic & Student' },
  { name: 'timetable-engine-service', runtime: 'Python FastAPI 0.111', port: 8086, kongPath: '/api/v1/timetable', target: 'Redis + Aurora', category: 'Core Academic & Student' },
  { name: 'biometric-attendance-service', runtime: 'Go 1.23', port: 8087, kongPath: '/api/v1/attendance', target: 'Kafka + Redis + Aurora', category: 'Campus Life & Operations' },
  { name: 'fee-billing-service', runtime: 'Java Spring Boot 3.3', port: 8088, kongPath: '/api/v1/fees', target: 'Aurora PostgreSQL', category: 'Administration & Finance' },
  { name: 'hr-staff-service', runtime: 'Java Spring Boot 3.3', port: 8089, kongPath: '/api/v1/hr', target: 'Aurora PostgreSQL', category: 'Administration & Finance' },
  { name: 'payroll-epf-service', runtime: 'Java Spring Boot 3.3', port: 8090, kongPath: '/api/v1/payroll', target: 'Aurora PostgreSQL', category: 'Administration & Finance' },
  { name: 'library-koha-service', runtime: 'Java Spring Boot 3.3', port: 8091, kongPath: '/api/v1/library', target: 'Aurora PostgreSQL', category: 'Core Academic & Student' },
  { name: 'hostel-allotment-service', runtime: 'Java Spring Boot 3.3', port: 8092, kongPath: '/api/v1/hostel', target: 'Aurora PostgreSQL', category: 'Campus Life & Operations' },
  { name: 'transport-fleet-service', runtime: 'Go 1.23', port: 8093, kongPath: '/api/v1/transport', target: 'Kafka + Redis', category: 'Campus Life & Operations' },
  { name: 'parent-communication-service', runtime: 'Python FastAPI 0.111', port: 8094, kongPath: '/api/v1/comms', target: 'Kafka + AWS SNS/SES', category: 'Campus Life & Operations' },
  { name: 'reports-analytics-service', runtime: 'Python FastAPI 0.111', port: 8095, kongPath: '/api/v1/reports', target: 'Aurora Reader', category: 'Intelligence & Gateway' },
  { name: 'ai-advisor-agent', runtime: 'Python FastAPI 0.111', port: 8096, kongPath: '/api/v1/ai', target: 'Aurora pgvector', category: 'Intelligence & Gateway' },
  { name: 'priority-support-service', runtime: 'Java Spring Boot 3.3', port: 8097, kongPath: '/api/v1/support', target: 'Aurora PostgreSQL', category: 'Administration & Finance' },
  { name: 'apps-gateway-service', runtime: 'Node.js 20 LTS', port: 8098, kongPath: '/api/v1/portal', target: 'Redis Cluster', category: 'Intelligence & Gateway' },
];

export const KEYCLOAK_PORTAL_ROLES: KeycloakPortalRole[] = [
  {
    role: 'student',
    realmRoleName: 'student',
    displayName: 'Student Portal',
    personaTitle: 'School Learner & Parent Portal',
    authLevel: 'AAL1 / OTP',
    tokenLifetime: '30m',
    isolationScope: 'Single-School Isolated',
    description:
      'Restricted strictly to the student’s assigned school SIS profile, UPI fee receipts, LMS materials, timetables, library catalog, and EduBot enquiry assistant.',
    compositeRoles: ['student', 'default-roles-edunexus-erp'],
    sampleCapabilities: [
      'View profile & digital ID',
      'Pay fees via UPI & download receipts',
      'Submit assignments & browse LMS',
      'Browse library, timetable & raise support tickets',
    ],
  },
  {
    role: 'faculty',
    realmRoleName: 'faculty',
    displayName: 'Faculty & Teacher Portal',
    personaTitle: 'School Teacher & Exam Evaluator',
    authLevel: 'AAL2 / Biometric MFA',
    tokenLifetime: '30m+',
    isolationScope: 'Single-School Isolated',
    description:
      'School-isolated academic delivery, board exam evaluation, OBE rubrics, biometric attendance marking, timetables, and hostel/fleet coordination.',
    compositeRoles: ['faculty', 'default-roles-edunexus-erp'],
    sampleCapabilities: [
      'Grade OBE curriculum & post LMS content',
      'Mark biometric / period attendance',
      'Publish timetables & coordinate fleet/hostels',
      'Access Student Enquiry Bot & support desk',
    ],
  },
  {
    role: 'dean',
    realmRoleName: 'dean',
    displayName: 'Principal & Correspondent',
    personaTitle: 'School Executive Leadership',
    authLevel: 'AAL3 / FIDO2 Hardware Key',
    tokenLifetime: 'Session Governed',
    isolationScope: 'Single-School Isolated',
    description:
      'Composite executive persona overseeing the assigned school’s admissions CRM, merit lists, fees, board analytics, HR/payroll, circulars, and reports.',
    compositeRoles: ['dean', 'faculty', 'student', 'school-principal', 'default-roles-edunexus-erp'],
    sampleCapabilities: [
      'Campus Console & board exam analytics',
      'Admissions CRM, merit lists & fee governance',
      'Circulars, PTM, HR/fleet/hostels & library oversight',
      'Blocked from cross-school data & DevOps studio',
    ],
  },
  {
    role: 'admin',
    realmRoleName: 'admin',
    displayName: 'Platform DevOps (All Schools)',
    personaTitle: 'Global SRE & Multi-Tenant Administrator',
    authLevel: 'AAL3 / FIDO2 Hardware Key + Zero-Trust Bastion',
    tokenLifetime: 'Session Governed',
    isolationScope: 'Cross-School Global',
    description:
      'Full realm administration across tenant provisioning, Tenant Customization Studio (boards, wings, module toggles), EKS DevOps observability, and KEDA autoscaling.',
    compositeRoles: [
      'admin',
      'devops-super-admin',
      'realm-admin',
      'dean',
      'faculty',
      'student',
      'default-roles-edunexus-erp',
    ],
    sampleCapabilities: [
      'Cross-school tenant switching & silo provisioning',
      'EKS Cloud DevOps, Helm & OpenAPI Studio',
      'KEDA autoscaling & CI/CD pipeline controls',
      'Full Keycloak JWT claims & realm inspection',
    ],
  },
];

export const KEDA_SCALED_OBJECTS: KedaScaledObjectSpec[] = [
  {
    name: 'biometric-attendance-scaledobject',
    targetDeployment: 'biometric-attendance-service',
    kind: 'ScaledObject',
    minReplicas: 2,
    maxReplicas: 24,
    triggers: ['Kafka topic lag (biometric.attendance.punches)', 'Redis Streams pending entries', 'Cron (07:30–10:30 IST Mon–Sat)'],
  },
  {
    name: 'fee-billing-upi-scaledobject',
    targetDeployment: 'fee-billing-service',
    kind: 'ScaledObject',
    minReplicas: 3,
    maxReplicas: 20,
    triggers: ['Event-driven UPI payment webhook burst scaling'],
  },
  {
    name: 'ai-advisor-inference-scaledobject',
    targetDeployment: 'ai-advisor-agent',
    kind: 'ScaledObject',
    minReplicas: 2,
    maxReplicas: 16,
    triggers: ['AI advisory & RAG inference demand scaling'],
  },
  {
    name: 'parent-communication-scaledobject',
    targetDeployment: 'parent-communication-service',
    kind: 'ScaledObject',
    minReplicas: 2,
    maxReplicas: 18,
    triggers: ['Kafka notification fan-out & emergency broadcast scaling'],
  },
  {
    name: 'naac-ssr-dossier-batch-job',
    targetDeployment: 'reports-analytics-batch-worker',
    kind: 'ScaledJob',
    minReplicas: 0,
    maxReplicas: 10,
    triggers: ['Scale-to-zero batch job for accreditation dossier generation'],
  },
];

export const KAFKA_EVENT_TOPICS: KafkaEventTopicSpec[] = [
  { topic: 'edunexus.biometric.punches.v1', partitions: 8, replicationFactor: 3, domain: 'Biometric / RFID Attendance Ingestion' },
  { topic: 'edunexus.upi.fee.webhooks.v1', partitions: 6, replicationFactor: 3, domain: 'UPI Fee Payment Reconciliation' },
  { topic: 'edunexus.admissions.merit.events.v1', partitions: 4, replicationFactor: 3, domain: 'Admissions Merit & Allotment Events' },
  { topic: 'edunexus.transport.bus.gps.v1', partitions: 4, replicationFactor: 3, domain: 'Live Bus Fleet GPS Telematics' },
  { topic: 'edunexus.parent.alerts.whatsapp.v1', partitions: 6, replicationFactor: 3, domain: 'Parent WhatsApp / SMS Alert Dispatch' },
];

export const AI_CAPABILITIES: ProductAiFeature[] = [
  {
    title: 'DeanAI Strategic Copilot',
    category: 'Copilot & Chatbot',
    description:
      'Server-side Gemini-powered multi-turn executive advisor supporting selectable model tiers (Flash, Flash-Lite, Argon) for attendance risk analysis, Bloom’s taxonomy blueprints, fee defaulter drafts, and NAAC audit summaries.',
  },
  {
    title: 'EduBot 24×7 Student Enquiry & Admissions Desk',
    category: 'Copilot & Chatbot',
    description:
      'Bilingual admissions chatbot with embedded live application status tracker, counseling slot booking, cutoff/fee/hostel/placement guidance, and automated lead capture into Admission CRM.',
  },
  {
    title: 'Predictive AI Advisor (FastAPI + pgvector HNSW)',
    category: 'RAG & Analytics',
    description:
      'Cosine-similarity RAG engine indexing academic syllabi and policies in PostgreSQL pgvector (768-dim embeddings), plus early dropout warning and degree pathway recommendations.',
  },
  {
    title: 'AI Timetable & Substitution Optimizer',
    category: 'Academic Automation',
    description:
      'Constraint-based scheduling balancing classroom capacities, lab requirements, faculty credit hours, and absent-teacher substitution assignments.',
  },
  {
    title: 'Question Paper, Lesson Plan & Remark Generators',
    category: 'Academic Automation',
    description:
      'Generates syllabus-aligned worksheets, Bloom’s taxonomy quizzes, structured teacher lesson plans, and personalized report card remarks.',
  },
  {
    title: 'OCR Document Scanner & Bilingual Translator',
    category: 'Operations & Vision',
    description:
      'Extracts data from admission forms, birth certificates, and mark sheets; drafts circulars and translates English ↔ Tamil notices; supports natural language principal search.',
  },
];

export const ENTERPRISE_FINANCE_HIGHLIGHTS = [
  {
    title: 'Multi-Currency Consolidation',
    detail: 'FX conversion engine built into the executive financial cockpit supporting INR, USD, EUR, GBP, and SGD with time-horizon and scenario toggles (Base, Expansion, Conservative).',
  },
  {
    title: 'Double-Entry Accounting & Tally Sync',
    detail: 'Chart of Accounts, Cost Centers (Engineering, Cloud COGS, Sales, G&A), Payment/Receipt/Contra/Journal Vouchers, BRS, Trial Balance, P&L, Balance Sheet, and Tally Prime / Zoho Books export.',
  },
  {
    title: 'UPI Reconciliation & Statutory Payroll',
    detail: 'Automated fee reconciliation across Razorpay, PayU, Easebuzz, BillDesk, Paytm, BBPS & banks; monthly payroll covering EPF, ESI, TN Professional Tax, TDS, Form 16, and bank NEFT files.',
  },
];

export const MOBILE_APPS_SUITE: MobileRoleApp[] = [
  {
    name: 'Student App (Flutter · iOS & Android)',
    stack: 'Dart / Flutter · Offline SQLite Cache',
    capabilities: ['Daily timetable & digital library card', 'Live UPI fee payment & receipts', 'Attendance, assignments & e-books', 'Built-in AI Study Assistant'],
  },
  {
    name: 'Staff / Teacher App (Flutter · iOS & Android)',
    stack: 'Dart / Flutter · Biometric Auth',
    capabilities: ['Under-60s attendance sheet marking', 'Homework, marks & syllabus tracking', 'Personal timetable & leave requests', 'Salary slips & performance view'],
  },
  {
    name: 'Management App (Flutter · iOS & Android)',
    stack: 'Dart / Flutter · Executive Cockpit',
    capabilities: ['Institution-wide fee collections & arrears', 'Admissions conversion funnel summary', 'Staff headcount & payroll totals', 'Approvals & circulars oversight'],
  },
  {
    name: 'Specialized Campus Role Views',
    stack: 'PWA & Role-Scoped Views (MOD-34)',
    capabilities: ['Driver / Bus Attendant: RFID/QR boarding & SOS', 'Security Gate: Visitor OTP & gate pass scan', 'Hostel Warden: Night roll-call & outpass QR'],
  },
];

export const DEPLOYMENT_STRATEGIES = [
  {
    id: 'k8s',
    title: 'Direct Native Kubernetes (Kustomize)',
    command: 'kubectl apply -k deploy/k8s',
    description: 'Pure deterministic YAML manifests deploying namespaces, RBAC, ConfigMaps/Secrets, all 18 microservices, Ingress, and dedicated tenant silos without Helm or Argo CD.',
  },
  {
    id: 'helm',
    title: 'Master Umbrella Helm Chart',
    command: 'helm upgrade --install nexus-cloud-erp deploy/helm/nexus-cloud-erp',
    description: 'Single Helm 3 release with values overrides for shared multi-tenant pools or isolated dedicated university silos (values-tenant-dedicated-silo.yaml).',
  },
  {
    id: 'argocd',
    title: 'Declarative GitOps (Argo CD)',
    command: 'kubectl apply -f deploy/argocd/application-root.yaml -n argocd',
    description: 'App-of-Apps pattern syncing standalone microservice Helm charts and per-tenant pipelines with automated drift pruning and self-healing.',
  },
  {
    id: 'scripts',
    title: 'Automated Shell Orchestration',
    command: './deploy/scripts/deploy-all-services.sh production',
    description: 'Sequential deployment scripts with health checks for full-cluster rollouts or targeted single-service releases (deploy-single-service.sh).',
  },
];

export const SECURITY_AND_COMPLIANCE_ITEMS = [
  { label: 'Data Residency', detail: 'Primary & replica databases scoped to AWS Mumbai (ap-south-1) for Indian UGC/AICTE data sovereignty.' },
  { label: 'Encryption', detail: 'AES-256 encryption at rest across Aurora PostgreSQL, ElastiCache Redis & MSK Kafka; TLS 1.3 in transit.' },
  { label: 'Immutable Auditing', detail: 'WORM-compliant audit logging capturing fee receipts, grade edits, attendance punches, and admin changes.' },
  { label: 'Zero-Trust & Maker-Checker', detail: 'Keycloak RS256 OIDC JWT, Kong Gateway enforcement, IP restrictions, and dual-approval sensitive workflows.' },
  { label: 'DevSecOps Supply Chain', detail: 'Gitleaks secret scanning, Trivy container CVE scans, non-root UID 10001 images, and CycloneDX v1.5 SBOM.' },
  { label: 'Education Privacy & Norms', detail: 'DPDPA 2023 parental consent, masked Aadhaar storage, TN EMIS, UDISE+, APAAR ID, DigiLocker & RTE 25%.' },
];

export const CICD_PIPELINE_STAGES = [
  { step: '01', name: 'Lint & Static Typecheck', detail: 'TypeScript (tsc --noEmit) & Helm umbrella chart lint' },
  { step: '02', name: 'Unit, Integration & Contract Tests', detail: 'Microservice suites & OpenAPI 3.0.3 schema validation' },
  { step: '03', name: 'DevSecOps & Supply Chain', detail: 'Gitleaks secret scan, Trivy CVE scan & CycloneDX v1.5 SBOM' },
  { step: '04', name: 'Packaging & GitOps Rollout', detail: 'Docker build, Helm/Argo CD sync (Canary, Blue-Green, or Rolling)' },
];

export const TENANCY_COMPARISON = [
  {
    model: 'Shared Multi-Tenant Pool',
    isolation: 'PostgreSQL Schema-per-Tenant + Row-Level Security',
    gateway: 'Kong Gateway validates X-Tenant-ID header & per-tenant rate limits',
    compute: 'Shared EKS microservice pods for cost-efficient scaling across schools',
    bestFor: 'K-12 school groups, colleges, and rapidly onboarding campuses',
  },
  {
    model: 'Dedicated Tenant Silo',
    isolation: 'Dedicated namespace, compute pods & database-per-tenant',
    gateway: 'Isolated Ingress & Helm overrides (values-tenant-dedicated-silo.yaml)',
    compute: 'Physically isolated Kubernetes namespace via Argo CD or raw K8s manifest',
    bestFor: 'Large autonomous universities and sovereign institutional deployments',
  },
];

export const PRODUCT_SEARCH_ENTRIES: ProductSearchEntry[] = [
  {
    id: 'product-nexus-erp-overview',
    title: 'Nexus Cloud ERP (ramesh-edunexgen)',
    subtitle: '37-module cloud-native multi-tenant Education & Enterprise AI ERP platform',
    badge: 'Product · Flagship',
    targetTab: 'erp-modules',
    keywords: ['product', 'products', 'nexus', 'edunexus', 'edunexgen', 'ramesh-edunexgen', 'erp', 'school', 'education', 'platform', 'lms', 'sis', 'admissions', 'samacheer', 'cbse', 'icse'],
  },
  {
    id: 'product-india-compliance',
    title: 'TN EMIS, UDISE+, APAAR & RTE 25% Suite',
    subtitle: 'Board & government compliance modules (MOD-26, MOD-27) with DigiLocker & DPDPA 2023',
    badge: 'Product · Education ERP',
    targetTab: 'erp-modules',
    keywords: ['emis', 'udise', 'apaar', 'digilocker', 'rte', 'nep 2020', 'hpc', 'pocso', 'cbse', 'oasis', 'loc', 'dge', 'sslc', 'hsc', 'naac', 'nba', 'obe'],
  },
  {
    id: 'product-enterprise-ai',
    title: 'DeanAI Copilot, EduBot & Enterprise Finance',
    subtitle: 'Gemini API copilots, pgvector RAG, Flutter mobile apps, Tally sync & multi-currency consolidation',
    badge: 'Product · Finance & AI',
    targetTab: 'enterprise-ai',
    keywords: ['deanai', 'edubot', 'copilot', 'pgvector', 'rag', 'gemini', 'flutter', 'mobile', 'tally', 'payroll', 'epf', 'esi', 'tds', 'form 16', 'finance', 'accounting', 'multi-currency', 'ocr', 'chatbot'],
  },
  {
    id: 'product-keycloak-tenancy',
    title: 'Multi-Tenant Keycloak OIDC & RBAC',
    subtitle: 'RS256 JWT realm (edunexus-erp), 4 portal roles, 17 school roles & schema/silo isolation',
    badge: 'Product · Security',
    targetTab: 'security',
    keywords: ['keycloak', 'oidc', 'jwt', 'rs256', 'rbac', 'tenancy', 'multi-tenant', 'silo', 'dpdpa', 'worm', 'maker-checker', 'auth', 'sso', 'fido2'],
  },
  {
    id: 'product-devops-keda',
    title: 'EKS v1.30, KEDA Autoscaling & DevOps Stack',
    subtitle: '18 microservices, 15 stack layers, Kong 3.6, Kafka MSK, Argo CD, Prometheus, Grafana & OTel',
    badge: 'Product · SRE & Cloud',
    targetTab: 'devops',
    keywords: ['keda', 'eks', 'kubernetes', 'kong', 'kafka', 'argocd', 'helm', 'terraform', 'prometheus', 'grafana', 'opentelemetry', 'otel', 'trivy', 'gitleaks', 'sbom', 'ci/cd', 'cicd', 'microservices', 'devops', 'sre'],
  },
];
