export interface ProjectMilestone {
  stage: string;
  stageEn: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  statusLabel: string;
  statusLabelEn: string;
  state: "completed" | "active" | "pending";
}

export interface ProjectScopeItem {
  index: string;
  indexEn: string;
  category: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  metric: string;
  metricEn: string;
  icon: "foundation" | "facade" | "mep" | "interior";
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  eyebrow: string;
  eyebrowEn: string;
  title: string;
  titleEn: string;
  category: "facades" | "entrances" | "urban";
}

export interface ProjectData {
  slug: string;
  refCode: string;
  category: string;
  categoryEn: string;
  statusBadge: string;
  statusBadgeEn: string;
  statusType: "progress" | "delivered";
  title: string;
  titleEn: string;
  shortDescription: string;
  shortDescriptionEn: string;
  location: string;
  locationEn: string;
  locationDetail: string;
  locationDetailEn: string;
  area: string;
  areaSubtitle: string;
  areaSubtitleEn: string;
  scopeType: string;
  scopeTypeEn: string;
  scopeSubtitle: string;
  scopeSubtitleEn: string;
  deliveryDate: string;
  deliverySubtitle: string;
  deliverySubtitleEn: string;
  coordinates: string;
  statusBannerText: string;
  heroImage: string;
  progressPercent: number;
  narrativeTitle: string;
  narrativeTitleEn: string;
  narrativeParagraphs: string[];
  narrativeParagraphsEn: string[];
  highlights: {
    title: string;
    titleEn: string;
    subtitle: string;
    subtitleEn: string;
    icon: "eco" | "sound" | "solar";
  }[];
  factsheet: {
    developer: string;
    developerEn: string;
    consultant: string;
    consultantEn: string;
    contractor: string;
    contractorEn: string;
    height: string;
    heightEn: string;
    parking: string;
    parkingEn: string;
    sustainability: string;
    timeline: string;
    safetyNote: string;
    safetyNoteEn: string;
  };
  scopes: ProjectScopeItem[];
  gallery: ProjectGalleryItem[];
  milestones: ProjectMilestone[];
}

export const PROJECTS: ProjectData[] = [
  {
    slug: "verdi-tower",
    refCode: "REF-VERDI-2026",
    category: "مباني تجارية وإدارية ذكية",
    categoryEn: "Smart Commercial & Admin Towers",
    statusBadge: "قيد التنفيذ (90%)",
    statusBadgeEn: "In Progress (90%)",
    statusType: "progress",
    title: "برج فيردي للأعمال والمقرات الإدارية",
    titleEn: "Verdi Business & Administrative Tower",
    shortDescription:
      "أيقونة معمارية للأعمال الذكية في قلب القاهرة الجديدة، تمزج بين الاستدامة البيئية المتقدمة وأحدث تقنيات الهندسة الإنشائية المعاصرة.",
    shortDescriptionEn:
      "A smart architectural landmark in New Cairo blending advanced environmental sustainability with contemporary structural engineering.",
    location: "شارع التسعين",
    locationEn: "90th Street",
    locationDetail: "القاهرة الجديدة — التجمع الخامس",
    locationDetailEn: "New Cairo — Fifth Settlement",
    area: "45,000",
    areaSubtitle: "متر مربع مساحة طابقية إجمالية",
    areaSubtitleEn: "Square meters total built-up area",
    scopeType: "تسليم مفتاح كامل",
    scopeTypeEn: "Full Turnkey Delivery",
    scopeSubtitle: "إنشاءات + واجهات + حلول ذكية BMS",
    scopeSubtitleEn: "Structure + Facades + Smart BMS",
    deliveryDate: "Q4 2026",
    deliverySubtitle: "الجدول الزمني متقدم بنسبة 4%",
    deliverySubtitleEn: "4% ahead of baseline schedule",
    coordinates: 'N 30° 01\' 42.1" E 31° 29\' 36.8" — New Cairo',
    statusBannerText: "STATUS: FIELD WORK IN PROGRESS — 90% DELIVERED",
    heroImage: "/images/project-verdi.jpg",
    progressPercent: 90,
    narrativeTitle: "رؤية معمارية ترتقي بمستقبل بيئات الأعمال التنفيذية",
    narrativeTitleEn: "An Architectural Vision Elevating Executive Workspaces",
    narrativeParagraphs: [
      "يُجسد برج فيردي للأعمال طفرة معمارية تعيد صياغة المشهد الحضري لمنطقة التجمع الخامس. انطلق التصميم من فلسفة التوازن بين القوة الإنشائية والشفافية البصرية عبر دمج الحجر الجيري المصري الطبيعي المعالج مع أحدث أنظمة الواجهات الزجاجية الهيكلية المزدوجة العاكسة للأشعة تحت الحمراء، مما يمنح المبنى طابعاً صرحياً يفيض بالفخامة والاستدامة.",
      "اعتمدت هندسة المبنى على حلول إنشائية متطورة بالخرسانة مسبقة الإجهاد (Post-Tension Slabs) لإتاحة مساحات مكتبية شاسعة مفتوحة خالية من الأعمدة الداخلية المعيقة، مما يوفر للشركات العالمية مرونة فائقة في تقسيم وتخطيط بيئات عملهم بمرونة تامة ونفاذ مثالي للضوء الطبيعي على مدار ساعات اليوم.",
    ],
    narrativeParagraphsEn: [
      "Verdi Business Tower redefines the urban skyline of Fifth Settlement. Designed around structural strength and visual transparency, it pairs treated Egyptian limestone with double-glazed infrared-reflective curtain walls for enduring prestige and sustainability.",
      "Utilizing Post-Tensioned concrete slabs, the tower achieves expansive column-free floor plates, granting multinational enterprises complete spatial flexibility and optimal natural daylight throughout the day.",
    ],
    highlights: [
      {
        title: "كفاءة طاقة 32%",
        titleEn: "32% Energy Efficiency",
        subtitle: "توفير سنوي مقارنة بالمباني التقليدية المماثلة",
        subtitleEn: "Annual savings vs. conventional commercial buildings",
        icon: "eco",
      },
      {
        title: "عزل صوتي 45dB",
        titleEn: "45dB Acoustic Insulation",
        subtitle: "زجاج مزدوج مفرغ بتقنية Sound-Acoustic Barrier",
        subtitleEn: "Double-glazed Sound-Acoustic Barrier facade",
        icon: "sound",
      },
      {
        title: "طاقة شمسية مساندة",
        titleEn: "Auxiliary Solar Array",
        subtitle: "ألواح كهروضوئية مدمجة لتغذية خدمات الروف والإنارة",
        subtitleEn: "Integrated rooftop PV panels for common lighting",
        icon: "solar",
      },
    ],
    factsheet: {
      developer: "شركة كابيتال للاستثمار العقاري",
      developerEn: "Capital Real Estate Investment",
      consultant: "دار الهندسة والتصميمات الشاملة",
      consultantEn: "Dar Al-Handasah & Design",
      contractor: "buildx للتطوير والمقاولات",
      contractorEn: "buildx Engineering & Contracting",
      height: "2 بدروم + أرضي + 12 طابق إداري",
      heightEn: "2 Basements + Ground + 12 Admin Floors",
      parking: "650 سيارة بنظام التوجيه الآلي الذكي",
      parkingEn: "650 Smart-Guided Parking Bays",
      sustainability: "LEED Gold Candidate",
      timeline: "2023 — 2026",
      safetyNote:
        "تم إنجاز الاختبارات الجيوتقنية والتحميل الخرساني المطابق للكود المصري والدولي للمنشآت الشاهقة.",
      safetyNoteEn:
        "Geotechnical and concrete load tests certified to Egyptian and international high-rise codes.",
    },
    scopes: [
      {
        index: "01 / الإنشائية",
        indexEn: "01 / STRUCTURAL",
        category: "STRUCTURAL",
        title: "الهيكل الخرساني والإنشائي",
        titleEn: "Concrete & Structural Frame",
        description:
          "تنفيذ أساسات خوازيق خرسانية عميقة بقطر 120 سم مع خرسانات مسبقة الشد توفر بحوراً إنشائية مفتوحة تصل إلى 14 متراً بدون ركائز وسطية.",
        descriptionEn:
          "120cm deep pile foundations with post-tensioned slabs delivering 14m column-free structural spans.",
        metric: "معدل الصلابة C50",
        metricEn: "C50 High-Strength Concrete",
        icon: "foundation",
      },
      {
        index: "02 / الأغلفة والواجهات",
        indexEn: "02 / FACADES",
        category: "FACADES",
        title: "الواجهات والكسوات الحجرية",
        titleEn: "Curtain Walls & Stone Cladding",
        description:
          "أنظمة واجهات زجاجية Structural Glazing Curtain Walls مدمجة بتثبيت ميكانيكي لحجر الترافرتين المقاوم للعوامل الجوية وتيارات الرياح العالية.",
        descriptionEn:
          "Structural glazing curtain walls integrated with mechanically fixed weather-resistant travertine stone.",
        metric: "عزل حراري U-Value 1.3",
        metricEn: "Thermal U-Value 1.3",
        icon: "facade",
      },
      {
        index: "03 / الكهروميكانيكا",
        indexEn: "03 / MEP & BMS",
        category: "MEP & BMS",
        title: "الأنظمة الكهروميكانيكية الذكية",
        titleEn: "Smart MEP & BMS Systems",
        description:
          "شبكة إدارة مبانٍ مركزية (BMS) كاملة، تكييف مركزي مبرد بالماء عالي الكفاءة (Water-Cooled Chillers)، ومنظومة مكافحة حريق معتمدة عالمياً.",
        descriptionEn:
          "Centralized BMS, high-efficiency water-cooled chillers, and NFPA-compliant fire protection systems.",
        metric: "إدارة ذاتية بالذكاء الاصطناعي",
        metricEn: "AI-Automated Building Control",
        icon: "mep",
      },
      {
        index: "04 / العمارة الداخلية",
        indexEn: "04 / INTERIORS",
        category: "INTERIORS",
        title: "التشطيبات المعمارية الفاخرة",
        titleEn: "Luxury Interior Architecture",
        description:
          "تصميم وتنفيذ بهو استقبال رئيسي بأسقف مزدوجة الارتفاع (9 أمتار)، تكسيات رخامية إيطالية، قاعات اجتماعات للمجالس التنفيذية، وحدائق معلقة.",
        descriptionEn:
          "9m double-height main lobby with Italian marble cladding, executive boardrooms, and sky gardens.",
        metric: "معايير تشطيب Grade-A",
        metricEn: "Grade-A Finishing Standard",
        icon: "interior",
      },
    ],
    gallery: [
      {
        src: "/images/project-verdi.jpg",
        alt: "الواجهة الأمامية والمدخل الرئيسي - برج فيردي",
        eyebrow: "زاوية الغروب — المنظور الشمالي الشرقي",
        eyebrowEn: "Dusk Perspective — North-East Elevation",
        title: "انعكاس الإضاءة الذهبية على الواجهات الحجرية المائلة",
        titleEn: "Golden-hour lighting across angled stone and glass facades",
        category: "facades",
      },
      {
        src: "/images/project-nakheel.jpg",
        alt: "الممرات العامة والمساحات الخضراء الملحقة بالمشروع",
        eyebrow: "الامتداد الحضري والحدائق",
        eyebrowEn: "Urban Promenade & Landscaping",
        title: "الممشى الترفيهي والمسطحات المائية",
        titleEn: "Landscaped pedestrian boulevard and water features",
        category: "urban",
      },
      {
        src: "/images/project-villas.jpg",
        alt: "المحيط المعماري الراقي والتفاصيل المسائية",
        eyebrow: "التكامل المعماري الليلي",
        eyebrowEn: "Nighttime Architectural Lighting",
        title: "هندسة الإضاءة المعمارية والمداخل الخاصة",
        titleEn: "Architectural illumination and private executive entrances",
        category: "entrances",
      },
    ],
    milestones: [
      {
        stage: "المرحلة 01",
        stageEn: "Phase 01",
        title: "الحفر والأساسات العميقة",
        titleEn: "Excavation & Deep Piles",
        subtitle: "الخوازيق وجدران الإسناد",
        subtitleEn: "Piling & retaining walls",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 02",
        stageEn: "Phase 02",
        title: "الهيكل الخرساني والإنشائي",
        titleEn: "Structural Concrete Frame",
        subtitle: "الأسقف مسبقة الشد والأعمدة",
        subtitleEn: "Post-tension slabs & cores",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 03",
        stageEn: "Phase 03",
        title: "الواجهات وتكسيات الحجر",
        titleEn: "Facades & Stone Cladding",
        subtitle: "الستائر الزجاجية والأحجار",
        subtitleEn: "Curtain wall & limestone",
        statusLabel: "مكتمل 95%",
        statusLabelEn: "95% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 04",
        stageEn: "Phase 04",
        title: "الأعمال الكهروميكانيكية",
        titleEn: "MEP & Interior Fit-Out",
        subtitle: "الـ BMS والتشطيب الداخلي",
        subtitleEn: "BMS & executive finishes",
        statusLabel: "جاري العمل (85%)",
        statusLabelEn: "In Progress (85%)",
        state: "active",
      },
      {
        stage: "المرحلة 05",
        stageEn: "Phase 05",
        title: "التشغيل والتسليم النهائي",
        titleEn: "Testing & Final Handover",
        subtitle: "الاختبارات التشغيلية الشاملة",
        subtitleEn: "Full commissioning",
        statusLabel: "الربع الرابع 2026",
        statusLabelEn: "Q4 2026",
        state: "pending",
      },
    ],
  },
  {
    slug: "al-ufuq-compound",
    refCode: "REF-UFUQ-2024",
    category: "تطوير عقاري وسكني فاخر",
    categoryEn: "Luxury Residential Development",
    statusBadge: "تم التسليم 2024",
    statusBadgeEn: "Delivered 2024",
    statusType: "delivered",
    title: "كمبوند الأفق السكني المتكامل",
    titleEn: "Al-Ufuq Integrated Residential Compound",
    shortDescription:
      "تخطيط وتشييد مجمع سكني وتجاري متكامل يضم 48 مبنى بتصاميم تجمع الفناءات المفتوحة والممرات الخضراء الواسعة.",
    shortDescriptionEn:
      "Master-planned residential & retail community featuring 48 buildings with open courtyards and expansive green boulevards.",
    location: "مدينة 6 أكتوبر",
    locationEn: "6th of October City",
    locationDetail: "مدينة 6 أكتوبر — غرب القاهرة",
    locationDetailEn: "6th of October City — West Cairo",
    area: "120,000",
    areaSubtitle: "متر مربع مسطح إنشائي متكامل",
    areaSubtitleEn: "Square meters integrated built-up area",
    scopeType: "تطوير وتشييد متكامل",
    scopeTypeEn: "Full Development & Build",
    scopeSubtitle: "بنية تحتية + مباني سكنية + لاندسكيب",
    scopeSubtitleEn: "Infrastructure + Residential + Landscape",
    deliveryDate: "2024",
    deliverySubtitle: "تم التسليم بالكامل قبل الموعد",
    deliverySubtitleEn: "Handed over ahead of schedule",
    coordinates: 'N 29° 58\' 11.4" E 30° 56\' 20.2" — West Cairo',
    statusBannerText: "STATUS: DELIVERED & OPERATIONAL — 100% HANDOVER",
    heroImage: "/images/project-nakheel.jpg",
    progressPercent: 100,
    narrativeTitle: "مجتمع سكني مستدام يوازن بين الخصوصية والمساحات الخضراء",
    narrativeTitleEn: "A Sustainable Community Balancing Privacy & Green Living",
    narrativeParagraphs: [
      "يمتد كمبوند الأفق السكني على مساحة 120,000 متر مربع في قلب مدينة 6 أكتوبر، مع تخصيص أكثر من 70% من المساحة الكلية للمتنزهات والممرات المائية الخالية من حركة السيارات السطحية.",
      "نفذت buildx كافة الأعمال الإنشائية وشبكات البنية التحتية الذكية والواجهات الحجرية والخشبية المقاومة للعوامل المناخية، مع تحقيق أعلى معايير العزل الحراري والصوتي للوحدات السكنية.",
    ],
    narrativeParagraphsEn: [
      "Spanning 120,000 m² in 6th of October City, Al-Ufuq dedicates over 70% of its master plan to car-free parks, shaded promenades, and reflective water features.",
      "buildx executed all structural works, smart underground infrastructure, and weather-resistant stone and timber-clad facades with superior thermal and acoustic insulation.",
    ],
    highlights: [
      {
        title: "70% مساحات خضراء",
        titleEn: "70% Green Open Space",
        subtitle: "متنزه مركزي ومسطحات مائية بطول المشروع",
        subtitleEn: "Central park & water features across the spine",
        icon: "eco",
      },
      {
        title: "بنية تحتية ذكية",
        titleEn: "Smart Infrastructure",
        subtitle: "شبكات ألياف ضوئية وإدارة ري آلية",
        subtitleEn: "Fiber-optic backbone & automated irrigation",
        icon: "sound",
      },
      {
        title: "إنارة شمسية كاملة",
        titleEn: "100% Solar Streetlights",
        subtitle: "تغذية الممرات والحدائق بالطاقة النظيفة",
        subtitleEn: "Clean energy powering all pathways and parks",
        icon: "solar",
      },
    ],
    factsheet: {
      developer: "شركة الأفق للتطوير العمراني",
      developerEn: "Al-Ufuq Urban Development",
      consultant: "مجموعة الاستشاريين المتحدون",
      consultantEn: "United Engineering Consultants",
      contractor: "buildx للتطوير والمقاولات",
      contractorEn: "buildx Engineering & Contracting",
      height: "أرضي + 5 طوابق متكررة + بنتهاوس",
      heightEn: "Ground + 5 Floors + Penthouse",
      parking: "جراجات تحت الأرض بسعة 1,400 سيارة",
      parkingEn: "1,400 Underground Parking Spaces",
      sustainability: "Green Pyramid Certified",
      timeline: "2021 — 2024",
      safetyNote:
        "تم تسليم المشروع بالكامل مع شهادات مطابقة السلامة الإنشائية والدفاع المدني.",
      safetyNoteEn:
        "Fully handed over with structural safety and civil defense certifications.",
    },
    scopes: [
      {
        index: "01 / الإنشائية",
        indexEn: "01 / STRUCTURAL",
        category: "STRUCTURAL",
        title: "الهياكل الخرسانية لـ 48 مبنى",
        titleEn: "48 Residential Building Frames",
        description:
          "تنفيذ متزامن للهياكل الخرسانية والأساسات المشتركة للجراجات السفلية وفق جدول زمني مضغوط.",
        descriptionEn:
          "Synchronized concrete structures and shared basement podiums on an accelerated schedule.",
        metric: "خرسانة عالية المقاومة C40",
        metricEn: "C40 High-Durability Concrete",
        icon: "foundation",
      },
      {
        index: "02 / الأغلفة والواجهات",
        indexEn: "02 / FACADES",
        category: "FACADES",
        title: "تكسيات الحجر والأخشاب المعالجة",
        titleEn: "Natural Stone & Treated Timber",
        description:
          "دمج الحجر الطبيعي مع ألواح WPC المقاومة للأشعة فوق البنفسجية والشرفات الزجاجية المؤمنة.",
        descriptionEn:
          "Natural limestone paired with UV-resistant WPC louvers and laminated glass balconies.",
        metric: "ضمان واجهات 15 عاماً",
        metricEn: "15-Year Facade Warranty",
        icon: "facade",
      },
      {
        index: "03 / البنية التحتية",
        indexEn: "03 / INFRASTRUCTURE",
        category: "INFRASTRUCTURE",
        title: "شبكات المرافق والري الذكي",
        titleEn: "Utilities & Smart Irrigation",
        description:
          "محطات رفع ومعالجة مياه رمادية لري المسطحات الخضراء وشبكة كهرباء متكاملة.",
        descriptionEn:
          "Greywater recycling stations for landscape irrigation and redundant power networks.",
        metric: "كفاءة استهلاك مياه +40%",
        metricEn: "+40% Water Efficiency",
        icon: "mep",
      },
      {
        index: "04 / اللاندسكيب",
        indexEn: "04 / LANDSCAPE",
        category: "LANDSCAPE",
        title: "البوليفارد المركزي والنوافير",
        titleEn: "Central Boulevard & Fountains",
        description:
          "تصميم وتنفيذ الممشى الرئيسي والنوافير الهندسية ومناطق الجلوس والمسارات الرياضية.",
        descriptionEn:
          "Main landscaped spine, architectural fountains, seating plazas, and jogging tracks.",
        metric: "84,000 م² تنسيق مواقع",
        metricEn: "84,000 m² Soft & Hardscape",
        icon: "interior",
      },
    ],
    gallery: [
      {
        src: "/images/project-nakheel.jpg",
        alt: "البوليفارد الأخضر المركزي - كمبوند الأفق",
        eyebrow: "المحور المركزي — المنظور العام",
        eyebrowEn: "Central Spine — Master View",
        title: "الممشى الأخضر والمسطحات المائية بين المباني السكنية",
        titleEn: "Green boulevard and water features between residential blocks",
        category: "urban",
      },
      {
        src: "/images/project-verdi.jpg",
        alt: "المباني الإدارية والتجارية الملحقة",
        eyebrow: "المنطقة التجارية",
        eyebrowEn: "Commercial Zone",
        title: "الواجهات الحجرية والزجاجية الحديثة",
        titleEn: "Modern stone and structural glass facades",
        category: "facades",
      },
      {
        src: "/images/project-villas.jpg",
        alt: "الإضاءة الليلية للمرافق",
        eyebrow: "التفاصيل الليلية",
        eyebrowEn: "Evening Details",
        title: "إضاءة معمارية دافئة للواجهات والمناطق المفتوحة",
        titleEn: "Warm architectural lighting for facades and courtyards",
        category: "entrances",
      },
    ],
    milestones: [
      {
        stage: "المرحلة 01",
        stageEn: "Phase 01",
        title: "أعمال الحفر والبنية التحتية",
        titleEn: "Excavation & Infrastructure",
        subtitle: "تمهيد الموقع والشبكات",
        subtitleEn: "Site grading & utilities",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 02",
        stageEn: "Phase 02",
        title: "الهياكل الخرسانية",
        titleEn: "Concrete Superstructures",
        subtitle: "48 مبنى سكني وتجاري",
        subtitleEn: "48 residential & retail blocks",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 03",
        stageEn: "Phase 03",
        title: "الواجهات والتشطيبات",
        titleEn: "Facades & Finishes",
        subtitle: "الأحجار والشرفات الزجاجية",
        subtitleEn: "Stone & glass balustrades",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 04",
        stageEn: "Phase 04",
        title: "اللاندسكيب والبوليفارد",
        titleEn: "Boulevard & Landscape",
        subtitle: "المسطحات الخضراء والمائية",
        subtitleEn: "Parks & water features",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 05",
        stageEn: "Phase 05",
        title: "التسليم النهائي للملاك",
        titleEn: "Final Owner Handover",
        subtitle: "تشغيل كامل للمجمع",
        subtitleEn: "Full community operation",
        statusLabel: "تم التسليم 2024",
        statusLabelEn: "Delivered 2024",
        state: "completed",
      },
    ],
  },
  {
    slug: "elite-villas",
    refCode: "REF-ELITE-2024",
    category: "فلل فاخرة وتشطيبات خاصة",
    categoryEn: "Luxury Villas & Bespoke Finishes",
    statusBadge: "تم التسليم بالكامل",
    statusBadgeEn: "Fully Delivered",
    statusType: "delivered",
    title: "مجمع فلل النخبة الخاصة",
    titleEn: "Elite Private Villas Enclave",
    shortDescription:
      "تنفيذ هندسي عالي الدقة لقصور وفلل فارهة بواجهات زجاجية ممتدة وأنظمة منازل ذكية ومسابح إنفينيتي بانورامية.",
    shortDescriptionEn:
      "High-precision execution of bespoke luxury villas with floor-to-ceiling glass facades, KNX smart automation, and infinity pools.",
    location: "الشيخ زايد",
    locationEn: "Sheikh Zayed",
    locationDetail: "الشيخ زايد — القاهرة الكبرى",
    locationDetailEn: "Sheikh Zayed — Greater Cairo",
    area: "28,000",
    areaSubtitle: "32 فيلا مستقلة بتشطيب خاص",
    areaSubtitleEn: "32 bespoke standalone villas",
    scopeType: "إنشاء وتشطيب فائق الفخامة",
    scopeTypeEn: "Ultra-Luxury Build & Fit-Out",
    scopeSubtitle: "بناء + تشطيبات خاصة + مسابح وأتمتة",
    scopeSubtitleEn: "Build + Bespoke Finishes + Pools & KNX",
    deliveryDate: "2024",
    deliverySubtitle: "تم التسليم وفق أعلى معايير الفخامة",
    deliverySubtitleEn: "Handed over to ultra-luxury specs",
    coordinates: 'N 30° 02\' 55.0" E 30° 59\' 12.6" — Sheikh Zayed',
    statusBannerText: "STATUS: HANDED OVER — BESPOKE LUXURY",
    heroImage: "/images/project-villas.jpg",
    progressPercent: 100,
    narrativeTitle: "فخامة معمارية خاصة تجمع بين الزجاج البانورامي والدفء الحجري",
    narrativeTitleEn: "Bespoke Luxury Merging Panoramic Glass & Warm Stonework",
    narrativeParagraphs: [
      "يضم مجمع فلل النخبة الخاصة 32 فيلا مستقلة في مدينة الشيخ زايد، صُممت ونُفذت لتقديم تجربة سكنية فائقة الخصوصية مع إطلالات مفتوحة على مسابح الإنفينيتي والحدائق الخاصة.",
      "اعتمدت buildx على بحور إنشائية واسعة تتيح واجهات زجاجية بارتفاع طابقين (Double-Height Curtain Glass) مع مشربيات معدنية معاصرة وتكسيات حجرية وخشبية طبيعية، مدمجة بالكامل مع أنظمة أتمتة المنازل KNX.",
    ],
    narrativeParagraphsEn: [
      "Comprising 32 standalone villas in Sheikh Zayed, the Elite Enclave delivers ultimate residential privacy with uninterrupted views over infinity pools and landscaped gardens.",
      "buildx engineered wide-span cantilevers supporting double-height curtain glazing, contemporary metallic mashrabiyas, natural stonework, and full KNX smart-home automation.",
    ],
    highlights: [
      {
        title: "أتمتة KNX متكاملة",
        titleEn: "Full KNX Automation",
        subtitle: "تحكم ذكي بالإضاءة والتكييف والستائر",
        subtitleEn: "Smart climate, lighting, and shading control",
        icon: "solar",
      },
      {
        title: "زجاج بانورامي عازل",
        titleEn: "Insulated Panoramic Glass",
        subtitle: "واجهات بارتفاع 7 أمتار عازلة للحرارة",
        subtitleEn: "7m-high thermally broken curtain walls",
        icon: "sound",
      },
      {
        title: "مسابح إنفينيتي خاصة",
        titleEn: "Private Infinity Pools",
        subtitle: "أنظمة تدفئة ومعالجة أوتوماتيكية",
        subtitleEn: "Automated heating and salt-chlorination",
        icon: "eco",
      },
    ],
    factsheet: {
      developer: "النخبة للاستثمار العقاري الخاص",
      developerEn: "Elite Private Real Estate",
      consultant: "استوديو العمارة المعاصرة",
      consultantEn: "Contemporary Architecture Studio",
      contractor: "buildx للتطوير والمقاولات",
      contractorEn: "buildx Engineering & Contracting",
      height: "بدروم + أرضي + أول + روف لاونج",
      heightEn: "Basement + Ground + First + Roof Lounge",
      parking: "مواقف خاصة مغطاة لـ 4 سيارات لكل فيلا",
      parkingEn: "4 Covered Private Bays per Villa",
      sustainability: "Smart Home Energy Grade A",
      timeline: "2022 — 2024",
      safetyNote:
        "تم فحص واعتماد كافة أنظمة العزل المائي للمسابح والأساسات والواجهات الزجاجية.",
      safetyNoteEn:
        "All waterproofing systems for pools, basements, and curtain walls certified.",
    },
    scopes: [
      {
        index: "01 / الإنشائية",
        indexEn: "01 / STRUCTURAL",
        category: "STRUCTURAL",
        title: "هياكل بأعمدة مخفية وبحور واسعة",
        titleEn: "Hidden-Column Wide-Span Structures",
        description:
          "تصميم إنشائي يبرز البروزات المعمارية (Cantilevers) حتى 4.5 متر بدون أعمدة ظاهرة.",
        descriptionEn:
          "Structural engineering enabling 4.5m architectural cantilevers with zero visible columns.",
        metric: "خرسانة C45 عالية الجودة",
        metricEn: "C45 Structural Concrete",
        icon: "foundation",
      },
      {
        index: "02 / الواجهات",
        indexEn: "02 / FACADES",
        category: "FACADES",
        title: "زجاج بانورامي ومشربيات معدنية",
        titleEn: "Panoramic Glazing & Mashrabiyas",
        description:
          "ألواح زجاجية مزدوجة منخفضة الانبعاثية مع ألواح حجرية مقصوصة بالليزر وإضاءة خطية مدمجة.",
        descriptionEn:
          "Low-E double-glazed panels paired with laser-cut stone screens and linear LED accents.",
        metric: "عزل حراري وصوتي فائق",
        metricEn: "Superior Thermal & Acoustic Rating",
        icon: "facade",
      },
      {
        index: "03 / الأتمتة",
        indexEn: "03 / SMART HOME",
        category: "SMART HOME",
        title: "أنظمة المنازل الذكية والمراقبة",
        titleEn: "Smart Home & Security Systems",
        description:
          "تجهيز كامل لبروتوكول KNX للتحكم في الإضاءة والمناخ والصوتيات والأمن.",
        descriptionEn:
          "End-to-end KNX protocol integration for lighting, HVAC, audio, and perimeter security.",
        metric: "تحكم سحابي ومحلي كامل",
        metricEn: "Full Cloud & Local Control",
        icon: "mep",
      },
      {
        index: "04 / التشطيبات",
        indexEn: "04 / FINISHING",
        category: "FINISHING",
        title: "تشطيبات رخامية ومسابح إنفينيتي",
        titleEn: "Marble Finishes & Infinity Pools",
        description:
          "أرضيات رخام مستورد، نجارة داخلية فاخرة، ومسابح مجهزة بأنظمة تدفئة وإضاءة تحت الماء.",
        descriptionEn:
          "Imported book-matched marble, bespoke millwork, and heated underwater-lit infinity pools.",
        metric: "تشطيب Bespoke Grade-A+",
        metricEn: "Bespoke Grade-A+ Finishing",
        icon: "interior",
      },
    ],
    gallery: [
      {
        src: "/images/project-villas.jpg",
        alt: "الواجهة المسائية والمسبح - مجمع فلل النخبة",
        eyebrow: "الواجهة الخلفية والمسبح",
        eyebrowEn: "Garden Elevation & Pool",
        title: "تفاعل الإضاءة الدافئة مع الواجهات الزجاجية ومسبح الإنفينيتي",
        titleEn: "Warm architectural glow reflecting on glass facades and infinity pool",
        category: "facades",
      },
      {
        src: "/images/project-nakheel.jpg",
        alt: "المحيط العمراني والحدائق",
        eyebrow: "تنسيق المواقع",
        eyebrowEn: "Master Landscape",
        title: "ممرات المشاة والمساحات الخضراء المحيطة",
        titleEn: "Surrounding green walkways and landscaped parks",
        category: "urban",
      },
      {
        src: "/images/project-verdi.jpg",
        alt: "مداخل وإضاءة معمارية",
        eyebrow: "تفاصيل الإضاءة",
        eyebrowEn: "Lighting Details",
        title: "إضاءة خطية دقيقة على الحواف الحجرية",
        titleEn: "Precision linear lighting along angled stone edges",
        category: "entrances",
      },
    ],
    milestones: [
      {
        stage: "المرحلة 01",
        stageEn: "Phase 01",
        title: "الأساسات وأحواض السباحة",
        titleEn: "Foundations & Pool Shells",
        subtitle: "الحفر والعزل المائي العميق",
        subtitleEn: "Excavation & waterproofing",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 02",
        stageEn: "Phase 02",
        title: "الهيكل والبروزات المعمارية",
        titleEn: "Frame & Cantilevers",
        subtitle: "الأسقف والبروزات الطائرة",
        subtitleEn: "Wide-span slabs",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 03",
        stageEn: "Phase 03",
        title: "الواجهات الزجاجية والحجرية",
        titleEn: "Glass & Stone Facades",
        subtitle: "الزجاج البانورامي والمشربيات",
        subtitleEn: "Curtain glass & screens",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 04",
        stageEn: "Phase 04",
        title: "التشطيبات والأتمتة الذكية",
        titleEn: "Finishes & KNX Automation",
        subtitle: "أنظمة KNX والرخام والنجارة",
        subtitleEn: "KNX, marble & millwork",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 05",
        stageEn: "Phase 05",
        title: "التسليم النهائي والضمان",
        titleEn: "Final Handover & Warranty",
        subtitle: "تسليم 32 فيلا بالكامل",
        subtitleEn: "32 villas delivered",
        statusLabel: "تم التسليم 2024",
        statusLabelEn: "Delivered 2024",
        state: "completed",
      },
    ],
  },
  {
    slug: "al-andalus-residence",
    refCode: "REF-ANDALUS-2026",
    category: "مجمعات سكنية متكاملة",
    categoryEn: "Integrated Residential Enclave",
    statusBadge: "جاري التنفيذ (75%)",
    statusBadgeEn: "In Progress (75%)",
    statusType: "progress",
    title: "ريزيدنس حي الأندلس السكني",
    titleEn: "Al-Andalus Boutique Residence",
    shortDescription:
      "مشروع سكني حديث في قلب حي الأندلس بالتجمع الخامس يتميز بواجهات حجرية أنيقة وممرات خضراء هادئة.",
    shortDescriptionEn:
      "A contemporary residential enclave in Al-Andalus, Fifth Settlement featuring refined stone facades and tranquil gardens.",
    location: "حي الأندلس",
    locationEn: "Al-Andalus District",
    locationDetail: "التجمع الخامس — القاهرة الجديدة",
    locationDetailEn: "Fifth Settlement — New Cairo",
    area: "34,000",
    areaSubtitle: "متر مربع مسطح بنائي",
    areaSubtitleEn: "Square meters built-up area",
    scopeType: "مقاولات عامة وتشطيبات",
    scopeTypeEn: "General Contracting & Fit-Out",
    scopeSubtitle: "إنشاءات + واجهات + تشطيبات فاخرة",
    scopeSubtitleEn: "Structure + Facades + Luxury Fit-Out",
    deliveryDate: "Q2 2026",
    deliverySubtitle: "الالتزام الكامل بالجدول الزمني",
    deliverySubtitleEn: "On track with master schedule",
    coordinates: 'N 30° 00\' 18.0" E 31° 30\' 45.1" — Al-Andalus',
    statusBannerText: "STATUS: SUPERSTRUCTURE COMPLETE — 75% DELIVERED",
    heroImage: "/images/project-nakheel.jpg",
    progressPercent: 75,
    narrativeTitle: "تصميم سكني هادئ يجمع بين الخصوصية واللمسات العصرية",
    narrativeTitleEn: "Serene Residential Living with Contemporary Detailing",
    narrativeParagraphs: [
      "يقع مشروع ريزيدنس حي الأندلس على مقربة من ميدان المنيفة، ويوفر وحدات سكنية فاخرة بتوزيع معماري ذكي يضمن التهوية الطبيعية والإطلالات الخضراء المفتوحة.",
      "تنفذ buildex المشروع بأعلى مواصفات العزل الحراري والصوتي مع واجهات حجرية معالجة ومداخل رخامية فاخرة.",
    ],
    narrativeParagraphsEn: [
      "Located near Al-Moneefa Square in Al-Andalus, this boutique residence delivers smartly proportioned apartments overlooking landscaped courtyards.",
      "buildex executes the development with high-grade thermal/acoustic insulation, treated stone facades, and marble lobbies.",
    ],
    highlights: [
      {
        title: "عزل حراري متقدم",
        titleEn: "Thermal Facade Envelope",
        subtitle: "تقليل استهلاك التكييف بنسبة 28%",
        subtitleEn: "28% reduction in cooling loads",
        icon: "eco",
      },
      {
        title: "تصميم معماري مرن",
        titleEn: "Flexible Floor Plans",
        subtitle: "استغلال أمثل للمساحات الداخلية",
        subtitleEn: "Optimized interior space efficiency",
        icon: "sound",
      },
      {
        title: "طاقة نظيفة للمرافق",
        titleEn: "Solar Common Areas",
        subtitle: "إنارة ذكية للمداخل والحدائق",
        subtitleEn: "Smart solar lighting for gardens",
        icon: "solar",
      },
    ],
    factsheet: {
      developer: "buildex للتطوير والاستثمار العقاري",
      developerEn: "buildex Real Estate Development",
      consultant: "مكتب التصميمات الهندسية المتكاملة",
      consultantEn: "Integrated Engineering Studio",
      contractor: "buildex للمقاولات العامة",
      contractorEn: "buildex General Contracting",
      height: "بدروم + أرضي + 4 طوابق متكررة",
      heightEn: "Basement + Ground + 4 Floors",
      parking: "جراجات خاصة تحت الأرض",
      parkingEn: "Private Underground Parking",
      sustainability: "Energy Efficient Grade A",
      timeline: "2024 — 2026",
      safetyNote: "تم اعتماد كافة اختبارات الخرسانة والأساسات وفق الكود المصري.",
      safetyNoteEn: "All structural and concrete tests certified to Egyptian codes.",
    },
    scopes: [
      {
        index: "01 / الإنشائية",
        indexEn: "01 / STRUCTURAL",
        category: "STRUCTURAL",
        title: "الهيكل الخرساني",
        titleEn: "Concrete Frame",
        description: "تنفيذ الهيكل الخرساني بأعلى درجات الدقة وجودة الصب.",
        descriptionEn: "Precision-poured reinforced concrete frame.",
        metric: "خرسانة C40",
        metricEn: "C40 Concrete",
        icon: "foundation",
      },
      {
        index: "02 / الواجهات",
        indexEn: "02 / FACADES",
        category: "FACADES",
        title: "الواجهات الحجرية",
        titleEn: "Stone Facades",
        description: "تكسيات حجرية طبيعية مع زجاج مزدوج عازل للحرارة.",
        descriptionEn: "Natural stone cladding with double-glazed windows.",
        metric: "عزل حراري وصوتي",
        metricEn: "Thermal & Acoustic",
        icon: "facade",
      },
      {
        index: "03 / الكهروميكانيكا",
        indexEn: "03 / MEP",
        category: "MEP",
        title: "البنية التحتية الذكية",
        titleEn: "Smart MEP",
        description: "شبكات كهرباء وسباكة وألياف ضوئية متكاملة.",
        descriptionEn: "Integrated electrical, plumbing, and fiber networks.",
        metric: "أنظمة ذكية",
        metricEn: "Smart Systems",
        icon: "mep",
      },
      {
        index: "04 / التشطيبات",
        indexEn: "04 / FINISHING",
        category: "FINISHING",
        title: "التشطيبات الداخلية",
        titleEn: "Interior Finishes",
        description: "مداخل رخامية وتشطيبات عالية الجودة للوحدات.",
        descriptionEn: "Marble lobbies and refined residential finishes.",
        metric: "جودة عالية",
        metricEn: "High-End Grade",
        icon: "interior",
      },
    ],
    gallery: [
      {
        src: "/images/project-nakheel.jpg",
        alt: "ريزيدنس حي الأندلس",
        eyebrow: "المنظور العام",
        eyebrowEn: "Master Perspective",
        title: "الممرات الخضراء والواجهات السكنية",
        titleEn: "Green walkways and residential facades",
        category: "urban",
      },
      {
        src: "/images/project-verdi.jpg",
        alt: "الواجهات الحديثة",
        eyebrow: "الواجهات",
        eyebrowEn: "Facades",
        title: "تفاصيل الإضاءة المعمارية",
        titleEn: "Architectural lighting details",
        category: "facades",
      },
      {
        src: "/images/project-villas.jpg",
        alt: "المداخل",
        eyebrow: "المداخل",
        eyebrowEn: "Entrances",
        title: "مداخل مضاءة بتصميم عصري",
        titleEn: "Illuminated contemporary entrances",
        category: "entrances",
      },
    ],
    milestones: [
      {
        stage: "المرحلة 01",
        stageEn: "Phase 01",
        title: "الحفر والأساسات",
        titleEn: "Excavation & Foundations",
        subtitle: "مكتمل بالكامل",
        subtitleEn: "Fully completed",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 02",
        stageEn: "Phase 02",
        title: "الهيكل الخرساني",
        titleEn: "Concrete Structure",
        subtitle: "جميع الطوابق",
        subtitleEn: "All floors",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 03",
        stageEn: "Phase 03",
        title: "أعمال الواجهات",
        titleEn: "Facade Works",
        subtitle: "الحجر والزجاج",
        subtitleEn: "Stone & glazing",
        statusLabel: "جاري العمل (65%)",
        statusLabelEn: "In Progress (65%)",
        state: "active",
      },
      {
        stage: "المرحلة 04",
        stageEn: "Phase 04",
        title: "التشطيبات الداخلية",
        titleEn: "Interior Fit-Out",
        subtitle: "المداخل والوحدات",
        subtitleEn: "Lobbies & units",
        statusLabel: "قريباً",
        statusLabelEn: "Upcoming",
        state: "pending",
      },
      {
        stage: "المرحلة 05",
        stageEn: "Phase 05",
        title: "التسليم النهائي",
        titleEn: "Final Handover",
        subtitle: "تسليم الملاك",
        subtitleEn: "Owner handover",
        statusLabel: "Q2 2026",
        statusLabelEn: "Q2 2026",
        state: "pending",
      },
    ],
  },
  {
    slug: "capital-gate-plaza",
    refCode: "REF-CAPGATE-2026",
    category: "مراكز تجارية وإدارية",
    categoryEn: "Commercial & Business Plaza",
    statusBadge: "تم التسليم 2024",
    statusBadgeEn: "Delivered 2024",
    statusType: "delivered",
    title: "كابيتال جيت بلازا للأعمال",
    titleEn: "Capital Gate Business Plaza",
    shortDescription:
      "مجمع تجاري وإداري متكامل يجمع بين الواجهات الزجاجية العصرية وساحات الاستقبال المفتوحة.",
    shortDescriptionEn:
      "An integrated commercial and administrative plaza combining sleek curtain-wall facades with open-air reception courts.",
    location: "القاهرة الجديدة",
    locationEn: "New Cairo",
    locationDetail: "محور محمد نجيب — القاهرة الجديدة",
    locationDetailEn: "Mohamed Naguib Axis — New Cairo",
    area: "38,500",
    areaSubtitle: "متر مربع مسطح تجاري وإداري",
    areaSubtitleEn: "Square meters commercial & office",
    scopeType: "تسليم مفتاح كامل",
    scopeTypeEn: "Full Turnkey",
    scopeSubtitle: "إنشاءات + واجهات + أنظمة ذكية",
    scopeSubtitleEn: "Structure + Facades + Smart BMS",
    deliveryDate: "2024",
    deliverySubtitle: "تم التشغيل بالكامل",
    deliverySubtitleEn: "Fully operational",
    coordinates: 'N 30° 02\' 10.5" E 31° 28\' 14.0" — New Cairo',
    statusBannerText: "STATUS: OPERATIONAL — 100% DELIVERED",
    heroImage: "/images/project-verdi.jpg",
    progressPercent: 100,
    narrativeTitle: "بيئة أعمال متطورة بمعايير عالمية في القاهرة الجديدة",
    narrativeTitleEn: "A World-Class Business Hub in New Cairo",
    narrativeParagraphs: [
      "يمثل كابيتال جيت بلازا نموذجاً متقدماً للمباني الإدارية متعددة الاستخدامات، حيث يضم مساحات مكتبية مرنة ومعارض تجارية في الطابق الأرضي.",
      "نفذت buildex المشروع بالكامل مع أنظمة تكييف مركزي وإدارة طاقة ذكية.",
    ],
    narrativeParagraphsEn: [
      "Capital Gate Plaza sets a benchmark for mixed-use business centers, offering flexible office floors and high-visibility ground-floor retail.",
      "buildex delivered the entire project turnkey with centralized HVAC and smart energy management.",
    ],
    highlights: [
      {
        title: "توفير طاقة 30%",
        titleEn: "30% Energy Savings",
        subtitle: "واجهات عاكسة للحرارة",
        subtitleEn: "Solar-control glazing",
        icon: "eco",
      },
      {
        title: "عزل صوتي فائق",
        titleEn: "Acoustic Isolation",
        subtitle: "بيئة عمل هادئة",
        subtitleEn: "Quiet executive workspaces",
        icon: "sound",
      },
      {
        title: "إدارة مباني ذكية",
        titleEn: "Smart BMS Control",
        subtitle: "مراقبة وتحكم مركزي",
        subtitleEn: "Centralized monitoring",
        icon: "solar",
      },
    ],
    factsheet: {
      developer: "كابيتال جيت للتطوير",
      developerEn: "Capital Gate Developments",
      consultant: "مجموعة الاستشاريين الهندسيين",
      consultantEn: "Engineering Consultants Group",
      contractor: "buildex للمقاولات العامة",
      contractorEn: "buildex General Contracting",
      height: "2 بدروم + أرضي + 7 طوابق",
      heightEn: "2 Basements + Ground + 7 Floors",
      parking: "420 موقف سيارة ذكي",
      parkingEn: "420 Smart Parking Bays",
      sustainability: "LEED Silver Certified",
      timeline: "2022 — 2024",
      safetyNote: "معتمد بالكامل من الدفاع المدني وهيئة المجتمعات العمرانية.",
      safetyNoteEn: "Fully certified for civil defense and structural safety.",
    },
    scopes: [
      {
        index: "01 / الإنشائية",
        indexEn: "01 / STRUCTURAL",
        category: "STRUCTURAL",
        title: "الهيكل الخرساني",
        titleEn: "Concrete Frame",
        description: "بلاطات لاكمرية عالية التحمل.",
        descriptionEn: "High-load flat-slab structure.",
        metric: "خرسانة C45",
        metricEn: "C45 Concrete",
        icon: "foundation",
      },
      {
        index: "02 / الواجهات",
        indexEn: "02 / FACADES",
        category: "FACADES",
        title: "الواجهات الزجاجية",
        titleEn: "Curtain Walls",
        description: "واجهات ستائرية زجاجية مزدوجة.",
        descriptionEn: "Double-glazed curtain wall system.",
        metric: "عزل حراري",
        metricEn: "Thermal Rated",
        icon: "facade",
      },
      {
        index: "03 / الكهروميكانيكا",
        indexEn: "03 / MEP",
        category: "MEP",
        title: "الأنظمة الذكية",
        titleEn: "Smart MEP",
        description: "تكييف مركزي ونظام إطفاء آلي.",
        descriptionEn: "Central HVAC and automated fire systems.",
        metric: "نظام BMS",
        metricEn: "BMS Integrated",
        icon: "mep",
      },
      {
        index: "04 / التشطيبات",
        indexEn: "04 / FINISHING",
        category: "FINISHING",
        title: "تشطيبات المكاتب",
        titleEn: "Executive Fit-Out",
        description: "بهو استقبال فخم ومساحات مشتركة.",
        descriptionEn: "Luxury reception atrium and common areas.",
        metric: "Grade-A",
        metricEn: "Grade-A",
        icon: "interior",
      },
    ],
    gallery: [
      {
        src: "/images/project-verdi.jpg",
        alt: "كابيتال جيت بلازا",
        eyebrow: "الواجهة الرئيسية",
        eyebrowEn: "Main Facade",
        title: "الواجهة الزجاجية والحجرية",
        titleEn: "Glass and stone facade",
        category: "facades",
      },
      {
        src: "/images/project-nakheel.jpg",
        alt: "الساحة الخارجية",
        eyebrow: "الساحة الخارجية",
        eyebrowEn: "Plaza Court",
        title: "الممرات والمساحات المفتوحة",
        titleEn: "Open-air walkways",
        category: "urban",
      },
      {
        src: "/images/project-villas.jpg",
        alt: "الإضاءة الليلية",
        eyebrow: "الإضاءة الليلية",
        eyebrowEn: "Night Lighting",
        title: "إضاءة معمارية متكاملة",
        titleEn: "Integrated architectural lighting",
        category: "entrances",
      },
    ],
    milestones: [
      {
        stage: "المرحلة 01",
        stageEn: "Phase 01",
        title: "الأساسات",
        titleEn: "Foundations",
        subtitle: "مكتمل",
        subtitleEn: "Complete",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 02",
        stageEn: "Phase 02",
        title: "الهيكل",
        titleEn: "Structure",
        subtitle: "مكتمل",
        subtitleEn: "Complete",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 03",
        stageEn: "Phase 03",
        title: "الواجهات",
        titleEn: "Facades",
        subtitle: "مكتمل",
        subtitleEn: "Complete",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 04",
        stageEn: "Phase 04",
        title: "الكهروميكانيكا",
        titleEn: "MEP",
        subtitle: "مكتمل",
        subtitleEn: "Complete",
        statusLabel: "مكتمل 100%",
        statusLabelEn: "100% Complete",
        state: "completed",
      },
      {
        stage: "المرحلة 05",
        stageEn: "Phase 05",
        title: "التسليم",
        titleEn: "Handover",
        subtitle: "تم التشغيل",
        subtitleEn: "Operational",
        statusLabel: "تم التسليم 2024",
        statusLabelEn: "Delivered 2024",
        state: "completed",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectData {
  return PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];
}

