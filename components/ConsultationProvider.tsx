"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { X, ShieldCheck, Lock, FileText, Download, CheckCircle2 } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { BuildxWordmark } from "./BuildxLogo";

interface ConsultationContextValue {
  openConsultation: () => void;
  openBrochure: (projectTitle?: string) => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function useConsultationModals() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultationModals must be used inside ConsultationProvider");
  }
  return ctx;
}

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [brochureProject, setBrochureProject] = useState("برج فيردي للأعمال");
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const [brochureSubmitted, setBrochureSubmitted] = useState(false);

  const openConsultation = useCallback(() => {
    setConsultationSubmitted(false);
    setConsultationOpen(true);
  }, []);

  const openBrochure = useCallback((projectTitle?: string) => {
    if (projectTitle) setBrochureProject(projectTitle);
    setBrochureSubmitted(false);
    setBrochureOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConsultationOpen(false);
        setBrochureOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = consultationOpen || brochureOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [consultationOpen, brochureOpen]);

  return (
    <ConsultationContext.Provider value={{ openConsultation, openBrochure }}>
      {children}

      {/* Consultation Booking Modal */}
      {consultationOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#002422]/75 backdrop-blur-md p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConsultationOpen(false);
          }}
        >
          <div className="relative w-full max-w-2xl bg-white shadow-2xl border border-[#C0C8C7]/40 my-auto overflow-hidden">
            <div className="w-full h-1.5 bg-[#FF4B1F]" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#E5E9E3] pb-4 mb-6">
                <div>
                  <span className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
                    <span>
                      {isAr ? "استشارة فنية وتنفيذية —" : "TECHNICAL CONSULTANCY —"}
                    </span>
                    <BuildxWordmark className="text-xs" />
                  </span>
                  <h3 className="text-2xl text-[#002422] font-bold">
                    {isAr
                      ? "طلب استشارة هندسية واستثمارية"
                      : "Request an Engineering & Investment Consultation"}
                  </h3>
                  <p className="text-sm text-[#404847] mt-1 leading-relaxed">
                    {isAr
                      ? "فريقنا الهندسي والاستشاري مستعد لدراسة مشروعكم وتقديم التوجيه الفني المتكامل وحسابات الجدوى الإنشائية."
                      : "Our senior engineering team is ready to review your plans and deliver integrated technical guidance and structural feasibility."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConsultationOpen(false)}
                  aria-label={isAr ? "إغلاق" : "Close"}
                  className="w-9 h-9 flex items-center justify-center bg-[#EBEFE9] hover:bg-[#DFE4DE] text-[#181D19] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {consultationSubmitted ? (
                <div className="p-6 bg-[#002321] text-white flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#FFDAD2] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-base">
                      {isAr
                        ? "تم استلام طلبكم بنجاح!"
                        : "Your request has been received!"}
                    </h4>
                    <p className="text-sm text-[#7FA3A0] mt-1 leading-relaxed">
                      {isAr
                        ? "سيتواصل معكم أحد كبار مهندسينا خلال 24 ساعة عمل لتأكيد موعد الجلسة الهندسية وتجهيز اتفاقية السرية (NDA)."
                        : "A senior project engineer will contact you within 24 business hours to confirm your technical session and prepare your NDA."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setConsultationOpen(false)}
                      className="mt-4 px-5 py-2 bg-[#FF4B1F] text-white text-xs font-bold hover:bg-[#E03F16] transition-colors cursor-pointer"
                    >
                      {isAr ? "إغلاق النافذة" : "Close"}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setConsultationSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#002422] mb-1.5">
                        {isAr
                          ? "الاسم الكامل / ممثل الشركة *"
                          : "Full Name / Company Representative *"}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={isAr ? "م. أحمد المنصوري" : "Eng. Ahmed El-Mansoury"}
                        className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#002422] mb-1.5">
                        {isAr ? "البريد الإلكتروني الرسمي *" : "Official Email *"}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#002422] mb-1.5">
                        {isAr ? "رقم الهاتف / واتساب *" : "Phone / WhatsApp *"}
                      </label>
                      <input
                        type="tel"
                        dir="ltr"
                        required
                        placeholder="+20 100 000 0000"
                        className={`w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors ${
                          isAr ? "text-right" : "text-left"
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#002422] mb-1.5">
                        {isAr ? "نوع المشروع المستهدف *" : "Target Project Type *"}
                      </label>
                      <select className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors">
                        <option value="commercial">
                          {isAr
                            ? "مباني إدارية وتجارية متكاملة"
                            : "Commercial & Administrative Towers"}
                        </option>
                        <option value="residential">
                          {isAr
                            ? "مجمع سكني أو كمبوند متكامل"
                            : "Integrated Residential Compound"}
                        </option>
                        <option value="villas">
                          {isAr
                            ? "مجمع فلل أو قصر خاص (High-End)"
                            : "Luxury Villas & Private Estates"}
                        </option>
                        <option value="consulting">
                          {isAr
                            ? "استشارات وتطوير عقاري وإنشائي"
                            : "Real Estate & Structural Advisory"}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#002422] mb-1.5">
                        {isAr
                          ? "المساحة البنائية التقديرية (م²)"
                          : "Estimated Built-Up Area (m²)"}
                      </label>
                      <input
                        type="text"
                        placeholder={isAr ? "مثال: 15,000 م²" : "e.g., 15,000 m²"}
                        className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#002422] mb-1.5">
                        {isAr
                          ? "الميزانية أو الإطار الزمني المستهدف"
                          : "Target Budget / Timeline"}
                      </label>
                      <input
                        type="text"
                        placeholder={isAr ? "مثال: Q4 2026" : "e.g., Q4 2026"}
                        className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#002422] mb-1.5">
                      {isAr
                        ? "تفاصيل أو متطلبات هندسية إضافية"
                        : "Additional Engineering Requirements"}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={
                        isAr
                          ? "صف بإيجاز طبيعة التحدي الإنشائي أو نطاق الأعمال المأمول..."
                          : "Briefly describe your structural scope or project objectives..."
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 h-12 bg-[#FF4B1F] text-white text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-all duration-300 shadow-md cursor-pointer"
                    >
                      <ShieldCheck className="w-5 h-5" />
                      <span>
                        {isAr
                          ? "تأكيد طلب الاستشارة الهندسية"
                          : "Confirm Engineering Consultation"}
                      </span>
                    </button>
                    <div className="flex items-center justify-center gap-1.5 mt-2.5 text-xs text-[#404847]">
                      <Lock className="w-3.5 h-3.5 text-[#B12600]" />
                      <span>
                        {isAr
                          ? "سيتم التواصل بسرية تامة من خلال أحد كبار مهندسينا خلال 24 ساعة عمل."
                          : "Confidential follow-up by a senior engineer within 24 business hours."}
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Brochure Modal */}
      {brochureOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#002422]/75 backdrop-blur-md p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBrochureOpen(false);
          }}
        >
          <div className="relative w-full max-w-xl bg-white shadow-2xl border border-[#C0C8C7]/40 my-auto overflow-hidden">
            <div className="w-full h-1.5 bg-[#B12600]" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#E5E9E3] pb-4 mb-5">
                <div>
                  <span className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-widest block mb-1">
                    {isAr
                      ? "وثيقة هندسية معتمدة — SPECIFICATION SHEET"
                      : "CERTIFIED DOCUMENT — SPECIFICATION SHEET"}
                  </span>
                  <h3 className="text-xl text-[#002422] font-bold leading-tight">
                    {isAr
                      ? "تحميل الكتيب الفني والمواصفات المعمارية"
                      : "Download Technical Brochure & Specifications"}
                  </h3>
                  <p className="text-sm text-[#404847] mt-1">
                    {brochureProject} (buildex Portfolio &amp; Specs PDF)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBrochureOpen(false)}
                  aria-label={isAr ? "إغلاق" : "Close"}
                  className="w-9 h-9 flex items-center justify-center bg-[#EBEFE9] hover:bg-[#DFE4DE] text-[#181D19] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 bg-[#F0F5EF] border border-[#C0C8C7]/40 mb-5 flex items-center gap-4">
                <div className="w-12 h-14 bg-[#B12600] text-white flex flex-col items-center justify-center font-bold text-xs shrink-0">
                  <FileText className="w-5 h-5" />
                  <span className="text-[9px] font-latin mt-0.5">PDF</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-bold text-[#002422]">
                      {isAr
                        ? "كتيب المواصفات والرسومات التنفيذية"
                        : "Technical Specs & Execution Drawings"}
                    </h5>
                    <span className="text-xs font-latin text-[#B12600] font-bold">
                      14.8 MB
                    </span>
                  </div>
                  <p className="text-xs text-[#404847] mt-1">
                    {isAr
                      ? "يشمل: المخططات المعمارية، اختبارات خرسانة C50، كفاءة الطاقة LEED، وجداول كميات BMS."
                      : "Includes: Architectural plans, C50 concrete tests, LEED energy metrics, and BMS BoQ."}
                  </p>
                </div>
              </div>

              {brochureSubmitted ? (
                <div className="p-5 bg-[#002321] text-white flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FFDAD2] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">
                      {isAr
                        ? "تم تجهيز الكتيب الفني بنجاح!"
                        : "Technical brochure ready!"}
                    </h4>
                    <p className="text-xs text-[#7FA3A0] mt-1">
                      {isAr
                        ? "تم إرسال نسخة فائقة الدقة إلى بريدكم الإلكتروني، كما يمكنكم متابعة أحدث المواصفات عبر فريقنا الهندسي."
                        : "A high-resolution copy has been sent to your email address."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setBrochureOpen(false)}
                      className="mt-3 px-4 py-1.5 bg-[#FF4B1F] text-white text-xs font-bold cursor-pointer"
                    >
                      {isAr ? "تم" : "Done"}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBrochureSubmitted(true);
                  }}
                >
                  <div>
                    <label className="block text-xs font-bold text-[#002422] mb-1">
                      {isAr ? "الاسم الكامل *" : "Full Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isAr ? "الاسم الكريم" : "Your full name"}
                      className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#002422] mb-1">
                      {isAr ? "البريد الإلكتروني للتحميل *" : "Download Email *"}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#002422] mb-1">
                      {isAr ? "جهة العمل / المسمى الوظيفي" : "Organization / Job Title"}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        isAr
                          ? "مثال: مهندس استشاري / مطور عقاري"
                          : "e.g., Consultant Engineer / Real Estate Developer"
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F0F5EF] border border-[#C0C8C7]/50 text-[#181D19] text-sm focus:border-[#FF4B1F] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 h-12 bg-[#FF4B1F] text-white text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-all duration-300 shadow-md cursor-pointer"
                    >
                      <Download className="w-5 h-5" />
                      <span>
                        {isAr
                          ? "تحميل الملف الهندسي الآن (PDF 14.8 MB)"
                          : "Download Technical PDF Now (14.8 MB)"}
                      </span>
                    </button>
                    <div className="flex items-center justify-center gap-1.5 mt-2.5 text-xs text-[#404847]">
                      <ShieldCheck className="w-4 h-4 text-[#002422]" />
                      <span>
                        {isAr
                          ? "نسخة رسمية مصرح بها للمطورين والاستشاريين المعتمدين."
                          : "Official release authorized for developers and certified consultants."}
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </ConsultationContext.Provider>
  );
}
