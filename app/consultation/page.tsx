"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BadgeCheck,
  Mail,
  ShieldCheck,
  Lock,
  HardHat,
  MessageSquare,
  Building2,
  ArrowLeft,
  ArrowRight,
  Star,
  HelpCircle,
  FileText,
  Shield,
  Clock,
  Headphones,
  CheckCircle2,
  Send,
} from "lucide-react";
import { useConsultationModals } from "@/components/ConsultationProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

const SCOPE_OPTIONS = [
  {
    value: "general_contracting",
    labelAr: "مقاولات عامة وإنشاءات",
    labelEn: "General Contracting & Civil",
  },
  {
    value: "commercial_admin",
    labelAr: "مباني إدارية وتجارية",
    labelEn: "Commercial & Admin Towers",
  },
  {
    value: "compounds",
    labelAr: "كمبوندات ومجمعات سكنية",
    labelEn: "Residential Compounds",
  },
  {
    value: "luxury_villas",
    labelAr: "تشطيبات وقصور فاخرة",
    labelEn: "Luxury Villas & Fit-Out",
  },
  {
    value: "project_management",
    labelAr: "إدارة مشروعات PMO",
    labelEn: "PMO Project Management",
  },
  {
    value: "feasibility_study",
    labelAr: "دراسات جدوى وتطوير عقاري",
    labelEn: "Feasibility & Development",
  },
];

const SESSION_ROADMAP = [
  {
    num: "01",
    titleAr: "مراجعة أولية للمخططات والمساحات",
    titleEn: "Initial Blueprint & Footprint Review",
    descAr:
      "فحص المخططات الإنشائية والمعمارية واقتراح أفضل استغلال للبصمة البنائية (Footprint).",
    descEn:
      "Reviewing architectural and structural drawings to optimize building footprint utilization.",
  },
  {
    num: "02",
    titleAr: "تحليل المتطلبات والجدول الزمني",
    titleEn: "Requirements & Critical Path Schedule",
    descAr:
      "وضع جدول زمني واقعي (Critical Path Method) لمراحل الحفر، الهيكل الخرساني، والتشطيبات.",
    descEn:
      "Establishing a realistic Critical Path schedule across excavation, structure, and finishing.",
  },
  {
    num: "03",
    titleAr: "تقدير نطاق الأعمال والتكاليف",
    titleEn: "Scope & Preliminary BoQ Estimation",
    descAr:
      "حساب مؤشرات التكلفة التقديرية (BoQ Estimation) ومواءمتها مع السيولة والتدفق النقدي للمشروع.",
    descEn:
      "Calculating preliminary BoQ cost benchmarks aligned with project cash-flow milestones.",
  },
  {
    num: "04",
    titleAr: "كفاءة الطاقة والحلول البديلة",
    titleEn: "Energy Efficiency & Value Engineering",
    descAr:
      "استعراض المواد والتقنيات الهندسية الحديثة التي توفر في ميزانية التشغيل والصيانة مستقبلاً.",
    descEn:
      "Evaluating modern materials and engineering alternatives to reduce lifecycle operating costs.",
  },
];

const FAQS = [
  {
    qAr: "هل الاستشارة الأولية مجانية وما هي التزاماتها؟",
    qEn: "Is the initial consultation free, and are there any obligations?",
    aAr: "نعم، جلسة الاستشارة المبدئية (سواء الافتراضية أو بمقر الشركة) مجانية بالكامل للمطورين وأصحاب المشاريع الكبرى، وهي مصممة لفهم النطاق العام للمشروع وتحديد المسار التنفيذي الأنسب دون أي التزام تعاقدي مسبق.",
    aEn: "Yes, the initial consultation (virtual or at our headquarters) is completely complimentary for developers and project owners, with zero prior contractual obligation.",
    Icon: HelpCircle,
  },
  {
    qAr: "ما هي الوثائق المطلوبة إحضارها للجلسة الفنية؟",
    qEn: "Which documents should we bring to the technical session?",
    aAr: "يُفضل إتاحة الرفع المساحي للأرض، تقرير جسات التربة (إن وُجد)، والمخططات المعمارية المبدئية أو نماذج الـ CAD/BIM؛ وفي حال عدم توفرها يتولى فريقنا الاستشاري البدء معكم من مرحلة إعداد البرنامج المعماري.",
    aEn: "Preferably land survey drawings, geotechnical soil reports (if available), and preliminary CAD/BIM concepts. If unavailable, our team can initiate the architectural brief with you.",
    Icon: FileText,
  },
  {
    qAr: "كيف تضمن buildx سرية التصاميم وحقوق الملكية الفكرية؟",
    qEn: "How does buildx protect design confidentiality & IP?",
    aAr: "نوقع اتفاقية عدم إفصاح ثنائية (Non-Disclosure Agreement) ملزمة قانونياً قبل مراجعة أو تسلم أي مخططات أو بيانات استثمارية، مع تطبيق نظام أمني صارم لحفظ البيانات الرقمية على خوادم مشفرة.",
    aEn: "We execute a legally binding mutual NDA prior to reviewing any blueprints or financial data, backed by encrypted digital vault storage.",
    Icon: Shield,
  },
  {
    qAr: "ما هو الإطار الزمني لتلقي عرض الأسعار والمقايسة التقديرية؟",
    qEn: "What is the timeline for receiving a preliminary BoQ & proposal?",
    aAr: "عقب الجلسة الاستشارية واكتمال مستندات المشروع، يصدر فريق حساب الكميات والعقود جدول كميات مبدئي (Preliminary BoQ) وجدول تدفقات مالية في غضون 3 إلى 7 أيام عمل بحسب حجم المشروع.",
    aEn: "Following the technical session and complete documentation, our quantity surveying team issues a preliminary BoQ and cash-flow schedule within 3 to 7 business days.",
    Icon: Clock,
  },
];

export default function ConsultationPage() {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const { openConsultation } = useConsultationModals();
  const [selectedScope, setSelectedScope] = useState("general_contracting");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex flex-col w-full bg-[#F7F4ED]">
      {/* 1. Ambient Header Context */}
      <section className="relative w-full bg-[#F0F5EF] overflow-hidden border-b border-[#C0C8C7]/30">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-drafting-dots" />
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20 relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#404847] mb-6">
            <Link className="hover:text-[#B12600] transition-colors" href="/">
              {isAr ? "الرئيسية" : "Home"}
            </Link>
            <span className="opacity-40 font-latin">/</span>
            <span className="text-[#002422] font-bold">
              {isAr
                ? "حجز استشارة وتعاقد هندسي"
                : "Engineering Consultation & Contracting"}
            </span>
            <span className="ms-auto inline-flex items-center gap-1.5 px-3 py-1 bg-[#DFE4DE] dark:bg-[#153937] text-[#002422] dark:text-[#EEF5F3] font-latin text-[11px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC3202] animate-pulse" />
              OFFICIAL INTAKE PROTOCOL • 2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="font-latin text-[11px] text-[#B12600] uppercase tracking-[0.2em] font-bold block mb-2">
                TECHNICAL ADVISORY &amp; CONTRACTING
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] text-[#002422] font-bold leading-snug tracking-tight">
                {isAr
                  ? "احجز استشارتك الهندسية وتعرف على إمكانيات تنفيذ مشروعك"
                  : "Book Your Engineering Consultation & Explore Project Feasibility"}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#404847] leading-relaxed pb-1">
                {isAr
                  ? "فريق الخبراء والاستشاريين في buildx جاهز لمناقشة مخططاتكم، دراسات الجدوى الفنية، وتقديم حلول تنفيذية متكاملة للمشاريع الكبرى وفق المعايير العالمية."
                  : "Our senior engineering consultants at buildx are ready to review your blueprints, feasibility studies, and deliver turnkey execution plans to global standards."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Metric Strip */}
      <section className="w-full bg-[#003B38] text-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 py-4">
            <div className="p-4 md:border-s md:border-white/15 flex flex-col justify-center">
              <span className="text-[11px] text-[#74A5A1] tracking-wider uppercase">
                {isAr ? "تصنيف المقاولات" : "Contractor Grade"}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-white mt-1">
                {isAr ? "الفئة الأولى (A1)" : "Class A1 Certified"}
              </span>
              <span className="text-xs text-[#74A5A1] mt-0.5">
                {isAr
                  ? "الاتحاد المصري لمقاولي التشييد"
                  : "Egyptian Federation for Construction"}
              </span>
            </div>
            <div className="p-4 md:border-s md:border-white/15 flex flex-col justify-center">
              <span className="text-[11px] text-[#74A5A1] tracking-wider uppercase">
                {isAr ? "الخبرة الهندسية" : "Engineering Track Record"}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-white mt-1">
                {isAr ? "+18 عاماً" : "18+ Years"}
              </span>
              <span className="text-xs text-[#74A5A1] mt-0.5">
                {isAr ? "في المشاريع الاستراتيجية" : "In Strategic Developments"}
              </span>
            </div>
            <div className="p-4 md:border-s md:border-white/15 flex flex-col justify-center">
              <span className="text-[11px] text-[#74A5A1] tracking-wider uppercase">
                {isAr ? "المساحات المنفذة" : "Delivered Area"}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-white mt-1 font-latin">
                +850,000 m²
              </span>
              <span className="text-xs text-[#74A5A1] mt-0.5">
                {isAr
                  ? "خرسانات وتشطيبات متقدمة"
                  : "Structural & Turnkey Finishes"}
              </span>
            </div>
            <div className="p-4 md:border-s md:border-white/15 flex flex-col justify-center">
              <span className="text-[11px] text-[#74A5A1] tracking-wider uppercase">
                {isAr ? "اتفاقية السرية" : "Confidentiality"}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#FFDAD2] mt-1 font-latin">
                NDA 100%
              </span>
              <span className="text-xs text-[#74A5A1] mt-0.5">
                {isAr
                  ? "حماية كاملة للمخططات والبيانات"
                  : "Full Protection for Blueprints & Data"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Booking Experience */}
      <section className="w-full py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Primary Booking Form */}
            <div className="lg:col-span-7 bg-white shadow-xl p-6 sm:p-10 relative border border-[#C0C8C7]/30">
              <div className="absolute top-0 right-0 left-0 h-1.5 bg-[#FF4B1F]" />

              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5E9E3]">
                <div>
                  <span className="text-[11px] text-[#B12600] font-bold uppercase tracking-wider block">
                    {isAr
                      ? "خطوة واحدة نحو تنفيذ احترافي"
                      : "ONE STEP TOWARD PRECISION EXECUTION"}
                  </span>
                  <h2 className="text-2xl text-[#002422] font-bold mt-1">
                    {isAr ? "بيانات التواصل" : "Contact Information"}
                  </h2>
                </div>
                <span className="text-[11px] bg-[#EBEFE9] px-3 py-1 text-[#404847] font-semibold">
                  {isAr ? "استمارة مراجعة معتمدة" : "Verified Intake Form"}
                </span>
              </div>

              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                {submitted && (
                  <div className="p-4 bg-[#002321] text-white flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#FFDAD2] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white">
                        {isAr
                          ? "تم تسجيل طلب الاستشارة بنجاح!"
                          : "Consultation request registered successfully!"}
                      </h4>
                      <p className="text-xs text-[#7FA3A0] mt-1 leading-relaxed">
                        {isAr
                          ? "تم تعيين مهندس استشاري متخصص لمراجعة بياناتكم. سنتواصل معكم عبر الهاتف والواتساب خلال أقل من 24 ساعة لتأكيد موعد الجلسة الفنية وتسليم مسودة اتفاقية السرية (NDA)."
                          : "A dedicated consulting engineer has been assigned to review your details. We will reach out within 24 hours to confirm your session and share the NDA draft."}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#002422] font-bold mb-2">
                      {isAr
                        ? "اسم العميل / ممثل الجهة أو الشركة *"
                        : "Client Name / Organization Representative *"}
                    </label>
                    <div className="relative">
                      <BadgeCheck className="w-4 h-4 text-[#707977] absolute start-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder={isAr ? "مثال: م. عمر الألفي" : "e.g., Eng. Omar El-Alfy"}
                        className="w-full ps-10 pe-3 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/40 text-[#181D19] text-sm focus:outline-none focus:bg-white focus:border-[#FF4B1F] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#002422] font-bold mb-2">
                      {isAr ? "البريد الإلكتروني المهني *" : "Professional Email *"}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#707977] absolute start-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="w-full ps-10 pe-3 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/40 text-[#181D19] text-sm focus:outline-none focus:bg-white focus:border-[#FF4B1F] transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#002422] font-bold mb-2">
                      {isAr
                        ? "رقم الهاتف والتواصل عبر الواتساب *"
                        : "Phone & WhatsApp Number *"}
                    </label>
                    <div className="flex items-stretch" dir="ltr">
                      <div className="flex items-center gap-1.5 px-3 bg-[#EBEFE9] border border-r-0 border-[#C0C8C7]/40 text-[#404847] text-xs font-semibold font-latin select-none">
                        <span>EG</span>
                        <span>+20</span>
                      </div>
                      <input
                        type="tel"
                        required
                        placeholder="100 123 4567"
                        className="flex-1 px-3 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/40 text-[#181D19] text-sm focus:outline-none focus:bg-white focus:border-[#FF4B1F] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#002422] font-bold mb-2">
                      {isAr ? "طبيعة التعاقد / صفة العميل" : "Client Role / Capacity"}
                    </label>
                    <select className="w-full px-3 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/40 text-[#181D19] text-sm focus:outline-none focus:bg-white focus:border-[#FF4B1F] transition-all">
                      <option value="corporate">
                        {isAr
                          ? "شركة استثمار / تطوير عقاري"
                          : "Investment / Real Estate Developer"}
                      </option>
                      <option value="owner">
                        {isAr ? "مالك مشروع / مستثمر فردي" : "Project Owner / Private Investor"}
                      </option>
                      <option value="institutional">
                        {isAr ? "جهة حكومية أو شبه حكومية" : "Public / Institutional Entity"}
                      </option>
                      <option value="consultant">
                        {isAr
                          ? "مكتب استشارات هندسية / معماري"
                          : "Engineering / Architectural Consultancy"}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#002422] font-bold mb-2.5">
                    {isAr
                      ? "نوع الاستشارة / الخدمة المطلوبة *"
                      : "Consultation / Service Scope *"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {SCOPE_OPTIONS.map((option) => {
                      const active = selectedScope === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`flex items-center p-2.5 cursor-pointer transition-colors border select-none ${
                            active
                              ? "bg-[#EBEFE9] border-[#B12600] text-[#002422] font-bold"
                              : "bg-[#F0F5EF] border-transparent hover:bg-[#EBEFE9] text-[#181D19]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="project_scope"
                            value={option.value}
                            checked={active}
                            onChange={() => setSelectedScope(option.value)}
                            className="sr-only"
                          />
                          <span
                            className={`w-3.5 h-3.5 rounded-full border me-2 shrink-0 transition-colors ${
                              active
                                ? "bg-[#B12600] border-[#B12600]"
                                : "border-[#707977]"
                            }`}
                          />
                          <span className="text-xs">
                            {isAr ? option.labelAr : option.labelEn}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#002422] font-bold mb-2">
                    {isAr
                      ? "تفاصيل وملاحظات إضافية حول المشروع"
                      : "Additional Project Notes & Specifications"}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={
                      isAr
                        ? "يرجى ذكر المخطط العام، التحديات الهندسية المرجوة، الجدول الزمني المستهدف للبدء، أو أي متطلبات إنشائية خاصة..."
                        : "Share your site master plan, structural requirements, target start date, or special engineering constraints..."
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/40 text-[#181D19] text-sm focus:outline-none focus:bg-white focus:border-[#FF4B1F] transition-all leading-relaxed"
                  />
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      className="mt-1 w-4 h-4 rounded-none accent-[#FF4B1F]"
                    />
                    <span className="text-xs text-[#404847] leading-relaxed">
                      {isAr
                        ? "أوافق على سياسة الخصوصية وأقر بصحة البيانات؛ وتلتزم buildx بحماية وسرية كافة المخططات الهندسية والأوراق المالية طبقاً لاتفاقية عدم الإفصاح (NDA)."
                        : "I agree to the Privacy Policy and confirm the accuracy of my details. buildx protects all blueprints and financial documents under a strict NDA."}
                    </span>
                  </label>
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="w-full h-14 bg-[#FF4B1F] text-white text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-all duration-300 flex items-center justify-center gap-2 shadow-md group cursor-pointer"
                  >
                    <span>
                      {isAr
                        ? "تأكيد طلب حجز الاستشارة الهندسية"
                        : "Confirm Engineering Consultation Request"}
                    </span>
                    <Send className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  </button>
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-1 text-[#404847] text-[11px]">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#B12600]" />
                      {isAr ? "رد فني موثوق خلال 24 ساعة عمل" : "24h Technical Response"}
                    </span>
                    <span className="opacity-30">•</span>
                    <span className="flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-[#002422]" />
                      {isAr ? "اتفاقية عدم إفصاح NDA معتمدة" : "Certified Mutual NDA"}
                    </span>
                    <span className="opacity-30">•</span>
                    <span className="flex items-center gap-1">
                      <HardHat className="w-3.5 h-3.5 text-[#B12600]" />
                      {isAr
                        ? "جلسة مباشرة مع مهندس مشاريع أول"
                        : "Direct Session with Senior Engineer"}
                    </span>
                  </div>
                </div>
              </form>
            </div>

            {/* Roadmap, Direct Channels & Trust */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F0F5EF] p-7 border border-[#C0C8C7]/30">
                <div className="flex items-center gap-2 font-latin text-[11px] text-[#B12600] uppercase font-bold tracking-wider mb-1">
                  <span className="w-2 h-2 bg-[#B12600]" />
                  <span>
                    {isAr
                      ? "SESSION ROADMAP — ماذا بعد الحجز؟"
                      : "SESSION ROADMAP — WHAT TO EXPECT"}
                  </span>
                </div>
                <h3 className="text-xl text-[#002422] font-bold mb-5">
                  {isAr
                    ? "ماذا تتوقع خلال الجلسة الاستشارية؟"
                    : "What Happens During Your Session?"}
                </h3>
                <div className="space-y-4">
                  {SESSION_ROADMAP.map((item) => (
                    <div key={item.num} className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-[#002422] text-white flex items-center justify-center font-latin text-xs font-bold shrink-0">
                        {item.num}
                      </div>
                      <div>
                        <h4 className="text-sm text-[#002422] font-bold">
                          {isAr ? item.titleAr : item.titleEn}
                        </h4>
                        <p className="text-xs text-[#404847] mt-0.5 leading-relaxed">
                          {isAr ? item.descAr : item.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-[#E5E9E3] flex items-center justify-between text-[#404847] text-[11px]">
                  <span>
                    {isAr ? "مدة الجلسة: 45 — 60 دقيقة" : "Duration: 45 — 60 Minutes"}
                  </span>
                  <span className="text-[#B12600] font-bold">
                    {isAr
                      ? "مرفقة بتقرير فني ملخص"
                      : "Includes Executive Technical Summary"}
                  </span>
                </div>
              </div>

              <div className="bg-[#002422] text-white p-7 shadow-md">
                <span className="font-latin text-[11px] text-[#74A5A1] font-bold uppercase tracking-wider block mb-1">
                  {isAr
                    ? "IMMEDIATE ACCESS — تواصل مباشر"
                    : "IMMEDIATE ACCESS — DIRECT CHANNELS"}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  {isAr ? "قنوات التواصل السريع" : "Rapid Direct Channels"}
                </h3>
                <p className="text-xs text-[#9ED0CB] mb-5 leading-relaxed">
                  {isAr
                    ? "إذا كان لديكم مشروع عاجل أو رغبة في مناقشة عطاءات ومناقصات قائمة، يسعدنا تواصلكم المباشر:"
                    : "For urgent projects or active tender discussions, connect with our engineering desk directly:"}
                </p>

                <div className="space-y-2.5">
                  <a
                    href="https://api.whatsapp.com/send/?phone=201000856150&text&type=phone_number&app_absent=0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-[#153937] hover:bg-[#FF4B1F] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-[#FFDAD2] group-hover:text-white" />
                      <div>
                        <span className="text-xs font-semibold text-white block">
                          {isAr
                            ? "واتساب الإدارة الهندسية"
                            : "Engineering Desk WhatsApp"}
                        </span>
                        <span
                          className="font-latin text-[11px] text-[#9ED0CB] group-hover:text-white"
                          dir="ltr"
                        >
                          +201000856150
                        </span>
                      </div>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#9ED0CB] group-hover:text-white" />
                  </a>

                  <a
                    href="mailto:info@buildex.net"
                    className="flex items-center justify-between p-3 bg-[#153937] hover:bg-[#FF4B1F] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#FFDAD2] group-hover:text-white" />
                      <div>
                        <span className="text-xs font-semibold text-white block">
                          {isAr
                            ? "استقبال المخططات والعطاءات"
                            : "Blueprints & Tenders Email"}
                        </span>
                        <span className="font-latin text-[11px] text-[#9ED0CB] group-hover:text-white">
                          info@buildex.net
                        </span>
                      </div>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#9ED0CB] group-hover:text-white" />
                  </a>

                  <div className="p-3 bg-[#153937] text-white flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#FFDAD2] mt-0.5 shrink-0" />
                    <div>
                      <span className="text-xs font-semibold text-white block">
                        {isAr ? "المقر الإداري الرئيسي" : "Corporate Headquarters"}
                      </span>
                      <span className="text-xs text-[#9ED0CB] block mt-0.5 leading-relaxed">
                        {isAr
                          ? "التجمع الخامس، ميدان المنيفة 157، حي الأندلس، القاهرة الجديدة."
                          : "Fifth Settlement, Al-Moneefa Sq. 157, Al-Andalus District, New Cairo."}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 border border-[#C0C8C7]/30">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-[#E5E9E3] relative overflow-hidden shrink-0">
                    <Image
                      src="/images/project-verdi.jpg"
                      alt="buildx Engineering HQ"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-0.5 text-[#FF4B1F]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FF4B1F]" />
                      ))}
                    </div>
                    <h5 className="text-sm font-bold text-[#002422] mt-1">
                      {isAr
                        ? "معايير أمان هندسي غير مشروطة"
                        : "Unconditional Engineering Safety"}
                    </h5>
                    <p className="text-xs text-[#404847] mt-0.5 leading-relaxed">
                      {isAr
                        ? "أكثر من 45 كياناً تجارياً ومطوراً عقارياً يعتمدون على buildx في ضبط التكاليف والالتزام الدقيق بمواعيد التسليم."
                        : "Over 45 commercial enterprises and real estate developers rely on buildx for cost control and on-time delivery."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Detailed Technical FAQ Section */}
      <section className="w-full bg-[#F0F5EF] py-20 border-t border-[#C0C8C7]/30">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-[0.2em] block mb-2">
              {isAr
                ? "FREQUENTLY ASKED QUESTIONS — الأسئلة الشائعة"
                : "FREQUENTLY ASKED QUESTIONS"}
            </span>
            <h2 className="text-2xl sm:text-3xl text-[#002422] font-bold leading-snug">
              {isAr
                ? "الأسئلة الشائعة حول الاستشارات الهندسية والتعاقد"
                : "Frequently Asked Questions"}
            </h2>
            <p className="text-sm sm:text-base text-[#404847] mt-2">
              {isAr
                ? "إجابات واضحة وشفافة حول آليات العمل، اتفاقيات السرية، وتجهيز دراسات الجدوى الإنشائية."
                : "Clear answers on our engineering workflow, NDA protection, and structural feasibility studies."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {FAQS.map(({ qAr, qEn, aAr, aEn, Icon }) => (
              <div
                key={qEn}
                className="bg-white p-7 border border-[#C0C8C7]/25 hover:border-[#003B38] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <Icon className="w-6 h-6 text-[#B12600] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-base font-bold text-[#002422]">
                      {isAr ? qAr : qEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#404847] mt-2 leading-relaxed">
                      {isAr ? aAr : aEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-white max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#C0C8C7]/30">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#FF4B1F] text-white flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#002422]">
                  {isAr
                    ? "هل لديك استفسار هندسي لم تجد إجابته هنا؟"
                    : "Have a technical question not covered above?"}
                </h4>
                <p className="text-xs text-[#404847] mt-0.5">
                  {isAr
                    ? "فريق خدمة المستثمرين متاح للرد على أي متطلبات فنية أو تنظيمية فوراً."
                    : "Our investor advisory desk is available immediately for technical or regulatory inquiries."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openConsultation}
              className="px-6 py-2.5 bg-[#002422] text-white text-xs font-bold rounded-md border border-[#003B38] hover:bg-[#FF4B1F] hover:border-[#FF4B1F] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isAr ? "طلب اتصال فوري" : "Request Immediate Call"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
