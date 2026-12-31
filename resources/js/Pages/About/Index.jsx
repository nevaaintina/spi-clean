import React, { useState, useEffect, useRef } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import VisionMission from "./VisionMission";
import Management from "./Management";
import OurCustomers from "./OurCustomers";

// Komponen Counter Angka Otomatis (Algoritma disamakan dengan Home: requestAnimationFrame & berputar ulang saat di-scroll)
function CounterNumber({ value }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  const numericTarget = parseInt(String(value).replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = String(value).replace(/[0-9]/g, "");

  useEffect(() => {
    let animationFrameId;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCount(0);
          let startTime;
          const duration = 2500;

          const updateCount = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const currentCount = Math.min(Math.floor((progress / duration) * numericTarget), numericTarget);

            setCount(currentCount);

            if (progress < duration) {
              animationFrameId = requestAnimationFrame(updateCount);
            }
          };

          animationFrameId = requestAnimationFrame(updateCount);
        } else {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
          }
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [numericTarget]);

  return (
    <span ref={elementRef} translate="no" className="notranslate">
      {count}
      {suffix}
    </span>
  );
}

// Komponen Pembantu Animasi Scroll Masuk (Durasi 2000ms - Sangat Lembut & Tenang)
function Reveal({ children, className = "", delay = 0, direction = "up" }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const getDirectionClasses = () => {
    if (direction === "left") {
      return isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10 sm:-translate-x-20";
    }
    if (direction === "right") {
      return isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10 sm:translate-x-20";
    }
    if (direction === "scale") {
      return isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90";
    }
    // Default up
    return isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 sm:translate-y-20";
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[2000ms] ease-[cubic-bezier(0.12,1,0.2,1)] ${getDirectionClasses()} ${className}`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Inline SVG Icons                                                   */
/* ------------------------------------------------------------------ */

const IconAward = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <circle cx="12" cy="9" r="5.5" />
    <path d="m8.5 13.5-1.6 6.5L12 17l5.1 3-1.6-6.5" />
  </svg>
);

const IconMap = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M9 4 3.5 6.2v13.3L9 17l6 2.5 5.5-2.2V3.9L15 6.5 9 4Z" />
    <path d="M9 4v13M15 6.5V19.5" />
  </svg>
);

const IconCalendar = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
  </svg>
);

const IconUsers = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <circle cx="8.5" cy="8" r="2.8" />
    <circle cx="16" cy="9" r="2.2" />
    <path d="M3 19c.6-3 2.7-4.6 5.5-4.6S13.4 16 14 19" />
    <path d="M14.5 14.6c2.3.1 4 1.6 4.5 4.4" />
  </svg>
);

const IconCheckBadge = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const IconBuilding = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <rect x="4" y="3" width="16" height="18" rx="1" />
    <path d="M8 7h1.5M8 11h1.5M8 15h1.5M14.5 7H16M14.5 11H16M14.5 15H16M9 21v-4h6v4" />
  </svg>
);

const IconIndustry = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M3 20V10l5 3.5V10l5 3.5V10l5 3.5V20H3Z" />
    <path d="M3 20h18" />
  </svg>
);

const IconFocus = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
  </svg>
);

const IconPerseverance = (props) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Tanjakan / Segitiga */}
    <path d="M5 88 L95 88 L95 50 Z" />

    {/* Kepala pekerja */}
    <circle cx="29" cy="27" r="7" />

    {/* Badan & Tangan pekerja mendorong roda gigi */}
    <path d="M18 65 L23 42 L48 39" />
    <path d="M23 49 L48 45" />
    <path d="M18 65 L35 68 L30 78" />
    <path d="M18 65 L10 85" />
    <path d="M27 67 L19 82" />

    {/* Roda gigi (Gear) besar di atas tanjakan */}
    <circle cx="69" cy="36" r="10.5" />
    <path d="M69 12 L65 12 L64 17 A19 19 0 0 0 58 20 L53 17 L50 20 L53 25 A19 19 0 0 0 50 31 L45 32 L45 36 L45 40 L50 41 A19 19 0 0 0 53 47 L50 52 L53 55 L58 52 A19 19 0 0 0 64 55 L65 60 L69 60 L73 60 L74 55 A19 19 0 0 0 80 52 L85 55 L88 52 L85 47 A19 19 0 0 0 88 41 L93 40 L93 36 L93 32 L88 31 A19 19 0 0 0 85 25 L88 20 L85 17 L80 20 A19 19 0 0 0 74 17 L73 12 Z" />
  </svg>
);

const IconResponsibility = (props) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="4.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Dokumen (berlipat sudut kanan atas) */}
    <path d="M27 21 V15 C27 12 29 10 32 10 H58 L70 22 V57" />
    <path d="M58 10 V22 H70" />
    <path d="M27 42 V52" />

    {/* Dua garis teks di dalam dokumen */}
    <path d="M51 34 H62" />
    <path d="M48 42 H62" />

    {/* Lingkaran centang di sisi kiri dokumen */}
    <circle cx="33" cy="31" r="13.5" fill="none" />
    <path d="M28 31.5 L31.5 35 L39 27.5" />

    {/* Tangan terbuka yang menopang dokumen */}
    <path d="M54 64 H41 C37 64 36 56 41 56 H52 C55 53 60 52 64 55 L75 66" />
    <path d="M39 62 L27 50 C23 46 16 52 20 56 L36 73 C39 76 42 77 46 77 H58 C60 77 62 78 64 80" />

    {/* Manset lengan (kanan bawah) */}
    <rect
      x="61"
      y="70"
      width="23"
      height="13"
      rx="2.5"
      transform="rotate(-45 72.5 76.5)"
    />
  </svg>
);

const IconPin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M12 21s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z" />
    <circle cx="12" cy="9" r="2.4" />
  </svg>
);

const IconShieldSafety = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6L12 3Z" />
  </svg>
);

const IconTrend = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M3 17 9.5 10.5 13.5 14.5 21 6" />
    <path d="M15 6h6v6" />
  </svg>
);

const IconTarget2 = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const IconEye = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </svg>
);

const IconPlay = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const IconArrow = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const IconDownload = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

function OrganizationCard({ children, className = "" }) {
  return (
    <div className={`absolute bg-white border border-slate-200 rounded-xl shadow-sm flex items-center justify-center p-2 text-center transition-all hover:border-[#FFC107] hover:shadow-md ${className}`}>
      <span className="text-[11px] font-extrabold text-[#0F2B5C] leading-tight">{children}</span>
    </div>
  );
}

export default function Index({
  companyHistories = [],
  milestones = [],
  managementTeam = [],
  customers = [],
  totalVisitors = 0,
  companyProfileFile = null,
}) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isProfilePdfOpen, setIsProfilePdfOpen] = useState(false);
  const [selectedHistoryIndex, setSelectedHistoryIndex] = useState(null);
  const [historyCamera, setHistoryCamera] = useState({ x: 0, y: 0, scale: 1 });
  const [historyViewportHeight, setHistoryViewportHeight] = useState(null);
  const historyViewportRef = useRef(null);
  const historyItemRefs = useRef([]);
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);

  // Normalisasi URL file PDF Company Profile dari dashboard admin
  const rawProfileFileUrl =
    typeof companyProfileFile === "string"
      ? companyProfileFile
      : companyProfileFile?.file_path || companyProfileFile?.url || "";
  const profileFileUrl = rawProfileFileUrl
    ? rawProfileFileUrl.startsWith("http") || rawProfileFileUrl.startsWith("/")
      ? rawProfileFileUrl
      : `/${rawProfileFileUrl}`
    : "";

  useEffect(() => {
    const timer = setTimeout(() => setIsHeroLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleResetHistoryZoom = () => {
    setSelectedHistoryIndex(null);
    setHistoryCamera({ x: 0, y: 0, scale: 1 });
    setHistoryViewportHeight(null);
  };

  const handleFlyToHistory = (index, e) => {
    if (e) e.stopPropagation();

    if (selectedHistoryIndex === index) {
      handleResetHistoryZoom();
      return;
    }

    const viewportEl = historyViewportRef.current;
    const targetEl = historyItemRefs.current[index];
    if (!viewportEl || !targetEl) return;

    const cardBoxEl = targetEl.querySelector("[data-history-card]") || targetEl;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const zoomScale = isMobile ? 1.2 : 1.45;

    const viewportW = viewportEl.clientWidth;
    const cardW = cardBoxEl.offsetWidth;
    const cardH = cardBoxEl.offsetHeight;

    // Posisi kartu relatif terhadap viewport (sebelum transform)
    const cardLeft = targetEl.offsetLeft + cardBoxEl.offsetLeft;
    const cardTop = targetEl.offsetTop + cardBoxEl.offsetTop;

    const verticalPadding = isMobile ? 48 : 64;
    const targetViewportH = Math.ceil(cardH * zoomScale + verticalPadding * 2);

    const cardCenterX = cardLeft + cardW / 2;
    const cardCenterY = cardTop + cardH / 2;

    const translateX = viewportW / 2 - cardCenterX * zoomScale;
    const translateY = targetViewportH / 2 - cardCenterY * zoomScale;

    setSelectedHistoryIndex(index);
    setHistoryViewportHeight(targetViewportH);
    setHistoryCamera({
      x: translateX,
      y: translateY,
      scale: zoomScale,
    });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedHistoryIndex !== null) {
          handleResetHistoryZoom();
        }
        if (isProfilePdfOpen) {
          setIsProfilePdfOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedHistoryIndex, isProfilePdfOpen]);

  // --- HITUNG TAHUN PENGALAMAN SECARA OTOMATIS & REAL-TIME (LAHIR SPI: 15 APRIL 2022) ---
  const today = new Date();
  const foundingYear = 2022;
  const foundingMonth = 3; // April (0 = Januari, 1 = Februari, 2 = Maret, 3 = April)
  const foundingDay = 15;

  let yearsDiff = today.getFullYear() - foundingYear;
  if (
    today.getMonth() < foundingMonth ||
    (today.getMonth() === foundingMonth && today.getDate() < foundingDay)
  ) {
    yearsDiff -= 1;
  }
  const calculatedExperienceYears = Math.max(1, yearsDiff);

  const whoWeAreStats = [
    { icon: IconCheckBadge, value: "100%", label: "Dukungan Teknis" },
    { icon: IconCalendar, value: `${calculatedExperienceYears}+`, label: "Tahun Pengalaman" },
    { icon: IconMap, value: `${totalVisitors}+`, label: "Jangkauan Digital" },
    { icon: IconAward, value: "100%", label: "Layanan Terpercaya" },
  ];

  const companyProfile = [
    { icon: IconBuilding, label: "Company Name", value: "PT Servistama Pro Indonesia" },
    { icon: IconCalendar, label: "Established", value: "2022" },
    { icon: IconIndustry, label: "Industry", value: "Heavy Equipment Support & Services" },
    { icon: IconFocus, label: "Business Focus", value: "Service, Maintenance, Warranty, Spare Parts, & Support" },
    { icon: IconAward, label: "Authorized Partner", value: "XCMG (Xuzhou Construction Machinery Group)" },
    { icon: IconMap, label: "Coverage Area", value: "Nationwide - Indonesia" },
    { icon: IconPin, label: "Head Office", value: "Tangerang, Banten, Indonesia" },
  ];

  const cultureItems = [
    { icon: IconShieldSafety, title: "Safety First", desc: "Mengutamakan keselamatan kerja sebagai fondasi utama operasional servis pertambangan." },
    { icon: IconCheckBadge, title: "Integrity & Honesty", desc: "Menjunjung kejujuran dan integritas sebagai bentuk tanggung jawab penuh kepada klien." },
    { icon: IconTarget2, title: "Customer Centric", desc: "Membangun layanan berbasis konsumen yang berfokus pada kebutuhan spesifik pelanggan." },
    { icon: IconTrend, title: "Continuous Improvement", desc: "Meningkatkan kualitas pelayanan secara berkesinambungan demi hasil terbaik di Indonesia." },
    { icon: IconPerseverance, title: "Perseverance", desc: "Tekun dan tangguh menghadapi tantangan serta rintangan di medan pertambangan." },
    { icon: IconUsers, title: "Respect & Open-Minded", desc: "Menghormati proses terarah dan terbuka menerima masukan klien demi evaluasi bersama." },
  ];

  const governancePrinciples = [
    { icon: IconEye, title: "Transparency", desc: "Menjamin keterbukaan informasi teknis, biaya dan ketersediaan suku cadang secara jujur kepada klien." },
    { icon: IconCheckBadge, title: "Accountability", desc: "Menjaga integritas dan tanggung jawab penuh atas keselamatan kerja (Safety First) serta keandalan servis di lapangan." },
    { icon: IconResponsibility, title: "Responsibility", desc: "Tangguh dan konsisten menjaga standar operasional tinggi demi menjawab tantangan medan pertambangan." },
    { icon: IconUsers, title: "Fairness", desc: "Menghormati dan memperlakukan seluruh klien, mitra serta tenaga ahli secara adil, profesional dan terbuka." },
  ];

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, []);

  return (
    <>
      <Head title="About Us - PT Servistama Pro Indonesia" />
      <Navbar />

     {/* ============================== HERO (1 LAYAR FULL) ============================== */}
      <section
        className="relative flex h-screen min-h-[550px] w-full items-center overflow-hidden"
        style={{  
          backgroundImage: `linear-gradient(90deg, rgba(11,34,65,0.48) 0%, rgba(11,34,65,0.22) 55%, rgba(11,34,65,0.05) 100%), url('/images/about-hero.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-center max-w-2xl">
            
            <span 
              className={`mb-2 sm:mb-4 inline-flex items-center gap-3 w-fit text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107] drop-shadow-xs transition-all duration-[1800ms] ease-[cubic-bezier(0.12,1,0.2,1)] ${
                isHeroLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
              }`}
            >
              <span className="h-[1.5px] w-8 bg-[#FFC107]"></span>
              About Us
            </span>

            <h1 
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.15] text-white drop-shadow-sm transition-all duration-[1900ms] delay-300 ease-[cubic-bezier(0.12,1,0.2,1)] ${
                isHeroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              Building Trust Through{" "}
              <span className="text-[#FFC107]">Professional Heavy Equipment Services</span>
            </h1>

            <p 
              className={`mt-3 sm:mt-5 text-xs sm:text-sm md:text-base leading-relaxed text-white/95 font-normal drop-shadow-xs transition-all duration-[2000ms] delay-500 ease-[cubic-bezier(0.12,1,0.2,1)] ${
                isHeroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              PT Servistama Pro Indonesia is committed to delivering reliable, innovative and high-quality heavy equipment services to support Indonesia's industrial growth.
            </p> 

            <div 
              className={`mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4 transition-all duration-[2000ms] delay-700 ease-[cubic-bezier(0.12,1,0.2,1)] ${
                isHeroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              {profileFileUrl ? (
                <a
                  href={profileFileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#FFC107] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#0B1220] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#e6ac00] hover:shadow-lg cursor-pointer"
                >
                  Company Profile
                  <IconArrow className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsProfilePdfOpen(true)}
                  className="group inline-flex items-center gap-2 rounded-md bg-[#FFC107] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#0B1220] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#e6ac00] hover:shadow-lg cursor-pointer"
                >
                  Company Profile
                  <IconArrow className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              )}
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-md border border-white/60 bg-white/10 backdrop-blur-xs px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-all duration-500 hover:-translate-y-0.5 hover:border-white hover:bg-white/20"
              >
                Our Services
                <IconArrow className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ============================== WHY CHOOSE US ============================== */}
      <div id="why-choose-us" className="scroll-mt-24">
        <section className="bg-white py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8">
            
            <Reveal direction="left">
              <div className="relative group">
                <img
                  src="/images/we-are.png"
                  alt="SPI Engineer"
                  className="w-full rounded-xl sm:rounded-2xl object-cover shadow-xl transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </Reveal>

            <Reveal direction="right">
              <div>
                <span className="mb-2 sm:mb-3 inline-block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107]">
                  Who We Are
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-[#0F2B5C]">
                  Trusted Heavy Equipment Service Company
                </h2>
                <p className="mt-3 sm:mt-4 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed text-[#64748B] whitespace-pre-line">
                  Sebagai Dealer Servis Resmi Mesin Pertambangan XCMG di Indonesia sejak tahun 2022, PT Servistama Pro Indonesia mengedepankan 
                  kompetensi inti di bidang alat berat untuk membangun keandalan dan kepercayaan pelanggan. Kami menghadirkan dukungan produk yang komprehensif, 
                  layanan purnajual prima serta komitmen penuh dalam menjaga kinerja operasional dan keberlanjutan industri Anda.
                </p>
                
                <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-4">
                  {whoWeAreStats.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <div key={i} className="transition-transform duration-500 hover:-translate-y-1">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[#FFC107]" />
                        <p className="mt-1.5 sm:mt-2 text-lg sm:text-xl md:text-2xl font-extrabold text-[#0F2B5C]">
                          <CounterNumber value={s.value} />
                        </p>
                        <p className="text-[10px] sm:text-xs text-[#64748B]">{s.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

          </div>
        </section>
      </div>

      {/* ============================== COMPANY PROFILE ============================== */}
      <section id="company-profile" className="relative overflow-hidden py-12 sm:pt-8 sm:pb-16 md:pt-10 md:pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/com-profile.jpg" 
            alt="Mining Heavy Equipment Background" 
            className="h-full w-full object-cover"
            style={{ objectPosition: 'center 45%' }}
          />
          <div className="absolute inset-0 bg-[#0F2B5C]/65"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="mb-4 sm:mb-6">
              <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107]">
                Company Profile
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companyProfile.map((row, i) => {
              const Icon = row.icon;
              return (
                <Reveal key={i} delay={i * 200} direction="up">
                  <div
                    className="group flex items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-lg transition-all duration-700 hover:-translate-y-1.5 hover:border-[#FFC107] hover:shadow-2xl"
                  >
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#0F2B5C]/5 text-[#0F2B5C] transition-all duration-500 group-hover:bg-[#FFC107] group-hover:text-[#0F2B5C]">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#64748B] transition-colors group-hover:text-[#0F2B5C]">
                        {row.label}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#0F2B5C] truncate">
                        {row.value}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

  {/* ============================== COMPANY HISTORY ============================== */}
      <section className="relative bg-gradient-to-b from-[#F8FAFC] via-white to-[#F1F5F9]/60 py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="mb-3 sm:mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-3 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107]">
                <span className="h-[2px] w-8 bg-[#FFC107]" />
                Company History
              </span>

              {selectedHistoryIndex !== null && (
                <button
                  type="button"
                  onClick={handleResetHistoryZoom}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2B5C] px-3 py-1.5 text-[10px] sm:text-xs font-bold text-white shadow-md transition-all hover:bg-[#1E3A8A] hover:text-[#FFC107] active:scale-95 cursor-pointer"
                >
                  Reset View
                </button>
              )}
            </div>
          </Reveal>

          {/* Viewport Panggung Kamera FlyTo Zoom In / Zoom Out */}
          <div
            ref={historyViewportRef}
            onClick={() => {
              if (selectedHistoryIndex !== null) handleResetHistoryZoom();
            }}
            style={
              selectedHistoryIndex !== null && historyViewportHeight
                ? { height: `${historyViewportHeight}px` }
                : undefined
            }
            className={`relative mt-6 sm:mt-10 rounded-2xl transition-all duration-700 ${
              selectedHistoryIndex !== null
                ? "overflow-hidden bg-[#0F2B5C]/[0.03] ring-1 ring-[#0F2B5C]/15 px-3 sm:px-6"
                : "overflow-visible py-2"
            }`}
          >
            {/* Kanvas Kamera yang Bergerak & Meluncur (FlyTo) ke Kartu yang Diklik */}
            <div
              style={{
                transform: `translate3d(${historyCamera.x}px, ${historyCamera.y}px, 0) scale(${historyCamera.scale})`,
                transformOrigin: "0 0",
              }}
              className="relative will-change-transform transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {/* Garis Timeline Utama di Bagian Bawah (Desktop) */}
              <div className="absolute left-0 right-0 bottom-5 hidden h-1.5 rounded-full bg-[#0F2B5C] lg:block" />

              <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-5 lg:gap-x-5 lg:items-end">
                {companyHistories.length === 0 ? (
                  <p className="text-center text-slate-400 text-xs col-span-full py-6">
                    Belum ada data company history.
                  </p>
                ) : (
                  companyHistories.map((item, i) => {
                    // Variasi ketinggian tiang vertikal berselang-seling seperti referensi
                    const poleHeights = [
                      "lg:h-16",
                      "lg:h-32",
                      "lg:h-12",
                      "lg:h-28",
                      "lg:h-20",
                    ];
                    const poleHeightClass = poleHeights[i % poleHeights.length];
                    const imgSrc = item.image_path || item.image || item.photo || item.thumbnail;
                    const isFocused = selectedHistoryIndex === i;
                    const isDimmed = selectedHistoryIndex !== null && !isFocused;

                    return (
                      <div
                        key={item.id || i}
                        ref={(el) => {
                          historyItemRefs.current[i] = el;
                        }}
                        className="relative"
                      >
                        <Reveal delay={i * 200} direction="up">
                          <div
                            onClick={(e) => handleFlyToHistory(i, e)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleFlyToHistory(i, e);
                              }
                            }}
                            title={isFocused ? "Klik lagi untuk zoom out" : "Klik untuk zoom ke tahun ini"}
                            className={`group relative flex cursor-pointer flex-col items-start lg:items-center transition-all duration-700 ${
                              isDimmed ? "opacity-30 blur-[1px] scale-95" : "opacity-100"
                            }`}
                          >
                            {/* Konten Tahun, Foto, & Deskripsi */}
                            <div
                              data-history-card
                              className={`w-full rounded-xl border bg-white/95 p-4 transition-all duration-700 ${
                                isFocused
                                  ? "border-2 border-[#FFC107] shadow-2xl shadow-[#0F2B5C]/25 ring-4 ring-[#FFC107]/25"
                                  : "border-[#E2E8F0]/90 shadow-xs group-hover:-translate-y-1.5 group-hover:border-[#FFC107] group-hover:shadow-xl group-hover:shadow-[#0F2B5C]/10"
                              }`}
                            >
                              {/* Tahun Besar & Tebal */}
                              <h3
                                className={`text-2xl sm:text-3xl font-black tracking-tight transition-colors duration-500 ${
                                  isFocused ? "text-[#E5A900]" : "text-[#0F2B5C] group-hover:text-[#E5A900]"
                                }`}
                              >
                                {item.year}
                              </h3>

                              {/* Garis Aksen Pendek */}
                              <div
                                className={`mt-1.5 mb-3 h-1 rounded-full bg-[#FFC107] transition-all duration-500 ${
                                  isFocused ? "w-14" : "w-8 group-hover:w-14"
                                }`}
                              />

                              {/* Slot Foto (Otomatis menampilkan gambar dari admin atau placeholder sementara) */}
                              <div className="mb-3 overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
                                {imgSrc ? (
                                  <img
                                    src={imgSrc.startsWith("http") || imgSrc.startsWith("/") ? imgSrc : `/${imgSrc}`}
                                    alt={String(item.year || "Company History")}
                                    className={`h-24 sm:h-28 w-full object-cover transition-transform duration-700 ${
                                      isFocused ? "scale-105" : "group-hover:scale-105"
                                    }`}
                                  />
                                ) : (
                                  <div className="flex h-24 sm:h-28 w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F2B5C]/5 to-[#FFC107]/10 text-[#64748B]">
                                    <svg
                                      className="h-6 w-6 text-[#0F2B5C]/30 mb-1"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      strokeWidth={1.5}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                      />
                                    </svg>
                                    <span className="text-[10px] font-semibold tracking-wide text-[#0F2B5C]/45">
                                      Milestone {item.year}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Teks Deskripsi / Title */}
                              <p
                                className={`text-[11px] sm:text-xs transition-colors duration-500 whitespace-pre-line leading-relaxed break-words ${
                                  isFocused ? "text-[#0F2B5C] font-medium" : "text-[#64748B] group-hover:text-[#0F2B5C]"
                                }`}
                              >
                                {item.title || item.description}
                              </p>
                            </div>

                            {/* Tiang Vertikal Penghubung ke Garis Timeline */}
                            <div
                              className={`hidden lg:block w-[2px] ${poleHeightClass} transition-colors duration-500 ${
                                isFocused ? "bg-[#FFC107]" : "bg-[#0F2B5C] group-hover:bg-[#FFC107]"
                              }`}
                            />

                            {/* Titik Pin / Ring Target di Atas Garis Timeline */}
                            <div
                              className={`hidden lg:flex relative z-10 h-10 w-10 items-center justify-center rounded-full border-2 bg-white shadow-sm transition-all duration-500 ${
                                isFocused
                                  ? "scale-125 border-[#FFC107] bg-[#FFC107]/20"
                                  : "border-[#0F2B5C] group-hover:scale-110 group-hover:border-[#FFC107] group-hover:bg-[#FFC107]/15"
                              }`}
                            >
                              <span
                                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold transition-colors duration-500 ${
                                  isFocused
                                    ? "bg-[#FFC107] text-[#0B1220]"
                                    : "bg-[#0F2B5C] text-white group-hover:bg-[#FFC107] group-hover:text-[#0B1220]"
                                }`}
                              >
                                {item.year ? String(item.year).slice(-2) : ""}
                              </span>
                            </div>
                          </div>
                        </Reveal>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== VISION MISSION ============================== */}
      <div id="vision-mission" className="scroll-mt-24">
        <Reveal direction="up">
          <VisionMission />
        </Reveal>
      </div>

      {/* ===================== MILESTONE / ORG STRUCTURE / MANAGEMENT ===================== */}
      <section className="bg-slate-50 py-12 sm:py-16 border-t border-slate-200 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <Reveal direction="up">
            <div className="text-center mb-6 sm:mb-10">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107]">
                Company Milestone
              </span>
              <h2 className="mt-1 text-lg sm:text-2xl font-black text-[#0F2B5C]">
                OUR JOURNEY & ACHIEVEMENTS
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12 sm:mb-20">
            {milestones.length === 0 ? (
              <p className="text-center text-slate-400 text-xs col-span-3 py-6">Belum ada data milestone.</p>
            ) : (
              milestones.map((m, i) => (
                <Reveal key={m.id} delay={i * 220} direction="up">
                  <div
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-5 shadow-sm transition-all duration-700 hover:-translate-y-1.5 hover:border-[#FFC107] hover:shadow-xl flex flex-col justify-between h-full"
                  >
                    <div>
                      {m.image_path ? (
                        <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
                          <img
                            src={`/${m.image_path}`}
                            alt={m.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3">
                            <span className="inline-block rounded-lg bg-[#0F2B5C]/90 backdrop-blur-sm px-3 py-1 text-xs font-extrabold text-[#FFC107] shadow">
                              {m.year}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-4">
                          <span className="inline-block rounded-lg bg-[#0F2B5C] px-3 py-1 text-xs font-extrabold text-[#FFC107] shadow">
                            {m.year}
                          </span>
                        </div>
                      )}
                      <h4 className="text-base font-extrabold text-[#0F2B5C]">
                        {m.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-xs leading-relaxed text-slate-600">
                        {m.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))
            )}
          </div>

          {/* ================= STRUKTUR ORGANISASI ================= */}
          <Reveal direction="scale">
            <section className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white py-10 sm:py-14 shadow-sm mb-12 sm:mb-16">
              {/* Garis Aksen Tipis di Paling Atas (Warna Navy SPI) */}
              <div className="absolute inset-x-0 top-0 h-1 bg-[#0F2B5C]" />

              <div className="w-full overflow-x-auto lg:overflow-hidden px-2 sm:px-4">
                {/* Wrapper tinggi disesuaikan dengan skala yang diperbesar agar utuh & tidak terpotong */}
                <div className="mx-auto w-[1380px] lg:w-full lg:h-[265px] xl:h-[300px] 2xl:h-[325px] flex lg:justify-center">
                  <div className="relative w-[1380px] min-w-[1380px] h-[310px] lg:origin-top lg:scale-[0.76] xl:scale-[0.88] 2xl:scale-[0.98]">
                    {/* Label & Judul */}
                    <div className="absolute top-[0px] left-0 flex w-full justify-center">
                      <span className="inline-flex items-center rounded-full bg-[#0F2B5C]/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F2B5C]">
                        Organization Structure
                      </span>
                    </div>

                    <h2 className="absolute top-[30px] left-0 w-full text-center text-[19px] font-extrabold tracking-wide text-[#0F2B5C]">
                      STRUKTUR ORGANISASI PT SERVISTAMA PRO INDONESIA
                    </h2>

                    {/* Garis Penghubung Utama */}
                    <div className="absolute left-[700px] top-[102px] h-[14px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[295px] top-[115px] h-[1.5px] w-[946px] bg-[#0F2B5C]/40" />

                    {/* Garis Vertikal Turun dari Garis Utama */}
                    <div className="absolute left-[295px] top-[115px] h-[13px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[700px] top-[115px] h-[13px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[943px] top-[115px] h-[13px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[1104px] top-[115px] h-[68px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[1241px] top-[115px] h-[68px] w-[1.5px] bg-[#0F2B5C]/40" />

                    {/* Garis Cabang COO */}
                    <div className="absolute left-[295px] top-[161px] h-[12px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[106px] top-[173px] h-[1.5px] w-[342px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[106px] top-[173px] h-[10px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[295px] top-[173px] h-[10px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[448px] top-[173px] h-[10px] w-[1.5px] bg-[#0F2B5C]/40" />

                    {/* Garis Cabang CHRO */}
                    <div className="absolute left-[700px] top-[161px] h-[12px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[621px] top-[173px] h-[1.5px] w-[144px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[621px] top-[173px] h-[10px] w-[1.5px] bg-[#0F2B5C]/40" />
                    <div className="absolute left-[765px] top-[173px] h-[63px] w-[1.5px] bg-[#0F2B5C]/40" />

                    {/* Garis Cabang CFO */}
                    <div className="absolute left-[943px] top-[161px] h-[22px] w-[1.5px] bg-[#0F2B5C]/40" />

                    {/* LEVEL 1: CEO (Navy SPI + Teks Putih Tanpa Garis Kuning) */}
                    <OrganizationCard className="left-[621px] top-[63px] w-[158px] h-[39px] !bg-[#0F2B5C] !border !border-[#0F2B5C] !shadow-md [&_*]:!text-white [&_*]:!font-extrabold">
                      <span className="text-white font-extrabold">
                        Chief Executive Officer
                      </span>
                    </OrganizationCard>

                    {/* LEVEL 2: C-LEVEL (Navy SPI + Teks Putih Tanpa Garis Kuning) */}
                    <OrganizationCard className="left-[201.5px] top-[128px] w-[187px] h-[33px] !bg-[#0F2B5C] !border !border-[#0F2B5C] !shadow-sm [&_*]:!text-white [&_*]:!font-bold">
                      <span className="text-white font-bold">
                        Chief Operational Officer
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[621px] top-[128px] w-[158px] h-[33px] !bg-[#0F2B5C] !border !border-[#0F2B5C] !shadow-sm [&_*]:!text-white [&_*]:!font-bold">
                      <span className="text-white font-bold leading-tight">
                        Chief Human Resources <br /> Officer
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[880px] top-[128px] w-[125px] h-[33px] !bg-[#0F2B5C] !border !border-[#0F2B5C] !shadow-sm [&_*]:!text-white [&_*]:!font-bold">
                      <span className="text-white font-bold">
                        Chief Finance Officer
                      </span>
                    </OrganizationCard>

                    {/* LEVEL 3: MANAGER & OFFICER (Putih Bersih + Strip Atas Navy & Teks Navy) */}
                    <OrganizationCard className="left-[43px] top-[183px] w-[126px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold">
                        Operasional Manager
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[233px] top-[183px] w-[124px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold leading-tight">
                        Technical Service <br /> Manager
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[397px] top-[183px] w-[101px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold leading-tight">
                        Quality Control <br /> Manager
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[560px] top-[183px] w-[123px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold">
                        HRGA Manager
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[717px] top-[236px] w-[96px] h-[31px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/30 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-bold">
                      <span className="text-[#0F2B5C] font-bold">
                        Sr HSE Officer
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[880px] top-[183px] w-[125px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold">
                        Finance Manager
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[1041px] top-[183px] w-[126px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold">
                        WH & Logistic Manager
                      </span>
                    </OrganizationCard>

                    <OrganizationCard className="left-[1178px] top-[183px] w-[126px] h-[42px] !bg-[#F8FAFC] !border !border-[#0F2B5C]/25 !border-t-[3px] !border-t-[#0F2B5C] !shadow-xs hover:!bg-[#0F2B5C] hover:[&_*]:!text-white transition-all duration-300 [&_*]:!text-[#0F2B5C] [&_*]:!font-semibold">
                      <span className="text-[#0F2B5C] font-semibold leading-tight">
                        Part & Key Account <br /> Manager
                      </span>
                    </OrganizationCard>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

        </div>
      </section>

      {/* ================= MANAGEMENT TEAM ================= */}
      <div id="management" className="scroll-mt-24">
        <Reveal direction="up">
          <Management managementTeam={managementTeam} />
        </Reveal>
      </div>

      {/* ================= OUR CUSTOMERS ================= */}
      <Reveal direction="up">
        <OurCustomers customers={customers} />
      </Reveal>

      {/* ============================== COMPANY CULTURE + GOVERNANCE ============================== */}
      <section className="bg-[#F8FAFC] pt-12 sm:pt-16 pb-12 sm:pb-16 border-t border-slate-200 overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8 items-stretch">
          
          <Reveal direction="left" className="flex flex-col h-full">
            <span className="mb-3 sm:mb-5 inline-block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107]">
              Company Culture
            </span>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 flex-1">
              {cultureItems.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div
                    key={i}
                    className="group flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-3 sm:p-4 text-center shadow-sm transition-all duration-700 hover:-translate-y-1.5 hover:border-[#FFC107] hover:shadow-xl"
                  >
                    <span className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#0F2B5C]/5 text-[#0F2B5C] transition-colors duration-500 group-hover:bg-[#FFC107]">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <p className="mt-2 text-[11px] sm:text-xs font-bold leading-tight text-[#0F2B5C]">
                      {c.title}
                    </p>
                    <p className="mt-1 text-[9px] sm:text-[10px] leading-snug text-[#64748B]">
                      {c.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal direction="right" className="flex flex-col h-full">
            <span className="mb-3 sm:mb-5 inline-block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFC107]">
              Corporate Governance
            </span>
            <div className="flex flex-col justify-between flex-1 h-full rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-sm transition-all duration-700 hover:-translate-y-1.5 hover:border-[#FFC107] hover:shadow-xl md:p-7">
              <p className="mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed text-[#64748B]">
                Kami berkomitmen menerapkan prinsip Good Corporate Governance (GCG) secara konsisten demi memberikan pelayanan servis alat berat terbaik, terpercaya, dan profesional di Indonesia.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 my-auto">
                {governancePrinciples.map((g, i) => {
                  const Icon = g.icon;
                  return (
                    <div 
                      key={i} 
                      className="group flex items-start gap-2.5 sm:gap-3 rounded-xl p-2 transition-all duration-500 hover:bg-[#F8FAFC]"
                    >
                      <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC107]/15 text-[#0F2B5C] transition-all duration-500 group-hover:bg-[#FFC107] group-hover:scale-105">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#0F2B5C]">
                          {g.title}
                        </p>
                        <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#64748B]">
                          {g.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* ============================== CTA BANNER ============================== */}
      <Reveal direction="scale">
        <section className="grid grid-cols-2">
          <div
            className="relative flex min-h-[180px] sm:min-h-[280px] items-center overflow-hidden px-3 py-6 sm:px-8 sm:py-14"
            style={{
              backgroundImage: "linear-gradient(to bottom, rgba(11,18,32,0.70), rgba(11,18,32,0.85)), url('https://img.youtube.com/vi/qIVMKITIV7o/maxresdefault.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div>
              <h3 className="max-w-md text-[10px] sm:text-xl md:text-2xl lg:text-3xl font-extrabold uppercase leading-tight text-white">
                BUILDING THE FUTURE OF HEAVY EQUIPMENT SERVICES
              </h3>
              <p className="mt-1 sm:mt-3 text-[8px] sm:text-sm font-semibold text-[#FFC107] hidden sm:block">
                Menjadi fondasi menuju Smart Mining Service Ecosystem.
              </p>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label="Play company video"
                className="mt-3 sm:mt-6 flex h-8 w-8 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-white/70 bg-[#0B1220]/40 text-white backdrop-blur-sm transition-all duration-500 hover:scale-110 hover:bg-white hover:text-[#0B1220] cursor-pointer"
              >
                <IconPlay className="ml-0.5 sm:ml-1 h-3 w-3 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>

          <div
            className="relative flex min-h-[180px] sm:min-h-[280px] items-center overflow-hidden bg-[#FFC107] px-3 py-6 sm:px-8 sm:py-14"
            style={{
              backgroundImage: "linear-gradient(to left, rgba(255,193,7,0.35), rgba(255,193,7,0.92)), url('https://placehold.co/960x480/FFC107/FFC107?text=+')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div>
              <h3 className="max-w-sm text-[10px] sm:text-xl md:text-2xl lg:text-3xl font-extrabold uppercase leading-tight text-[#0B1220]">
                LET'S BUILD A BETTER FUTURE TOGETHER
              </h3>
              <p className="mt-1 sm:mt-3 max-w-sm text-[8px] sm:text-sm leading-relaxed text-[#0B1220]/80 hidden sm:block">
                We are ready to support your business with our best services and solutions.
              </p>
              <div className="mt-3 sm:mt-6 flex flex-col sm:flex-row gap-1.5 sm:gap-4">
                <a
                  href="https://wa.me/6282258013177?text=Halo%20PT.%20Servistama%20Pro%20Indonesia,%20saya%20tertarik%20untuk%20menghubungi%20Anda."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded bg-[#0B1220] px-2.5 py-1.5 sm:px-6 sm:py-3 text-[9px] sm:text-sm font-bold text-white transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#0F2B5C] hover:shadow-lg"
                >
                  Contact Us
                  <IconArrow className="h-3 w-3 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@servistamapro.com&su=Request%20Consultation%20-%20PT.%20Servistama%20Pro%20Indonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded border-2 border-[#0B1220] px-2.5 py-1.5 sm:px-6 sm:py-3 text-[9px] sm:text-sm font-bold text-[#0B1220] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#0B1220] hover:text-white"
                >
                  Request Consultation
                </a>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ============================== MODAL POP-UP PDF COMPANY PROFILE ============================== */}
      {isProfilePdfOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsProfilePdfOpen(false)}
        >
          <div
            className="relative flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F2B5C] px-4 py-3 text-white sm:px-6">
              <h3 className="text-sm font-bold sm:text-base">
                Company Profile - PT Servistama Pro Indonesia
              </h3>
              <div className="flex items-center gap-2">
                {profileFileUrl && (
                  <a
                    href={profileFileUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFC107] px-3 py-1.5 text-xs font-bold text-[#0B1220] transition hover:bg-[#e6ac00]"
                  >
                    <IconDownload className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setIsProfilePdfOpen(false)}
                  aria-label="Tutup PDF"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-[#0F2B5C] cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Isi Modal (PDF Viewer / Placeholder) */}
            <div className="relative flex-1 bg-slate-100">
              {profileFileUrl ? (
                <iframe
                  src={profileFileUrl}
                  title="Company Profile PDF"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <p className="text-base font-bold text-[#0F2B5C]">
                    File PDF Company Profile Belum Tersedia
                  </p>
                  <p className="mt-2 max-w-md text-xs sm:text-sm text-slate-600">
                    Buku Company Profile sedang disiapkan. Setelah diunggah melalui dashboard admin, file PDF akan otomatis tampil di sini.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================== MODAL POP-UP VIDEO ============================== */}
      {isVideoOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsVideoOpen(false)}
        >
          <div 
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-all hover:bg-white hover:text-black cursor-pointer"
            >
              ✕
            </button>

            <div className="relative aspect-video w-full">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/qIVMKITIV7o?autoplay=1"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
