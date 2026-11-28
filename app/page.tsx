"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  HardHat,
  Sofa,
  ClipboardCheck,
  Building2,
  Eye,
  Target,
  ShieldCheck,
  Users,
  Clock,
  CheckSquare,
  MessageSquare,
  LayoutGrid,
  PenTool,
  Sliders,
  ThumbsUp,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { ProjectsSlider } from "@/components/ProjectsSlider";
import { BuildxWordmark } from "@/components/BuildxLogo";

const SERVICES = [
  {
    titleAr: "المقاولات العامة",
    titleEn: "General Contracting",
    descAr:
      "تنفيذ المنشآت الكبرى والبنى التحتية بأحدث التقنيات الهندسية وأعلى معايير السلامة والجودة.",
    descEn:
      "Executing large-scale structures and infrastructure using advanced engineering techniques and strict safety standards.",
    Icon: HardHat,
  },
  {
    titleAr: "التشطيبات والتصميم الداخلي",
    titleEn: "Interior Design & Fit-Out",
    descAr:
      "حلول معمارية داخلية فاخرة تدمج بين الجمال والعملية لتجسيد بيئات معيشية واستثمارية استثنائية.",
    descEn:
      "Luxury interior architectural solutions blending aesthetics with functionality for exceptional living and executive spaces.",
    Icon: Sofa,
  },
  {
    titleAr: "إدارة المشروعات",
    titleEn: "Project Management",
    descAr:
      "إشراف هندسي ورقابة احترافية للميزانيات والجداول الزمنية لضمان التسليم بأعلى كفاءة ممكنة.",
    descEn:
      "Professional engineering supervision, budget control, and schedule governance ensuring on-time, high-efficiency delivery.",
    Icon: ClipboardCheck,
  },
  {
    titleAr: "التطوير العقاري",
    titleEn: "Real Estate Development",
    descAr:
      "دراسة وتطوير مجمعات سكنية وتجارية متكاملة تحقق عوائد استثمارية واعدة وقيمة حضرية مستدامة.",
    descEn:
      "Developing integrated residential and commercial communities that deliver strong ROI and sustainable urban value.",
    Icon: Building2,
  },
];

const PILLARS = [
  {
    code: "01 / INNOVATION",
    titleAr: "حلول هندسية مبتكرة",
    titleEn: "Innovative Engineering",
    descAr:
      "توظيف أحدث التقنيات والبرمجيات الإنشائية لتقديم حلول معمارية مستدامة واقتصادية.",
    descEn:
      "Leveraging modern structural software and engineering methodologies for sustainable, cost-effective builds.",
    Icon: ShieldCheck,
  },
  {
    code: "02 / EXPERTS",
    titleAr: "فريق من الخبراء والاستشاريين",
    titleEn: "Expert Engineering Team",
    descAr:
      "نخبة من كبار المهندسين والمصممين ذوي الخبرات الطويلة في أكبر المشروعات الإقليمية.",
    descEn:
      "An elite roster of senior engineers and architects with proven leadership across landmark regional developments.",
    Icon: Users,
  },
  {
    code: "03 / TIMELINE",
    titleAr: "الالتزام الصارم بالمواعيد",
    titleEn: "Strict Schedule Adherence",
    descAr:
      "إدارة دقيقة للجدول الزمني تضمن تسليم مراحل المشروع في توقيتاتها التعاقدية دون تأخير.",
    descEn:
      "Precision critical-path scheduling ensuring every project milestone is delivered strictly on contractual time.",
    Icon: Clock,
  },
  {
    code: "04 / QUALITY",
    titleAr: "الجودة والدقة في التنفيذ",
    titleEn: "Uncompromising Quality",
    descAr:
      "مراقبة جودة صارمة لكافة المواد والمعدات والتشطيبات لضمان معايير تفوق التوقعات.",
    descEn:
      "Rigorous quality assurance across materials, structural testing, and finishes to exceed international benchmarks.",
    Icon: CheckSquare,
  },
];

const METHODOLOGY_STEPS = [
  {
    step: "01",
    titleAr: "فهم احتياجاتك",
    titleEn: "Discovery & Needs",
    descAr: "جلسات استشارية تفصيلية لتحديد المتطلبات والأهداف بدقة.",
    descEn: "In-depth advisory sessions to define project goals and scope precisely.",
    Icon: MessageSquare,
  },
  {
    step: "02",
    titleAr: "التخطيط والدراسة",
    titleEn: "Planning & Feasibility",
    descAr: "دراسات جدوى متكاملة وتحليل مالي وهندسي شامل للمشروع.",
    descEn: "Comprehensive feasibility, financial modeling, and structural analysis.",
    Icon: LayoutGrid,
  },
  {
    step: "03",
    titleAr: "التصميم الهندسي",
    titleEn: "Architectural Design",
    descAr: "مخططات معمارية وإنشائية إبداعية ثلاثية الأبعاد متكاملة.",
    descEn: "Integrated 3D architectural and structural BIM engineering blueprints.",
    Icon: PenTool,
  },
  {
    step: "04",
    titleAr: "التنفيذ والإنشاء",
    titleEn: "Execution & Build",
    descAr: "أعمال البناء وفق أعلى المواصفات وتحت إشراف استشاري دوري.",
    descEn: "Turnkey construction under continuous senior consultant supervision.",
    Icon: Sliders,
  },
  {
    step: "05",
    titleAr: "التسليم والضمان",
    titleEn: "Handover & Warranty",
    descAr: "تسليم المشروع في الموعد المحدد مع شهادات الضمان المعتمدة.",
    descEn: "On-schedule handover backed by certified structural & MEP warranties.",
    Icon: ThumbsUp,
  },
];

export default function HomePage() {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section
        id="hero"
        className="scroll-mt-[88px] relative min-h-[700px] lg:min-h-[760px] flex items-center bg-[#003B38] overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/project-verdi.jpg"
            alt="buildx Modern Architectural Glass & Stone Headquarters"
            fill
            priority
            className="object-cover object-center"
          />
          <div
            className={`absolute inset-0 ${
              isAr
                ? "bg-gradient-to-l from-transparent via-[#003B38]/80 to-[#003B38]/95 md:via-[#003B38]/70"
                : "bg-gradient-to-r from-transparent via-[#003B38]/80 to-[#003B38]/95 md:via-[#003B38]/70"
            }`}
          />
          <div className="absolute inset-0 bg-[#003B38]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#003B38]/85 via-transparent to-[#003B38]/40" />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 w-full py-24 lg:py-28">
          <div className="max-w-2xl text-white">
            <Reveal delay={100}>
              <div className="inline-flex items-center gap-3 mb-7">
                <span className="w-10 h-0.5 bg-[#FF4B1F] inline-block" />
                <span className="font-latin text-xs md:text-sm font-bold tracking-[0.2em] text-[#F7F4ED]/90 uppercase">
                  ENGINEERING • CONSTRUCTION • DEVELOPMENT
                </span>
              </div>
            </Reveal>

            <h1
              key={locale}
              className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.32] sm:leading-[1.28] tracking-tight mb-8"
            >
              <span className="block animate-hero-line-1">
                {isAr ? "نبني اليوم.." : "Building Today.."}
              </span>
              <span className="block text-[#FF4B1F] mt-2 sm:mt-3 animate-hero-line-2">
                <span className="relative inline-block pb-2">
                  {isAr ? "لغدٍ أفضل" : "For a Better Tomorrow"}
                  <span className="absolute bottom-0 inset-x-0 h-1 bg-[#FF4B1F]/70 animate-hero-accent" />
                </span>
              </span>
            </h1>

            <Reveal delay={300}>
              <p className="text-lg md:text-xl text-white/90 font-normal leading-relaxed mb-11 max-w-2xl">
                {isAr
                  ? "شريكك الموثوق في تنفيذ المشاريع الهندسية والعقارية بأعلى معايير الجودة العالمية، وتخطيط محكم يلبي تطلعات المستقبل."
                  : "Your trusted partner in executing engineering and real estate developments to global quality benchmarks with future-ready precision."}
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-3 bg-[#FF4B1F] hover:bg-[#E03F16] text-white font-bold text-base px-8 py-4 rounded-md border border-[#FF7A59]/50 shadow-xl shadow-[#FF4B1F]/30 hover:scale-[1.02] transition-all duration-200"
                >
                  <span>{isAr ? "استكشف مشاريعنا" : "Explore Projects"}</span>
                  <ArrowIcon className="w-4 h-4" />
                </a>

                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center gap-3 border-2 border-white/60 text-white font-bold text-base px-8 py-4 rounded-md hover:bg-white hover:text-[#003B38] hover:border-white transition-all duration-200 backdrop-blur-sm"
                >
                  <span>{isAr ? "ابدأ مشروعك معنا" : "Start Your Project"}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <a
          href="#services"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/75 hover:text-white text-xs font-semibold tracking-wider transition-colors"
        >
          <span>{isAr ? "اكتشف المزيد" : "Discover More"}</span>
          <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center animate-bounce">
            <ArrowDown className="w-4 h-4" />
          </div>
        </a>
      </section>

      {/* 2. Services Section */}
      <section
        id="services"
        className="scroll-mt-[88px] py-24 lg:py-32 bg-[#F7F4ED] bg-architectural-grid"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 text-[#FF4B1F] font-bold text-sm">
                  <span className="w-8 h-0.5 bg-[#FF4B1F] inline-block" />
                  <span>{isAr ? "خدماتنا" : "Our Services"}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#003B38] leading-[1.3] mt-4">
                  {isAr
                    ? "حلول متكاملة في مجال المقاولات والتطوير العقاري"
                    : "Integrated Contracting & Real Estate Solutions"}
                </h2>
                <p className="text-[#777C77] text-lg leading-relaxed pt-4">
                  {isAr
                    ? "نقدم مجموعة شاملة من الخدمات الهندسية لتلبية احتياجات مشاريعكم المختلفة، مع الالتزام بأعلى معايير الدقة والابتكار والاستدامة المعمارية."
                    : "We deliver end-to-end engineering services tailored to ambitious developments, upholding the highest standards of precision, innovation, and architectural sustainability."}
                </p>
                <div className="pt-6">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-3 border-2 border-[#003B38]/30 hover:border-[#003B38] text-[#003B38] hover:bg-[#003B38] hover:text-white px-7 py-3.5 rounded-md font-bold text-base transition-all duration-200 group"
                  >
                    <span>{isAr ? "استكشف جميع الخدمات" : "Explore All Services"}</span>
                    <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-7">
                {SERVICES.map(({ titleAr, titleEn, descAr, descEn, Icon }, idx) => (
                  <Reveal key={titleEn} delay={idx * 100}>
                    <article className="bg-white h-full p-8 sm:p-9 border border-[#777C77]/20 hover:border-[#003B38] transition-all duration-300 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 left-0 h-1 bg-[#FF4B1F] opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="w-16 h-16 bg-[#F7F4ED] flex items-center justify-center text-[#003B38] mb-6 group-hover:bg-[#003B38] group-hover:text-white transition-colors duration-300">
                        <Icon className="w-8 h-8" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-xl font-bold text-[#003B38] mb-3">
                        {isAr ? titleAr : titleEn}
                      </h3>
                      <p className="text-[#777C77] text-sm leading-relaxed">
                        {isAr ? descAr : descEn}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Section */}
      <section
        id="projects"
        className="scroll-mt-[88px] py-24 lg:py-32 bg-white border-y border-[#E2DFD7]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2.5 text-[#FF4B1F] font-bold text-sm">
                  <span className="w-8 h-0.5 bg-[#FF4B1F] inline-block" />
                  <span>{isAr ? "مشاريعنا" : "Our Projects"}</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-extrabold text-[#003B38] leading-snug">
                  {isAr ? "إنجازات نعتز بها" : "Landmark Achievements"}
                </h2>
                <p className="text-[#777C77] text-lg max-w-2xl leading-relaxed">
                  {isAr
                    ? "مجموعة من المشروعات المعمارية الاستثنائية التي تعكس خبرتنا والتزامنا الصارم بأرقى معايير الجودة العالمية."
                    : "A curated portfolio of architectural landmarks reflecting our engineering expertise and uncompromising commitment to global quality."}
                </p>
              </div>
              <Link
                href="/projects/verdi-tower"
                className="inline-flex items-center justify-center gap-3 bg-[#003B38] hover:bg-[#092F2D] text-white font-bold text-base px-7 py-3.5 rounded-md border border-[#74A5A1]/30 transition-all duration-200 self-start md:self-auto group"
              >
                <span>{isAr ? "عرض جميع المشاريع" : "View All Projects"}</span>
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <ProjectsSlider projects={PROJECTS} />
        </div>
      </section>

      {/* 4. About Us, Vision, Mission & Why Choose Us Section */}
      <section id="why-us" className="scroll-mt-[88px] py-24 lg:py-32 bg-[#F7F4ED]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl mb-12 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[#FF4B1F] font-bold text-sm">
                <span className="w-8 h-0.5 bg-[#FF4B1F] inline-block" />
                <span>{isAr ? "من نحن" : "About Us"}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#003B38] leading-snug">
                {isAr
                  ? "شريكك المثالي في تحويل رؤيتك إلى واقع"
                  : "Your Ideal Partner in Turning Vision into Reality"}
              </h2>
            </div>
          </Reveal>

          {/* Asymmetric Architectural Bento: About Us (7 cols) + Vision & Mission (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
            {/* Monolithic Deep Teal About Card */}
            <Reveal delay={60} className="lg:col-span-7">
              <div className="bg-[#003B38] text-white p-8 sm:p-10 lg:p-12 h-full relative overflow-hidden flex flex-col justify-between border border-[#002422]">
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-drafting-dots" />
                <div className="absolute top-0 start-0 w-1.5 h-full bg-[#FF4B1F]" />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-latin text-[11px] font-bold text-[#FFDAD2] tracking-widest uppercase">
                      01 — {isAr ? "من نحن" : "WHO WE ARE"}
                    </span>
                    <BuildxWordmark variant="light" className="text-lg" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {isAr
                      ? "خبرة ميدانية تجمع بين الهندسة الدقيقة والرؤية الاستثمارية"
                      : "Field Expertise Merging Precision Engineering & Investment Vision"}
                  </h3>

                  <p className="text-[#9ED0CB] text-sm sm:text-base leading-loose">
                    {isAr
                      ? "بيلدكس هي شركة مقاولات عامة واستثمار عقاري تعمل منذ أكثر من أربعة أعوام بالسوق المصري. من قلب القاهرة الجديدة نؤمن بأن كل مساحة تستحق تصميماً يعكس شخصية مستخدميها ونحرص على تقديم حلول تنفيذية متكاملة تجمع بين الجودة، الابتكار، والالتزام بالمواعيد."
                      : "buildex is a general contracting and real estate investment company operating in the Egyptian market for over four years. From the heart of New Cairo, we believe every space deserves a design that reflects its users' personality through integrated execution combining quality, innovation, and schedule commitment."}
                  </p>
                </div>

                {/* Integrated Stats Strip */}
                <div className="relative z-10 grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/15">
                  <div>
                    <div className="font-latin text-2xl sm:text-3xl font-light text-white">
                      4+
                    </div>
                    <div className="text-[11px] text-[#9ED0CB] mt-1">
                      {isAr ? "أعوام بالسوق المصري" : "Years in Egypt"}
                    </div>
                  </div>
                  <div>
                    <div className="font-latin text-2xl sm:text-3xl font-light text-[#FF4B1F]">
                      120+
                    </div>
                    <div className="text-[11px] text-[#9ED0CB] mt-1">
                      {isAr ? "مشروعاً منجزاً" : "Delivered Projects"}
                    </div>
                  </div>
                  <div>
                    <div className="font-latin text-2xl sm:text-3xl font-light text-white">
                      99.4%
                    </div>
                    <div className="text-[11px] text-[#9ED0CB] mt-1">
                      {isAr ? "التزام بالمواعيد" : "On-Time Rate"}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Stacked Vision & Mission Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delay={140} className="flex-1">
                <div className="bg-white p-7 sm:p-8 h-full border border-[#777C77]/20 hover:border-[#FF4B1F] transition-colors relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-latin text-[11px] font-bold text-[#FF4B1F] tracking-widest uppercase">
                      02 — {isAr ? "رؤيتنا" : "OUR VISION"}
                    </span>
                    <div className="w-9 h-9 bg-[#F7F4ED] flex items-center justify-center text-[#003B38]">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#003B38] mb-2.5">
                    {isAr ? "رؤيتنا" : "Our Vision"}
                  </h3>
                  <p className="text-[#404847] text-sm leading-relaxed">
                    {isAr
                      ? "أن نصبح أحد الخيارات الموثقة لدى العملاء بالسوق المصري والشرق الأوسط في مجال المقاولات العامة من خلال تقديم تجارب تصميم وتنفيذ استثنائية تواكب المعايير العالمية وتعكس تطور السوق المحلي والعالمي."
                      : "To become one of the most trusted choices for clients across Egypt and the Middle East in general contracting by delivering exceptional design and execution experiences aligned with global standards."}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={220} className="flex-1">
                <div className="bg-[#F0F5EF] p-7 sm:p-8 h-full border border-[#003B38]/15 hover:border-[#003B38] transition-colors relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-latin text-[11px] font-bold text-[#003B38] tracking-widest uppercase">
                      03 — {isAr ? "رسالتنا" : "OUR MISSION"}
                    </span>
                    <div className="w-9 h-9 bg-white flex items-center justify-center text-[#FF4B1F]">
                      <Target className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#003B38] mb-2.5">
                    {isAr ? "رسالتنا" : "Our Mission"}
                  </h3>
                  <p className="text-[#404847] text-sm leading-relaxed">
                    {isAr
                      ? "نسعى في بيلدكس إلى تقديم خدمات احترافية في التصميم والتنفيذ، تبدأ من الفكرة وتمر عبر المعاينة والدراسة، حتى التسليم الكامل، وذلك بأعلى مستويات الجودة والدقة والشفافية، وبما يحقق رضا العميل ويدعم ثقته."
                      : "At buildex, we strive to deliver professional design and execution services from initial concept through site inspection and feasibility to full handover with the highest levels of quality, precision, and transparency."}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={160}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PILLARS.map(({ code, titleAr, titleEn, descAr, descEn, Icon }) => (
                <div
                  key={code}
                  className="bg-white p-7 border border-[#777C77]/20 hover:border-[#FF4B1F] transition-all duration-300 group flex flex-col items-start"
                >
                  <div className="w-12 h-12 bg-[#F7F4ED] border border-[#E2DFD7] flex items-center justify-center text-[#003B38] group-hover:bg-[#003B38] group-hover:text-white transition-colors mb-5">
                    <Icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <span className="text-[11px] font-bold font-latin text-[#FF4B1F] mb-1.5">
                    {code}
                  </span>
                  <h3 className="text-lg font-bold text-[#003B38] mb-2">
                    {isAr ? titleAr : titleEn}
                  </h3>
                  <p className="text-[#777C77] text-xs leading-relaxed">
                    {isAr ? descAr : descEn}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Methodology Section */}
      <section
        id="methodology"
        className="scroll-mt-[88px] py-24 lg:py-32 bg-white border-t border-[#E2DFD7]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[#FF4B1F] font-bold text-sm">
                <span className="w-8 h-0.5 bg-[#FF4B1F] inline-block" />
                <span>{isAr ? "منهجيتنا" : "Our Methodology"}</span>
                <span className="w-8 h-0.5 bg-[#FF4B1F] inline-block" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#003B38] leading-snug">
                {isAr
                  ? "من الفكرة إلى التسليم بخطوات مدروسة"
                  : "From Concept to Handover in Measured Steps"}
              </h2>
            </div>
          </Reveal>

          <div className="relative">
            <div className="hidden md:block absolute top-12 left-10 right-10 h-0.5 bg-[#E2DFD7] z-0" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-6 relative z-10">
              {METHODOLOGY_STEPS.map(
                ({ step, titleAr, titleEn, descAr, descEn, Icon }, idx) => (
                  <Reveal key={step} delay={idx * 90}>
                    <div className="flex flex-col items-center text-center group">
                      <div className="w-24 h-24 rounded-full bg-[#F7F4ED] border-2 border-[#E2DFD7] flex items-center justify-center text-[#003B38] group-hover:border-[#FF4B1F] group-hover:text-[#FF4B1F] group-hover:bg-white transition-all duration-300 mb-5 relative">
                        <Icon className="w-9 h-9" strokeWidth={1.75} />
                        <span className="absolute -bottom-2.5 bg-[#FF4B1F] text-white text-[11px] font-bold font-latin px-2.5 py-0.5">
                          {step}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#003B38] mt-2 mb-1">
                        {isAr ? titleAr : titleEn}
                      </h3>
                      <p className="text-[#777C77] text-xs leading-relaxed max-w-[200px]">
                        {isAr ? descAr : descEn}
                      </p>
                    </div>
                  </Reveal>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call To Action Banner */}
      <section
        id="contact"
        className="scroll-mt-[88px] relative overflow-hidden bg-[#003B38] text-white py-20 lg:py-24"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/project-verdi.jpg"
            alt="Modern architectural structure"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-[#003B38]/95" />
        </div>
        <div className="absolute top-0 start-0 w-3 h-full bg-[#FF4B1F]" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="space-y-4 text-center lg:text-start">
                <div className="inline-flex items-center gap-2 text-[#FF4B1F] font-bold text-sm">
                  <span className="w-6 h-0.5 bg-[#FF4B1F] inline-block" />
                  <span>{isAr ? "ابدأ الآن" : "Start Now"}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug">
                  {isAr
                    ? "لنبدأ مشروعك القادم معًا"
                    : "Let's Build Your Next Landmark Together"}
                </h2>
                <p className="text-[#F7F4ED]/80 text-base sm:text-lg max-w-2xl leading-relaxed">
                  {isAr
                    ? "تواصل معنا للحصول على استشارة مخصصة ودراسة فنية متكاملة من فريقنا المتخصص لبدء تنفيذ رؤيتك بأعلى معايير الإتقان."
                    : "Connect with our senior engineering team for a tailored technical consultation and feasibility study to bring your vision to life."}
                </p>
              </div>
              <div>
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center gap-3 bg-[#FF4B1F] hover:bg-[#E03F16] text-white font-bold text-lg px-10 py-5 rounded-md border border-[#FF7A59]/50 shadow-2xl hover:scale-105 transition-all duration-200"
                >
                  <span>{isAr ? "تواصل معنا الآن" : "Contact Us Now"}</span>
                  <ArrowIcon className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
