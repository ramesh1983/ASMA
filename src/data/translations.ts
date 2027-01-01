export type LanguageCode = 'en' | 'hi' | 'kn' | 'ta' | 'te';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English' },
  { code: 'hi', shortLabel: 'हिं', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'kn', shortLabel: 'ಕ', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada' },
  { code: 'ta', shortLabel: 'த', nativeName: 'தமிழ்', englishName: 'Tamil' },
  { code: 'te', shortLabel: 'తె', nativeName: 'తెలుగు', englishName: 'Telugu' },
];

export interface TranslationDictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    products: string;
    technology: string;
    industries: string;
    contact: string;
    getConsultation: string;
  };
  products: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaDemo: string;
    ctaExplore: string;
  };
  hero: {
    tagline: string;
    partnerKicker: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    lightMode: string;
    darkMode: string;
    statUptime: string;
    statSecurity: string;
    statNoc: string;
  };
  about: {
    kicker: string;
    title: string;
    content: string;
    tabMission: string;
    tabVision: string;
    tabGovernance: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    governanceTitle: string;
    governanceText: string;
    focusTitle: string;
    focusText: string;
    futureTitle: string;
    futureText: string;
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    capabilitiesLabel: string;
    consultPrefix: string;
  };
  whyUs: {
    kicker: string;
    title: string;
    subtitle: string;
    statsLabels: [string, string, string, string];
  };
  technology: {
    kicker: string;
    title: string;
    subtitle: string;
    specKicker: string;
    discussPrefix: string;
  };
  industries: {
    kicker: string;
    title: string;
    subtitle: string;
    deliverablesLabel: string;
    impactLabel: string;
    exploreCaseStudies: string;
  };
  testimonials: {
    kicker: string;
    title: string;
    verifiedReview: string;
  };
  cta: {
    kicker: string;
    headline: string;
    subtitle: string;
    button: string;
    callPrefix: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitlePrefix: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    companyLabel: string;
    messageLabel: string;
    submitButton: string;
    directChannelsTitle: string;
    socialLabel: string;
    mapTitle: string;
    bookVisit: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    services: string;
    contactInfo: string;
    rights: string;
    scheduleConsultation: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      products: 'Products',
      technology: 'Technology',
      industries: 'Industries',
      contact: 'Contact',
      getConsultation: 'Get Consultation',
    },
    products: {
      kicker: 'Flagship Product · Cloud-Native Multi-Tenant ERP',
      title: 'Nexus Cloud ERP Platform',
      subtitle:
        'Built for schools, colleges, and enterprise trusts — combining 37 ERP modules, AI copilots, multi-tenant Keycloak OIDC auth, and AWS EKS + KEDA cloud operations.',
      ctaDemo: 'Request Product Demo',
      ctaExplore: 'Explore 37 Modules',
    },
    hero: {
      tagline: 'Intelligence That Drives Innovation',
      partnerKicker: 'ASMA Intelligent Systems · Enterprise Technology Partner',
      headlinePrefix: 'Transforming Businesses Through',
      headlineHighlight: 'Intelligent Technology',
      subheadline:
        'Empowering organizations with AI-driven solutions, secure digital infrastructure, cloud innovation, and world-class software engineering.',
      ctaPrimary: 'Get Consultation',
      ctaSecondary: 'Explore Services',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      statUptime: 'Cloud Uptime SLA',
      statSecurity: 'Zero-Trust Security',
      statNoc: 'Global NOC & SOC',
    },
    about: {
      kicker: '01 · Corporate Profile & Strategic Mandate',
      title: 'Who We Are',
      content:
        'ASMA Intelligent Systems is a technology-driven company delivering innovative digital solutions that help businesses accelerate growth, improve security, and embrace digital transformation. Our expertise spans artificial intelligence, cloud technologies, cybersecurity, infrastructure management, and enterprise software development.',
      tabMission: 'Company Mission',
      tabVision: 'Vision Statement',
      tabGovernance: 'Architecture Standards',
      missionTitle: 'Our Mission',
      missionText:
        'To architect resilient, intelligent digital systems that turn complex operational data into measurable competitive advantage, ironclad security, and sustained enterprise velocity.',
      visionTitle: 'Our Vision',
      visionText:
        'To be the trusted global engineering partner for organizations pioneering autonomous enterprise operations, zero-trust security postures, and cloud-native scalability.',
      governanceTitle: 'Enterprise Delivery Assurance',
      governanceText:
        'Every system engineered by ASMA undergoes automated security posture verification, multi-region failover testing, and executive SLA governance from day one.',
      focusTitle: 'Mission-Critical Focus',
      focusText:
        'Aligning neural AI automation, resilient cloud infrastructure, and proactive cyber defense with measurable business KPIs.',
      futureTitle: 'Future-Proof Engineering',
      futureText:
        'Modular, vendor-agnostic architectures designed to scale effortlessly across hybrid cloud and global enterprise footprints.',
    },
    services: {
      kicker: '02 · Core Engineering Practices',
      title: 'Comprehensive Enterprise Technology Solutions',
      subtitle:
        'Five specialized technology practices engineered to modernize legacy estates, automate complex workflows, and defend mission-critical infrastructure.',
      filterAll: 'All Services',
      capabilitiesLabel: 'Specialized Capabilities',
      consultPrefix: 'Consult on',
    },
    whyUs: {
      kicker: '03 · Proven Operational Excellence',
      title: 'Why Leading Organizations Choose ASMA Intelligent Systems',
      subtitle:
        'Measured by production uptime, security resilience, and long-term client partnerships across global enterprise deployments.',
      statsLabels: [
        'Successful Projects',
        'Client Satisfaction',
        'Technical Support',
        'Cutting-Edge Technologies',
      ],
    },
    technology: {
      kicker: '04 · Enterprise Technology Stack',
      title: 'Built on Modern, Cloud-Native & AI Foundations',
      subtitle:
        'Select any technology in our core stack to inspect how ASMA engineers deploy it across production workloads.',
      specKicker: 'Architecture Specification',
      discussPrefix: 'Discuss',
    },
    industries: {
      kicker: '05 · Sector-Specific Verticals',
      title: 'Industry Solutions Engineered for Compliance & Scale',
      subtitle:
        'Domain-tailored AI, cloud, and cybersecurity blueprints across eight vital economic sectors.',
      deliverablesLabel: 'Key Vertical Deliverables',
      impactLabel: 'Verified Sector Impact',
      exploreCaseStudies: 'Explore Case Studies',
    },
    testimonials: {
      kicker: '06 · Executive Endorsements',
      title: 'Client Testimonials & Verified Outcomes',
      verifiedReview: '5.0 / 5.0 Verified Executive Review',
    },
    cta: {
      kicker: 'ASMA Intelligent Systems · Enterprise Transformation Advisory',
      headline: 'Ready to Accelerate Your Digital Transformation?',
      subtitle:
        'Partner with our principal AI, Cloud, Cybersecurity, Infrastructure, and Software architects to design a resilient roadmap tailored to your organization.',
      button: 'Schedule a Free Consultation',
      callPrefix: 'Call',
    },
    contact: {
      kicker: '07 · Direct Enterprise Inquiry',
      title: 'Connect With Our Engineering Team',
      subtitlePrefix: 'Submit your project specifications or call our direct line at',
      nameLabel: 'Name *',
      emailLabel: 'Email *',
      phoneLabel: 'Phone Number *',
      companyLabel: 'Company',
      messageLabel: 'Message *',
      submitButton: 'Submit Enterprise Inquiry',
      directChannelsTitle: 'Direct Corporate Channels',
      socialLabel: 'Connect on Social Channels',
      mapTitle: 'Interactive Location Map',
      bookVisit: 'Book Visit',
    },
    footer: {
      description:
        'Delivering enterprise-grade Artificial Intelligence, Cloud & DevOps, Cybersecurity, IT Infrastructure Management, and Custom Software Engineering.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contactInfo: 'Contact Information',
      rights: '© 2026 ASMA Intelligent Systems. All Rights Reserved.',
      scheduleConsultation: 'Schedule Consultation',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएं',
      products: 'उत्पाद',
      technology: 'तकनीक',
      industries: 'उद्योग',
      contact: 'संपर्क करें',
      getConsultation: 'परामर्श लें',
    },
    products: {
      kicker: 'प्रमुख उत्पाद · क्लाउड-नेटिव मल्टी-टेनेंट ERP',
      title: 'Nexus Cloud ERP प्लेटफॉर्म',
      subtitle:
        'स्कूलों, कॉलेजों और एंटरप्राइज ट्रस्टों के लिए निर्मित — 37 ERP मॉड्यूल, AI कोपायलट, मल्टी-टेनेंट Keycloak OIDC प्रमाणीकरण और AWS EKS + KEDA क्लाउड ऑपरेशंस।',
      ctaDemo: 'उत्पाद डेमो बुक करें',
      ctaExplore: '37 मॉड्यूल देखें',
    },
    hero: {
      tagline: 'बुद्धिमत्ता जो नवाचार को गति देती है',
      partnerKicker: 'ASMA इंटेलिजेंट सिस्टम्स · एंटरप्राइज टेक्नोलॉजी पार्टनर',
      headlinePrefix: 'बुद्धिमान तकनीक के माध्यम से',
      headlineHighlight: 'व्यवसायों का डिजिटल रूपांतरण',
      subheadline:
        'एआई-आधारित समाधानों, सुरक्षित डिजिटल इंफ्रास्ट्रक्चर, क्लाउड नवाचार और विश्वस्तरीय सॉफ्टवेयर इंजीनियरिंग के साथ संगठनों को सशक्त बनाना।',
      ctaPrimary: 'परामर्श लें',
      ctaSecondary: 'सेवाएं देखें',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      statUptime: 'क्लाउड अपटाइम SLA',
      statSecurity: 'ज़ीरो-ट्रस्ट सुरक्षा',
      statNoc: '24/7 वैश्विक NOC व SOC',
    },
    about: {
      kicker: '01 · कॉर्पोरेट परिचय और रणनीतिक उद्देश्य',
      title: 'हम कौन हैं',
      content:
        'ASMA इंटेलिजेंट सिस्टम्स एक तकनीक-संचालित कंपनी है जो अभिनव डिजिटल समाधान प्रदान करती है, जिससे व्यवसायों को विकास तेज करने, सुरक्षा सुधारने और डिजिटल परिवर्तन अपनाने में मदद मिलती है। हमारी विशेषज्ञता आर्टिफिशियल इंटेलिजेंस, क्लाउड टेक्नोलॉजी, साइबर सुरक्षा, इंफ्रास्ट्रक्चर प्रबंधन और एंटरप्राइज सॉफ्टवेयर विकास में है।',
      tabMission: 'हमारा मिशन',
      tabVision: 'हमारा विज़न',
      tabGovernance: 'आर्किटेक्चर मानक',
      missionTitle: 'हमारा मिशन',
      missionText:
        'ऐसे लचीले और बुद्धिमान डिजिटल सिस्टम तैयार करना जो जटिल ऑपरेशनल डेटा को प्रतिस्पर्धी लाभ, मजबूत सुरक्षा और निरंतर व्यावसायिक गति में बदल सकें।',
      visionTitle: 'हमारा विज़न',
      visionText:
        'स्वायत्त एंटरप्राइज संचालन, ज़ीरो-ट्रस्ट सुरक्षा और क्लाउड-नेटिव स्केलेबिलिटी का नेतृत्व करने वाले संगठनों के लिए विश्वसनीय वैश्विक इंजीनियरिंग भागीदार बनना।',
      governanceTitle: 'एंटरप्राइज डिलीवरी आश्वासन',
      governanceText:
        'ASMA द्वारा निर्मित प्रत्येक प्रणाली पहले दिन से स्वचालित सुरक्षा सत्यापन, मल्टी-रीजन फेलओवर परीक्षण और उच्च-स्तरीय SLA गवर्नेंस से गुजरती है।',
      focusTitle: 'मिशन-क्रिटिकल फोकस',
      focusText:
        'न्यूरल एआई ऑटोमेशन, क्लाउड इंफ्रास्ट्रक्चर और सक्रिय साइबर सुरक्षा को व्यावसायिक लक्ष्यों के साथ जोड़ना।',
      futureTitle: 'भविष्य-तैयार इंजीनियरिंग',
      futureText:
        'मॉड्यूलर और वेंडर-अज्ञेय आर्किटेक्चर जो हाइब्रिड क्लाउड और वैश्विक उद्यमों में आसानी से विस्तार करते हैं।',
    },
    services: {
      kicker: '02 · मुख्य इंजीनियरिंग सेवाएं',
      title: 'समग्र एंटरप्राइज टेक्नोलॉजी समाधान',
      subtitle:
        'आधुनिक एआई, क्लाउड, साइबर सुरक्षा, इंफ्रास्ट्रक्चर और कस्टम सॉफ्टवेयर इंजीनियरिंग के पांच विशेष अभ्यास क्षेत्र।',
      filterAll: 'सभी सेवाएं',
      capabilitiesLabel: 'विशेष क्षमताएं',
      consultPrefix: 'परामर्श लें:',
    },
    whyUs: {
      kicker: '03 · प्रमाणित ऑपरेशनल उत्कृष्टता',
      title: 'प्रमुख संगठन ASMA इंटेलिजेंट सिस्टम्स को क्यों चुनते हैं',
      subtitle:
        'उत्पादन अपटाइम, साइबर सुरक्षा लचीलापन और दीर्घकालिक ग्राहक साझेदारी द्वारा प्रमाणित परिणाम।',
      statsLabels: [
        'सफल प्रोजेक्ट्स',
        'ग्राहक संतुष्टि',
        'तकनीकी सहायता',
        'अत्याधुनिक तकनीकें',
      ],
    },
    technology: {
      kicker: '04 · एंटरप्राइज टेक्नोलॉजी स्टैक',
      title: 'आधुनिक क्लाउड-नेटिव और एआई फाउंडेशन पर निर्मित',
      subtitle:
        'हमारे मुख्य स्टैक में किसी भी तकनीक का चयन करें और देखें कि ASMA इसे प्रोडक्शन में कैसे लागू करता है।',
      specKicker: 'आर्किटेक्चर विवरण',
      discussPrefix: 'चर्चा करें:',
    },
    industries: {
      kicker: '05 · उद्योग-विशिष्ट समाधान',
      title: 'अनुपालन और बड़े पैमाने के लिए निर्मित उद्योग समाधान',
      subtitle:
        'आठ प्रमुख आर्थिक क्षेत्रों के लिए विशेष एआई, क्लाउड और साइबर सुरक्षा ब्लूप्रिंट।',
      deliverablesLabel: 'प्रमुख उद्योग समाधान',
      impactLabel: 'प्रमाणित प्रभाव',
      exploreCaseStudies: 'केस स्टडी देखें',
    },
    testimonials: {
      kicker: '06 · ग्राहकों की राय',
      title: 'क्लाइंट प्रशंसापत्र और प्रमाणित परिणाम',
      verifiedReview: '5.0 / 5.0 सत्यापित कार्यकारी समीक्षा',
    },
    cta: {
      kicker: 'ASMA इंटेलिजेंट सिस्टम्स · डिजिटल ट्रांसफॉर्मेशन परामर्श',
      headline: 'क्या आप अपने डिजिटल परिवर्तन को गति देने के लिए तैयार हैं?',
      subtitle:
        'अपने संगठन के लिए सुरक्षित और आधुनिक रोडमैप तैयार करने हेतु हमारे मुख्य एआई, क्लाउड और साइबर सुरक्षा आर्किटेक्ट्स से जुड़ें।',
      button: 'निःशुल्क परामर्श बुक करें',
      callPrefix: 'कॉल करें',
    },
    contact: {
      kicker: '07 · सीधा एंटरप्राइज संपर्क',
      title: 'हमारी इंजीनियरिंग टीम से जुड़ें',
      subtitlePrefix: 'अपने प्रोजेक्ट का विवरण भेजें या हमारे सीधे नंबर पर कॉल करें:',
      nameLabel: 'नाम *',
      emailLabel: 'ईमेल *',
      phoneLabel: 'फ़ोन नंबर *',
      companyLabel: 'कंपनी / संगठन',
      messageLabel: 'संदेश *',
      submitButton: 'पूछताछ सबमिट करें',
      directChannelsTitle: 'सीधे कॉर्पोरेट संपर्क माध्यम',
      socialLabel: 'सोशल मीडिया पर जुड़ें',
      mapTitle: 'इंटरएक्टिव लोकेशन मैप',
      bookVisit: 'विज़िट बुक करें',
    },
    footer: {
      description:
        'एंटरप्राइज-ग्रेड आर्टिफिशियल इंटेलिजेंस, क्लाउड और DevOps, साइबर सुरक्षा, आईटी इंफ्रास्ट्रक्चर प्रबंधन और कस्टम सॉफ्टवेयर इंजीनियरिंग।',
      quickLinks: 'त्वरित लिंक',
      services: 'सेवाएं',
      contactInfo: 'संपर्क जानकारी',
      rights: '© 2026 ASMA Intelligent Systems. सर्वाधिकार सुरक्षित।',
      scheduleConsultation: 'परामर्श बुक करें',
    },
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      services: 'ಸೇವೆಗಳು',
      products: 'ಉತ್ಪನ್ನಗಳು',
      technology: 'ತಂತ್ರಜ್ಞಾನ',
      industries: 'ಉದ್ಯಮಗಳು',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      getConsultation: 'ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ',
    },
    products: {
      kicker: 'ಪ್ರಮುಖ ಉತ್ಪನ್ನ · ಕ್ಲೌಡ್-ನೇಟಿವ್ ಮಲ್ಟಿ-ಟೆನೆಂಟ್ ERP',
      title: 'Nexus Cloud ERP ಪ್ಲಾಟ್‌ಫಾರ್ಮ್',
      subtitle:
        'ಶಾಲೆಗಳು, ಕಾಲೇಜುಗಳು ಮತ್ತು ಎಂಟರ್‌ಪ್ರೈಸ್ ಟ್ರಸ್ಟ್‌ಗಳಿಗಾಗಿ 37 ERP ಮಾಡ್ಯೂಲ್‌ಗಳು, AI ಕೋಪೈಲಟ್, Keycloak OIDC ಮತ್ತು AWS EKS + KEDA ಕ್ಲೌಡ್ ಆಪರೇಷನ್ಸ್.',
      ctaDemo: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
      ctaExplore: '37 ಮಾಡ್ಯೂಲ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    },
    hero: {
      tagline: 'ನಾವೀನ್ಯತೆಯನ್ನು ಮುನ್ನಡೆಸುವ ಬುದ್ಧিমತ್ತೆ',
      partnerKicker: 'ASMA ಇಂಟೆಲಿಜೆಂಟ್ ಸಿಸ್ಟಮ್ಸ್ · ಎಂಟರ್‌ಪ್ರೈಸ್ ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ',
      headlinePrefix: 'ಬುದ್ಧಿವಂತ ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ',
      headlineHighlight: 'ಉದ್ಯಮಗಳ ಡಿಜಿಟಲ್ ರೂಪಾಂತರ',
      subheadline:
        'AI ಆಧಾರಿತ ಪರಿಹಾರಗಳು, ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಮೂಲಸೌಕರ್ಯ, ಕ್ಲೌಡ್ ನಾವೀನ್ಯತೆ ಮತ್ತು ವಿಶ್ವದರ್ಜೆಯ ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್ ಮೂಲಕ ಸಂಸ್ಥೆಗಳನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು.',
      ctaPrimary: 'ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ',
      ctaSecondary: 'ಸೇವೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
      lightMode: 'ಲೈಟ್ ಮೋಡ್',
      darkMode: 'ಡಾರ್ಕ್ ಮೋಡ್',
      statUptime: 'ಕ್ಲೌಡ್ ಅಪ್‌ಟೈಮ್ SLA',
      statSecurity: 'ಝೀರೋ-ಟ್ರಸ್ಟ್ ಭದ್ರತೆ',
      statNoc: '24/7 ಜಾಗತಿಕ NOC ಮತ್ತು SOC',
    },
    about: {
      kicker: '01 · ಕಂಪನಿಯ ಪರಿಚಯ ಮತ್ತು ಕಾರ್ಯತಂತ್ರ',
      title: 'ನಾವು ಯಾರು',
      content:
        'ASMA ಇಂಟೆಲಿಜೆಂಟ್ ಸಿಸ್ಟಮ್ಸ್ ತಂತ್ರಜ್ಞಾನ ಆಧಾರಿತ ಕಂಪನಿಯಾಗಿದ್ದು, ಉದ್ಯಮಗಳ ಬೆಳವಣಿಗೆಯನ್ನು ವೇಗಗೊಳಿಸಲು, ಭದ್ರತೆಯನ್ನು ಹೆಚ್ಚಿಸಲು ಮತ್ತು ಡಿಜಿಟಲ್ ರೂಪಾಂತರವನ್ನು ಅಳವಡಿಸಿಕೊಳ್ಳಲು ನವೀನ ಪರಿಹಾರಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (AI), ಕ್ಲೌಡ್ ತಂತ್ರಜ್ಞಾನ, ಸೈಬರ್ ಭದ್ರತೆ, ಮೂಲಸೌಕರ್ಯ ನಿರ್ವಹಣೆ ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್ ಅಭಿವೃದ್ಧಿಯಲ್ಲಿ ನಾವು ಪರಿಣತಿ ಹೊಂದಿದ್ದೇವೆ.',
      tabMission: 'ನಮ್ಮ ಧ್ಯೇಯ',
      tabVision: 'ನಮ್ಮ ದೃಷ್ಟಿಕೋನ',
      tabGovernance: 'ಆರ್ಕಿಟೆಕ್ಚರ್ ಮಾನದಂಡಗಳು',
      missionTitle: 'ನಮ್ಮ ಧ್ಯೇಯ (Mission)',
      missionText:
        'ಸಂಕೀರ್ಣ ಕಾರ್ಯಾಚರಣೆಯ ಡೇಟಾವನ್ನು ಸ್ಪರ್ಧಾತ್ಮಕ ಮುನ್ನಡೆ, ಬಲಿಷ್ಠ ಭದ್ರತೆ ಮತ್ತು ನಿರಂತರ ಉದ್ಯಮ ವೇಗವಾಗಿ ಪರಿವರ್ತಿಸುವ ಬುದ್ಧಿವಂತ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಿರ್ಮಿಸುವುದು.',
      visionTitle: 'ನಮ್ಮ ದೃಷ್ಟಿಕೋನ (Vision)',
      visionText:
        'ಸ್ವಾಯತ್ತ ಎಂಟರ್‌ಪ್ರೈಸ್ ಕಾರ್ಯಾಚರಣೆಗಳು, ಝೀರೋ-ಟ್ರಸ್ಟ್ ಭದ್ರತೆ ಮತ್ತು ಕ್ಲೌಡ್-ನೇಟಿವ್ ಸ್ಕೇಲೆಬಿಲಿಟಿಯನ್ನು ಮುನ್ನಡೆಸುವ ಸಂಸ್ಥೆಗಳಿಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಜಾಗತಿಕ ಎಂಜಿನಿಯರಿಂಗ್ ಪಾಲುದಾರರಾಗುವುದು.',
      governanceTitle: 'ಎಂಟರ್‌ಪ್ರೈಸ್ ವಿತರಣಾ ಭರವಸೆ',
      governanceText:
        'ASMA ನಿರ್ಮಿಸುವ ಪ್ರತಿಯೊಂದು ವ್ಯವಸ್ಥೆಯು ಸ್ವಯಂಚಾಲಿತ ಭದ್ರತಾ ಪರಿಶೀಲನೆ ಮತ್ತು ಬಹು-ವಲಯ ಫೇಲ್‌ಓವರ್ ಪರೀಕ್ಷೆಗೆ ಒಳಪಡುತ್ತದೆ.',
      focusTitle: 'ಮಿಷನ್-ಕ್ರಿಟಿಕಲ್ ಗಮನ',
      focusText:
        'ನ್ಯೂರಲ್ AI ಆಟೋಮೇಷನ್, ಕ್ಲೌಡ್ ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆಯನ್ನು ಉದ್ಯಮದ ಗುರಿಗಳೊಂದಿಗೆ ಜೋಡಿಸುವುದು.',
      futureTitle: 'ಭವಿಷ್ಯ-ಸಿದ್ಧ ಎಂಜಿನಿಯರಿಂಗ್',
      futureText:
        'ಹೈಬ್ರಿಡ್ ಕ್ಲೌಡ್ ಮತ್ತು ಜಾಗತಿಕ ಉದ್ಯಮಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ವಿಸ್ತರಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಮಾಡ್ಯುಲರ್ ಆರ್ಕಿಟೆಕ್ಚರ್‌ಗಳು.',
    },
    services: {
      kicker: '02 · ಪ್ರಮುಖ ಎಂಜಿನಿಯರಿಂಗ್ ಸೇವೆಗಳು',
      title: 'ಸಮಗ್ರ ಎಂಟರ್‌ಪ್ರೈಸ್ ತಂತ್ರಜ್ಞಾನ ಪರಿಹಾರಗಳು',
      subtitle:
        'ಆಧುನಿಕ AI, ಕ್ಲೌಡ್, ಸೈಬರ್ ಭದ್ರತೆ, ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್‌ನ ಐದು ವಿಶೇಷ ವಿಭಾಗಗಳು.',
      filterAll: 'ಎಲ್ಲಾ ಸೇವೆಗಳು',
      capabilitiesLabel: 'ವಿಶೇಷ ಸಾಮರ್ಥ್ಯಗಳು',
      consultPrefix: 'ಸಮಾಲೋಚಿಸಿ:',
    },
    whyUs: {
      kicker: '03 · ಸಾಬೀತಾದ ಕಾರ್ಯಾಚರಣೆಯ ಶ್ರೇಷ್ಠತೆ',
      title: 'ಪ್ರಮುಖ ಸಂಸ್ಥೆಗಳು ASMA ಇಂಟೆಲಿಜೆಂಟ್ ಸಿಸ್ಟಮ್ಸ್ ಅನ್ನು ಏಕೆ ಆರಿಸುತ್ತವೆ',
      subtitle:
        'ಉತ್ಪಾದನಾ ಅಪ್‌ಟೈಮ್, ಸೈಬರ್ ಭದ್ರತೆ ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಗ್ರಾಹಕ ಪಾಲುದಾರಿಕೆಯಿಂದ ಸಾಬೀತಾದ ಫಲಿತಾಂಶಗಳು.',
      statsLabels: [
        'ಯಶಸ್ವಿ ಯೋಜನೆಗಳು',
        'ಗ್ರಾಹಕರ ತೃಪ್ತಿ',
        'ತಾಂತ್ರಿಕ ಬೆಂಬಲ',
        'ಅತ್ಯಾಧುನಿಕ ತಂತ್ರಜ್ಞಾನಗಳು',
      ],
    },
    technology: {
      kicker: '04 · ಎಂಟರ್‌ಪ್ರೈಸ್ ಟೆಕ್ನಾಲಜಿ ಸ್ಟ್ಯಾಕ್',
      title: 'ಆಧುನಿಕ ಕ್ಲೌಡ್-ನೇಟಿವ್ ಮತ್ತು AI ಅಡಿಪಾಯದಲ್ಲಿ ನಿರ್ಮಿಸಲಾಗಿದೆ',
      subtitle:
        'ನಮ್ಮ ಪ್ರಮುಖ ತಂತ್ರಜ್ಞಾನಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ASMA ಅವುಗಳನ್ನು ಹೇಗೆ ನಿಯೋಜಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ವೀಕ್ಷಿಸಿ.',
      specKicker: 'ಆರ್ಕಿಟೆಕ್ಚರ್ ವಿವರಣೆ',
      discussPrefix: 'ಚರ್ಚಿಸಿ:',
    },
    industries: {
      kicker: '05 · ವಲಯ-ನಿರ್ದಿಷ್ಟ ಪರಿಹಾರಗಳು',
      title: 'ವಿವಿಧ ಉದ್ಯಮಗಳಿಗೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ತಂತ್ರಜ್ಞಾನ ಪರಿಹಾರಗಳು',
      subtitle:
        'ಎಂಟು ಪ್ರಮುಖ ಆರ್ಥಿಕ ವಲಯಗಳಿಗೆ ವಿಶೇಷವಾದ AI, ಕ್ಲೌಡ್ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತಾ ಬ್ಲೂಪ್ರಿಂಟ್‌ಗಳು.',
      deliverablesLabel: 'ಪ್ರಮುಖ ವಲಯ ಪರಿಹಾರಗಳು',
      impactLabel: 'ದೃಢೀಕೃತ ಫಲಿತಾಂಶ',
      exploreCaseStudies: 'ಕೇಸ್ ಸ್ಟಡೀಸ್ ವೀಕ್ಷಿಸಿ',
    },
    testimonials: {
      kicker: '06 · ಗ್ರಾಹಕರ ಪ್ರಶಂಸೆಗಳು',
      title: 'ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು ಮತ್ತು ದೃಢೀಕೃತ ಫಲಿತಾಂಶಗಳು',
      verifiedReview: '5.0 / 5.0 ದೃಢೀಕೃತ ವಿಮರ್ಶೆ',
    },
    cta: {
      kicker: 'ASMA ಇಂಟೆಲಿಜೆಂಟ್ ಸಿಸ್ಟಮ್ಸ್ · ಡಿಜಿಟಲ್ ರೂಪಾಂತರ ಸಲಹೆ',
      headline: 'ನಿಮ್ಮ ಡಿಜಿಟಲ್ ರೂಪಾಂತರವನ್ನು ವೇಗಗೊಳಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      subtitle:
        'ನಿಮ್ಮ ಸಂಸ್ಥೆಗೆ ಸೂಕ್ತವಾದ ತಂತ್ರಜ್ಞಾನ ಮಾರ್ಗಸೂಚಿಯನ್ನು ರೂಪಿಸಲು ನಮ್ಮ ಪ್ರಮುಖ AI, ಕ್ಲೌಡ್ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತಾ ತಜ್ಞರೊಂದಿಗೆ ಕೈಜೋಡಿಸಿ.',
      button: 'ಉಚಿತ ಸಮಾಲೋಚನೆಯನ್ನು ನಿಗದಿಪಡಿಸಿ',
      callPrefix: 'ಕರೆ ಮಾಡಿ',
    },
    contact: {
      kicker: '07 · ನೇರ ಎಂಟರ್‌ಪ್ರೈಸ್ ಸಂಪರ್ಕ',
      title: 'ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡದೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ',
      subtitlePrefix: 'ನಿಮ್ಮ ಯೋಜನೆಯ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ ಅಥವಾ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ:',
      nameLabel: 'ಹೆಸರು *',
      emailLabel: 'ಇಮೇಲ್ *',
      phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ *',
      companyLabel: 'ಕಂಪನಿ / ಸಂಸ್ಥೆ',
      messageLabel: 'ಸಂದೇಶ *',
      submitButton: 'ವಿಚಾರಣೆಯನ್ನು ಸಲ್ಲಿಸಿ',
      directChannelsTitle: 'ನೇರ ಕಾರ್ಪೊರೇಟ್ ಸಂಪರ್ಕ',
      socialLabel: 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ',
      mapTitle: 'ಇಂಟರಾಕ್ಟಿವ್ ಸ್ಥಳ ನಕ್ಷೆ',
      bookVisit: 'ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ',
    },
    footer: {
      description:
        'ಎಂಟರ್‌ಪ್ರೈಸ್ ದರ್ಜೆಯ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (AI), ಕ್ಲೌಡ್ ಮತ್ತು DevOps, ಸೈಬರ್ ಭದ್ರತೆ, ಐಟಿ ಮೂಲಸೌಕರ್ಯ ನಿರ್ವಹಣೆ ಮತ್ತು ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್.',
      quickLinks: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
      services: 'ಸೇವೆಗಳು',
      contactInfo: 'ಸಂಪರ್ಕ ಮಾಹಿತಿ',
      rights: '© 2026 ASMA Intelligent Systems. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      scheduleConsultation: 'ಸಮಾಲೋಚನೆ ನಿಗದಿಪಡಿಸಿ',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      products: 'தயாரிப்புகள்',
      technology: 'தொழில்நுட்பம்',
      industries: 'துறைகள்',
      contact: 'தொடர்பு',
      getConsultation: 'ஆலோசனை பெறுக',
    },
    products: {
      kicker: 'முதன்மை தயாரிப்பு · கிளவுட்-நேட்டிவ் மல்டி-டெனன்ட் ERP',
      title: 'Nexus Cloud ERP தளம்',
      subtitle:
        'பள்ளிகள் மற்றும் கல்லூரிகளுக்கான 37 ERP தொகுதிகள், AI கோபைலட், Keycloak OIDC பாதுகாப்பு மற்றும் AWS EKS + KEDA கிளவுட் செயல்பாடுகள்.',
      ctaDemo: 'டெமோ கோரவும்',
      ctaExplore: '37 தொகுதிகளை ஆராய்க',
    },
    hero: {
      tagline: 'புதுமையை இயக்கும் நுண்ணறிவு',
      partnerKicker: 'ASMA இன்டெலிஜென்ட் சிஸ்டம்ஸ் · நிறுவன தொழில்நுட்ப கூட்டாளர்',
      headlinePrefix: 'நுண்ணறிவு தொழில்நுட்பம் மூலம்',
      headlineHighlight: 'வணிகங்களை மாற்றியமைத்தல்',
      subheadline:
        'AI தீர்வுகள், பாதுகாப்பான டிஜிட்டல் உள்கட்டமைப்பு, கிளவுட் புதுமை மற்றும் உலகத்தரம் வாய்ந்த மென்பொருள் பொறியியல் மூலம் நிறுவனங்களை வலுப்படுத்துகிறோம்.',
      ctaPrimary: 'ஆலோசனை பெறுக',
      ctaSecondary: 'சேவைகளை ஆராய்க',
      lightMode: 'லைட் மோட்',
      darkMode: 'டார்க் மோட்',
      statUptime: 'கிளவுட் இயக்க நேரம் SLA',
      statSecurity: 'ஜீரோ-டிரஸ்ட் பாதுகாப்பு',
      statNoc: '24/7 உலகளாவிய NOC & SOC',
    },
    about: {
      kicker: '01 · நிறுவன அறிமுகம் மற்றும் நோக்கம்',
      title: 'நாங்கள் யார்',
      content:
        'ASMA இன்டெலிஜென்ட் சிஸ்டம்ஸ் என்பது வணிகங்களின் வளர்ச்சியை விரைவுபடுத்தவும், பாதுகாப்பை மேம்படுத்தவும், டிஜிட்டல் மாற்றத்தை ஏற்றுக்கொள்ளவும் உதவும் புதுமையான டிஜிட்டல் தீர்வுகளை வழங்கும் தொழில்நுட்ப நிறுவனமாகும். செயற்கை நுண்ணறிவு, கிளவுட், சைபர் பாதுகாப்பு, உள்கட்டமைப்பு மேலாண்மை மற்றும் மென்பொருள் உருவாக்கத்தில் நாங்கள் நிபுணத்துவம் பெற்றுள்ளோம்.',
      tabMission: 'எங்கள் நோக்கம்',
      tabVision: 'எங்கள் பார்வை',
      tabGovernance: 'கட்டமைப்பு தரநிலைகள்',
      missionTitle: 'எங்கள் நோக்கம் (Mission)',
      missionText:
        'சிக்கலான தரவுகளை அளவிடக்கூடிய வணிக வெற்றியாகவும் உறுதியான பாதுகாப்பாகவும் மாற்றும் நுண்ணறிவு டிஜிட்டல் அமைப்புகளை உருவாக்குதல்.',
      visionTitle: 'எங்கள் பார்வை (Vision)',
      visionText:
        'தன்னாட்சி நிறுவன செயல்பாடுகள், ஜீரோ-டிரஸ்ட் பாதுகாப்பு மற்றும் கிளவுட்-நேட்டிவ் வளர்ச்சியை முன்னெடுக்கும் நிறுவனங்களுக்கு நம்பகமான உலகளாவிய பொறியியல் கூட்டாளராக திகழ்தல்.',
      governanceTitle: 'நிறுவன சேவை உறுதிப்பாடு',
      governanceText:
        'ASMA உருவாக்கும் ஒவ்வொரு அமைப்பும் தானியங்கி பாதுகாப்பு சரிபார்ப்பு மற்றும் மல்டி-ரீஜியன் சோதனைகளுக்கு உட்படுத்தப்படுகிறது.',
      focusTitle: 'முக்கிய வணிக கவனம்',
      focusText:
        'AI தன்னியக்கம், கிளவுட் உள்கட்டமைப்பு மற்றும் சைபர் பாதுகாப்பை வணிக இலக்குகளுடன் இணைத்தல்.',
      futureTitle: 'எதிர்காலத்திற்கான பொறியியல்',
      futureText:
        'ஹைப்ரிட் கிளவுட் மற்றும் உலகளாவிய நிறுவனங்களில் எளிதாக விரிவாக்கக்கூடிய கட்டமைப்புகள்.',
    },
    services: {
      kicker: '02 · முக்கிய பொறியியல் சேவைகள்',
      title: 'விரிவான நிறுவன தொழில்நுட்ப தீர்வுகள்',
      subtitle:
        'நவீன AI, கிளவுட், சைபர் பாதுகாப்பு, உள்கட்டமைப்பு மற்றும் மென்பொருள் பொறியியலின் ஐந்து சிறப்புப் பிரிவுகள்.',
      filterAll: 'அனைத்து சேவைகள்',
      capabilitiesLabel: 'சிறப்புத் திறன்கள்',
      consultPrefix: 'ஆலோசனை:',
    },
    whyUs: {
      kicker: '03 · நிரூபிக்கப்பட்ட செயல்பாட்டுச் சிறப்பு',
      title: 'முன்னணி நிறுவனங்கள் ஏன் ASMA-வைத் தேர்ந்தெடுக்கின்றன',
      subtitle:
        'இயக்க நேரம், பாதுகாப்பு உறுதி மற்றும் நீண்டகால வாடிக்கையாளர் கூட்டாண்மையால் அளவிடப்படும் சிறப்பு.',
      statsLabels: [
        'வெற்றிகரமான திட்டங்கள்',
        'வாடிக்கையாளர் திருப்தி',
        'தொழில்நுட்ப ஆதரவு',
        'அதிநவீன தொழில்நுட்பங்கள்',
      ],
    },
    technology: {
      kicker: '04 · தொழில்நுட்ப கட்டமைப்பு',
      title: 'நவீன கிளவுட்-நேட்டிவ் மற்றும் AI அடித்தளத்தில் உருவாக்கப்பட்டது',
      subtitle:
        'எங்கள் தொழில்நுட்பங்களைத் தேர்ந்தெடுத்து ASMA அவற்றை எவ்வாறு செயல்படுத்துகிறது என்பதைப் பாருங்கள்.',
      specKicker: 'கட்டமைப்பு விவரக்குறிப்பு',
      discussPrefix: 'விவாதிக்க:',
    },
    industries: {
      kicker: '05 · துறை சார்ந்த தீர்வுகள்',
      title: 'பாதுகாப்பு மற்றும் வளர்ச்சிக்காக வடிவமைக்கப்பட்ட துறை தீர்வுகள்',
      subtitle:
        'எட்டு முக்கிய பொருளாதாரத் துறைகளுக்கான பிரத்யேக AI, கிளவுட் மற்றும் சைபர் பாதுகாப்பு தீர்வுகள்.',
      deliverablesLabel: 'முக்கிய துறை தீர்வுகள்',
      impactLabel: 'உறுதிப்படுத்தப்பட்ட தாக்கம்',
      exploreCaseStudies: 'கேஸ் ஸ்டடீஸ் பார்க்க',
    },
    testimonials: {
      kicker: '06 · வாடிக்கையாளர் கருத்துக்கள்',
      title: 'வாடிக்கையாளர் சான்றுகள் மற்றும் முடிவுகள்',
      verifiedReview: '5.0 / 5.0 சரிபார்க்கப்பட்ட மதிப்பாய்வு',
    },
    cta: {
      kicker: 'ASMA இன்டெலிஜென்ட் சிஸ்டம்ஸ் · டிஜிட்டல் மாற்ற ஆலோசனை',
      headline: 'உங்கள் டிஜிட்டல் மாற்றத்தை விரைவுபடுத்தத் தயாரா?',
      subtitle:
        'உங்கள் நிறுவனத்திற்கான பாதுகாப்பான தொழில்நுட்ப திட்டத்தை வடிவமைக்க எங்கள் முதன்மை பொறியாளர்களுடன் இணையுங்கள்.',
      button: 'இலவச ஆலோசனையை திட்டமிடுங்கள்',
      callPrefix: 'அழைக்க',
    },
    contact: {
      kicker: '07 · நேரடி நிறுவனத் தொடர்பு',
      title: 'எங்கள் பொறியியல் குழுவுடன் இணையுங்கள்',
      subtitlePrefix: 'உங்கள் திட்ட விவரங்களை அனுப்பவும் அல்லது நேரடியாக அழைக்கவும்:',
      nameLabel: 'பெயர் *',
      emailLabel: 'மின்னஞ்சல் *',
      phoneLabel: 'தொலைபேசி எண் *',
      companyLabel: 'நிறுவனம்',
      messageLabel: 'செய்தி *',
      submitButton: 'விண்ணப்பத்தை சமர்ப்பிக்கவும்',
      directChannelsTitle: 'நேரடி நிறுவன தொடர்பு வழிகள்',
      socialLabel: 'சமூக ஊடகங்களில் இணையுங்கள்',
      mapTitle: 'இட வரைபடம்',
      bookVisit: 'வருகை பதிவு',
    },
    footer: {
      description:
        'நிறுவனத் தர செயற்கை நுண்ணறிவு (AI), கிளவுட் & DevOps, சைபர் பாதுகாப்பு, தகவல் தொழில்நுட்ப உள்கட்டமைப்பு மற்றும் மென்பொருள் பொறியியல்.',
      quickLinks: 'விரைவு இணைப்புகள்',
      services: 'சேவைகள்',
      contactInfo: 'தொடர்பு விவரங்கள்',
      rights: '© 2026 ASMA Intelligent Systems. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      scheduleConsultation: 'ஆலோசனை முன்பதிவு',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      services: 'సేవలు',
      products: 'ఉత్పత్తులు',
      technology: 'టెక్నాలజీ',
      industries: 'రంగాలు',
      contact: 'సంప్రదించండి',
      getConsultation: 'సంప్రదింపు పొందండి',
    },
    products: {
      kicker: 'ప్రధాన ఉత్పత్తి · క్లౌడ్-నేటివ్ మల్టీ-టెనెంట్ ERP',
      title: 'Nexus Cloud ERP ప్లాట్‌ఫారమ్',
      subtitle:
        'పాఠశాలలు మరియు కళాశాలల కోసం 37 ERP మాడ్యూల్స్, AI కోపైలట్, Keycloak OIDC భద్రత మరియు AWS EKS + KEDA క్లౌడ్ ఆపరేషన్స్.',
      ctaDemo: 'డెమో అభ్యర్థించండి',
      ctaExplore: '37 మాడ్యూల్స్ చూడండి',
    },
    hero: {
      tagline: 'ఆవిష్కరణను నడిపించే మేధస్సు',
      partnerKicker: 'ASMA ఇంటెలిజెంట్ సిస్టమ్స్ · ఎంటర్‌ప్రైజ్ టెక్నాలజీ భాగస్వామి',
      headlinePrefix: 'మేధో సాంకేతికత ద్వారా',
      headlineHighlight: 'వ్యాపారాల డిజిటల్ పరివర్తన',
      subheadline:
        'AI ఆధారిత పరిష్కారాలు, సురక్షిత డిజిటల్ ఇన్‌ఫ్రాస్ట్రక్చర్, క్లౌడ్ ఆవిష్కరణలు మరియు ప్రపంచ స్థాయి సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంస్థలను బలోపేతం చేయడం.',
      ctaPrimary: 'సంప్రదింపు పొందండి',
      ctaSecondary: 'సేవలను చూడండి',
      lightMode: 'లైట్ మోడ్',
      darkMode: 'డార్క్ మోడ్',
      statUptime: 'క్లౌడ్ అప్‌టైమ్ SLA',
      statSecurity: 'జీరో-ట్రస్ట్ భద్రత',
      statNoc: '24/7 గ్లోబల్ NOC & SOC',
    },
    about: {
      kicker: '01 · కార్పొరేట్ పరిచయం & వ్యూహాత్మక లక్ష్యం',
      title: 'మేము ఎవరు',
      content:
        'ASMA ఇంటెలిజెంట్ సిస్టమ్స్ అనేది వ్యాపారాల వృద్ధిని వేగవంతం చేయడానికి, భద్రతను మెరుగుపరచడానికి మరియు డిజిటల్ మార్పును స్వీకరించడానికి వినూత్న డిజిటల్ పరిష్కారాలను అందించే టెక్నాలజీ సంస్థ. ఆర్టిఫిషియల్ ఇంటెలిజెన్స్, క్లౌడ్ టెక్నాలజీస్, సైబర్ సెక్యూరిటీ, ఇన్‌ఫ్రాస్ట్రక్చర్ మేనేజ్‌మెంట్ మరియు ఎంటర్‌ప్రైజ్ సాఫ్ట్‌వేర్ డెవలప్‌మెంట్‌లో మాకు ప్రత్యేక నైపుణ్యం ఉంది.',
      tabMission: 'మా లక్ష్యం',
      tabVision: 'మా దార్శనికత',
      tabGovernance: 'ఆర్కిటెక్చర్ ప్రమాణాలు',
      missionTitle: 'మా లక్ష్యం (Mission)',
      missionText:
        'సంక్లిష్టమైన డేటాను వ్యాపార ఆధిక్యతగా, పటిష్టమైన భద్రతగా మరియు నిరంతర వృద్ధిగా మార్చే తెలివైన డిజిటల్ వ్యవస్థలను నిర్మించడం.',
      visionTitle: 'మా దార్శనికత (Vision)',
      visionText:
        'స్వయంప్రతిపత్త ఎంటర్‌ప్రైజ్ కార్యకలాపాలు, జీరో-ట్రస్ట్ భద్రత మరియు క్లౌడ్-నేటివ్ స్కేలబిలిటీలో ముందుండే సంస్థలకు విశ్వసనీయ గ్లోబల్ ఇంజనీరింగ్ భాగస్వామిగా నిలవడం.',
      governanceTitle: 'ఎంటర్‌ప్రైజ్ డెలివరీ భరోసా',
      governanceText:
        'ASMA రూపొందించే ప్రతి వ్యవస్థ మొదటి రోజు నుండే ఆటోమేటెడ్ భద్రతా తనిఖీలు మరియు మల్టీ-రీజియన్ ఫెయిల్‌ఓవర్ పరీక్షలకు లోబడి ఉంటుంది.',
      focusTitle: 'మిషన్-క్రిటికల్ ఫోకస్',
      focusText:
        'న్యూరల్ AI ఆటోమేషన్, క్లౌడ్ ఇన్‌ఫ్రాస్ట్రక్చర్ మరియు సైబర్ రక్షణను వ్యాపార లక్ష్యాలతో అనుసంధానించడం.',
      futureTitle: 'భవిష్యత్ ఇంజనీరింగ్',
      futureText:
        'హైబ్రిడ్ క్లౌడ్ మరియు గ్లోబల్ సంస్థలలో సులభంగా విస్తరించగల మాడ్యులర్ ఆర్కిటెక్చర్‌లు.',
    },
    services: {
      kicker: '02 · ప్రధాన ఇంజనీరింగ్ సేవలు',
      title: 'సమగ్ర ఎంటర్‌ప్రైజ్ టెక్నాలజీ పరిష్కారాలు',
      subtitle:
        'ఆధునిక AI, క్లౌడ్, సైబర్ సెక్యూరిటీ, ఇన్‌ఫ్రాస్ట్రక్చర్ మరియు కస్టమ్ సాఫ్ట్‌వేర్ ఇంజనీరింగ్ యొక్క ఐదు ప్రత్యేక విభాగాలు.',
      filterAll: 'అన్ని సేవలు',
      capabilitiesLabel: 'ప్రత్యేక సామర్థ్యాలు',
      consultPrefix: 'సంప్రదించండి:',
    },
    whyUs: {
      kicker: '03 · నిరూపితమైన కార్యాచరణ నైపుణ్యం',
      title: 'ప్రముఖ సంస్థలు ASMA ఇంటెలిజెంట్ సిస్టమ్స్‌ను ఎందుకు ఎంచుకుంటాయి',
      subtitle:
        'ప్రొడక్షన్ అప్‌టైమ్, సైబర్ భద్రత మరియు దీర్ఘకాలిక క్లయింట్ భాగస్వామ్యాలతో నిరూపించబడిన ఫలితాలు.',
      statsLabels: [
        'విజయవంతమైన ప్రాజెక్టులు',
        'క్లయింట్ సంతృప్తి',
        'సాంకేతిక మద్దతు',
        'అత్యాధునిక సాంకేతికతలు',
      ],
    },
    technology: {
      kicker: '04 · ఎంటర్‌ప్రైజ్ టెక్నాలజీ స్టాక్',
      title: 'ఆధునిక క్లౌడ్-నేటివ్ & AI పునాదులపై నిర్మించబడింది',
      subtitle:
        'మా కోర్ స్టాక్‌లోని ఏదైనా టెక్నాలజీని ఎంచుకుని, ASMA ఇంజనీర్లు దాన్ని ప్రొడక్షన్‌లో ఎలా అమలు చేస్తారో చూడండి.',
      specKicker: 'ఆర్కిటెక్చర్ వివరాలు',
      discussPrefix: 'చర్చించండి:',
    },
    industries: {
      kicker: '05 · రంగం-వారీ పరిష్కారాలు',
      title: 'భద్రత & విస్తరణ కోసం రూపొందించిన పారిశ్రామిక పరిష్కారాలు',
      subtitle:
        'ఎనిమిది కీలక ఆర్థిక రంగాల కోసం ప్రత్యేక AI, క్లౌడ్ మరియు సైబర్ సెక్యూరిటీ బ్లూప్రింట్‌లు.',
      deliverablesLabel: 'ప్రధాన రంగ పరిష్కారాలు',
      impactLabel: 'నిరూపితమైన ప్రభావం',
      exploreCaseStudies: 'కేస్ స్టడీస్ చూడండి',
    },
    testimonials: {
      kicker: '06 · క్లయింట్ ప్రశంసలు',
      title: 'క్లయింట్ అభిప్రాయాలు & నిరూపితమైన ఫలితాలు',
      verifiedReview: '5.0 / 5.0 ధృవీకరించబడిన సమీక్ష',
    },
    cta: {
      kicker: 'ASMA ఇంటెలిజెంట్ సిస్టమ్స్ · డిజిటల్ పరివర్తన సలహా',
      headline: 'మీ డిజిటల్ పరివర్తనను వేగవంతం చేయడానికి సిద్ధంగా ఉన్నారా?',
      subtitle:
        'మీ సంస్థకు తగిన సురక్షిత సాంకేతిక రోడ్‌మ్యాప్‌ను రూపొందించడానికి మా AI, క్లౌడ్ మరియు సైబర్ సెక్యూరిటీ ఆర్కిటెక్ట్‌లతో భాగస్వామ్యం వహించండి.',
      button: 'ఉచిత సంప్రదింపును షెడ్యూల్ చేయండి',
      callPrefix: 'కాల్ చేయండి',
    },
    contact: {
      kicker: '07 · నేరుగా ఎంటర్‌ప్రైజ్ సంప్రదింపు',
      title: 'మా ఇంజనీరింగ్ బృందంతో కనెక్ట్ అవ్వండి',
      subtitlePrefix: 'మీ ప్రాజెక్ట్ వివరాలను పంపండి లేదా మా డైరెక్ట్ నంబర్‌కు కాల్ చేయండి:',
      nameLabel: 'పేరు *',
      emailLabel: 'ఇమెయిల్ *',
      phoneLabel: 'ఫోన్ నంబర్ *',
      companyLabel: 'కంపెనీ / సంస్థ',
      messageLabel: 'సందేశం *',
      submitButton: 'విచారణను సమర్పించండి',
      directChannelsTitle: 'డైరెక్ట్ కార్పొరేట్ ఛానెల్స్',
      socialLabel: 'సోషల్ మీడియాలో కనెక్ట్ అవ్వండి',
      mapTitle: 'ఇంటరాక్టివ్ లొకేషన్ మ్యాప్',
      bookVisit: 'విజిట్ బుక్ చేయండి',
    },
    footer: {
      description:
        'ఎంటర్‌ప్రైజ్-గ్రేడ్ ఆర్టిఫిషియల్ ఇంటెలిజెన్స్, క్లౌడ్ & DevOps, సైబర్ సెక్యూరిటీ, ఐటీ ఇన్‌ఫ్రాస్ట్రక్చర్ మేనేజ్‌మెంట్ మరియు కస్టమ్ సాఫ్ట్‌వేర్ ఇంజనీరింగ్.',
      quickLinks: 'త్వరిత లింకులు',
      services: 'సేవలు',
      contactInfo: 'సంప్రదింపు సమాచారం',
      rights: '© 2026 ASMA Intelligent Systems. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      scheduleConsultation: 'సంప్రదింపు షెడ్యూల్ చేయండి',
    },
  },
};
