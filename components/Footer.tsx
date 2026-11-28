"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { BuildxLogo, BuildxWordmark } from "./BuildxLogo";
import { useLanguage } from "./LanguageProvider";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Buildex/61571817691162/?mibextid=ZbWKwL",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=201000856150&text&type=phone_number&app_absent=0",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.11c-.24.68-1.4 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.24.6.84 2.09.91 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.79.84 2.1 1 .3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/buildex22",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/buildex.egy?igsh=MTk3bGZoNnFha2xwcQ%3D%3D",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    name: "Snapchat",
    href: "https://www.snapchat.com/@infobuildex?share_id=6c0LMh0VmBg&locale=ar-EG",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5c2.97 0 5.25 2.13 5.25 5.42 0 .64-.08 1.26-.15 1.77.31.14.66.22.99.22.42 0 .79-.17 1.07-.34.16-.1.36-.12.53-.03.28.14.43.47.34.77-.12.39-.54.68-1.13.91-.37.14-.62.35-.73.63-.08.2.01.44.17.64.86 1.06 2.09 1.79 3.07 2.02.31.07.53.34.53.65 0 .45-.45.77-.95.88-.59.13-1.19.22-1.69.43-.28.12-.41.36-.48.66-.11.46-.36.73-.79.73-.25 0-.55-.08-.89-.15-.41-.09-.86-.18-1.35-.18-.65 0-1.22.24-1.85.64-.73.46-1.46.92-2.55.92s-1.82-.46-2.55-.92c-.63-.4-1.2-.64-1.85-.64-.49 0-.94.09-1.35.18-.34.07-.64.15-.89.15-.43 0-.68-.27-.79-.73-.07-.3-.2-.54-.48-.66-.5-.21-1.1-.3-1.69-.43-.5-.11-.95-.43-.95-.88 0-.31.22-.58.53-.65.98-.23 2.21-.96 3.07-2.02.16-.2.25-.44.17-.64-.11-.28-.36-.49-.73-.63-.59-.23-1.01-.52-1.13-.91-.09-.3.06-.63.34-.77.17-.09.37-.07.53.03.28.17.65.34 1.07.34.33 0 .68-.08.99-.22-.07-.51-.15-1.13-.15-1.77C6.75 4.63 9.03 2.5 12 2.5z" />
      </svg>
    ),
  },
];

export function Footer() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#092F2D] text-white pt-16 pb-8 border-t border-white/10" id="footer">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Col 1: Logo & Vision */}
          <div className="lg:col-span-4 space-y-5">
            <BuildxLogo variant="light" />
            <p className="text-[#9ED0CB]/90 text-sm leading-relaxed max-w-sm">
              {isAr
                ? "بيلدكس هي شركة مقاولات عامة واستثمار عقاري تعمل منذ أكثر من أربعة أعوام بالسوق المصري. من قلب القاهرة الجديدة نؤمن بأن كل مساحة تستحق تصميماً يعكس شخصية مستخدميها."
                : "buildex is a general contracting and real estate investment company operating in the Egyptian market for over four years. From the heart of New Cairo, we believe every space deserves a design that reflects its users' identity."}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="w-9 h-9 rounded-md bg-[#153937] hover:bg-[#FF4B1F] text-[#9ED0CB] hover:text-white flex items-center justify-center border border-white/10 transition-colors"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide border-s-2 border-[#FF4B1F] ps-3">
              {isAr ? "روابط سريعة" : "Quick Links"}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9ED0CB]/85">
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/">
                  {isAr ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/#why-us">
                  {isAr ? "من نحن" : "About Us"}
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/services">
                  {isAr ? "خدماتنا" : "Services"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#FF4B1F] transition-colors"
                  href="/projects/verdi-tower"
                >
                  {isAr ? "مشاريعنا" : "Projects"}
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/#methodology">
                  {isAr ? "منهجيتنا" : "Methodology"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide border-s-2 border-[#FF4B1F] ps-3">
              {isAr ? "خدماتنا" : "Our Services"}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9ED0CB]/85">
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/services">
                  {isAr ? "المقاولات العامة" : "General Contracting"}
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/services">
                  {isAr ? "التشطيبات والتصميم الداخلي" : "Interior Design & Fit-Out"}
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/services">
                  {isAr ? "إدارة المشروعات" : "Project Management"}
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#FF4B1F] transition-colors" href="/services">
                  {isAr ? "التطوير العقاري" : "Real Estate Development"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide border-s-2 border-[#FF4B1F] ps-3">
              {isAr ? "تواصل معنا" : "Contact Us"}
            </h4>
            <ul className="space-y-3 text-sm text-[#9ED0CB]/85">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF4B1F] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {isAr
                    ? "التجمع الخامس، ميدان المنيفة 157، حي الأندلس"
                    : "Fifth Settlement, Al-Moneefa Sq. 157, Al-Andalus"}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF4B1F] shrink-0" />
                <a
                  href="mailto:info@buildex.net"
                  className="font-latin text-xs hover:text-white transition-colors"
                >
                  info@buildex.net
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF4B1F] shrink-0" />
                <a
                  href="tel:+201000856150"
                  className="font-latin text-xs hover:text-white transition-colors"
                  dir="ltr"
                >
                  +201000856150
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide border-s-2 border-[#FF4B1F] ps-3">
              {isAr ? "النشرة البريدية" : "Newsletter"}
            </h4>
            <p className="text-[#9ED0CB]/85 text-xs leading-relaxed">
              {isAr
                ? "اشترك لتصلك أحدث المستجدات حول مشاريعنا وفرص الاستثمار والتطوير العقاري."
                : "Subscribe to receive our latest engineering insights, project updates, and investment opportunities."}
            </p>
            {subscribed ? (
              <p className="text-xs text-[#FFDAD2] font-semibold bg-[#153937] p-3">
                {isAr
                  ? "تم تسجيل اشتراكك في النشرة البريدية بنجاح."
                  : "You have successfully subscribed to our newsletter."}
              </p>
            ) : (
              <form
                className="space-y-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
              >
                <div className="flex items-center">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isAr ? "البريد الإلكتروني" : "Email address"}
                    className="w-full bg-[#153937] text-white placeholder:text-[#74A5A1] text-xs px-3 py-2.5 border border-[#707977]/40 focus:outline-none focus:border-[#FF4B1F]"
                  />
                  <button
                    type="submit"
                    aria-label={isAr ? "إرسال" : "Subscribe"}
                    className="bg-[#FF4B1F] hover:bg-[#E03F16] text-white px-3.5 py-2.5 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-[#74A5A1] gap-4">
          <p className="font-latin flex items-center gap-1.5" dir="ltr">
            <span>2026 ©</span>
            <BuildxWordmark variant="light" className="text-sm" />
            <span>Engineering &amp; Construction. All rights reserved.</span>
          </p>
          <div className="flex items-center gap-5">
            <Link className="hover:text-white transition-colors" href="/consultation">
              {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
            </Link>
            <span className="opacity-30">|</span>
            <Link className="hover:text-white transition-colors" href="/consultation">
              {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
