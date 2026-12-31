import React, { useState, useEffect, useRef } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

/**
- HELPER ASSET PUBLIC LARAVEL
- Memastikan path selalu mengarah langsung ke folder `public/` aplikasi
- baik di environment local (`127.0.0.1:8000`) maupun production.
 */
function publicAsset(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${cleanPath}`;
  }
  return cleanPath;
}

/**
- KONFIGURASI ASSET GAMBAR (FOLDER `public/images/training/`)
- Cukup letakkan atau ganti file foto Anda di folder `public/images/training/`
- sesuai nama file di bawah ini (mendukung .jpg, .jpeg, .png, dan .webp).
 */
const TRAINING_IMAGES = {
  // Hero Banner -> public/images/training/hero-mining-training.jpg
  heroBanner: "/images/training/hero-mining-training.jpg",

  // Section 3: About Our Training -> public/images/training/about-instructor-briefing.jpg
  aboutBriefing: "/images/training/about-instructor-briefing.jpg",

  // Section 4: Category A - Mechanic & Operator Training (3 Cards)
  programOperator: "/images/program-on-site-operator.png",
  programMaintenance: "/images/program-daily-maintenance.png",
  programProductKnowledge: "/images/program-product-knowledge.png",

  // Section 4: Category B - Employee Training & Development (4 Cards)
  programPrincipal: "/images/program-xcmg-principal.png",
  programAdvancedTech: "/images/program-advanced-technical.png",
  programInternal: "/images/program-internal-training.png",
  programSimulator: "/images/program-simulator-training.png",

  // Section 5: Training Activities & Documentation (5 Gallery Photos)
  gallery1: "/images/mining-operator.png",
  gallery2: "/images/heavy-maintenance.png",
  gallery3: "/images/xcmg-specialist.png",
  gallery4: "/images/employee-development.png",
  gallery5: "/images/simulator-session.png",

  // Section 6: Closing Statement -> public/images/training/closing-mining-dump-truck.jpg
  closingMiningTruck: "/images/closing-mining-dump-truck.png",
};

/**
- Fallback URL gambar industri alat berat apabila file di `public/images/training/` belum diisi
 */
const FALLBACK_IMAGES = {
  miningEquipment:
    "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1400&q=80",
  fieldBriefing:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
  maintenanceTech:
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
  classroomTech:
    "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80",
  simulatorControl:
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
  dumpTruckMining:
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&q=80",
};

/**
- DATA DEFAULT PROGRAM PELATIHAN (DIGUNAKAN JIKA DATABASE MASIH KOSONG)
 */
const DEFAULT_CUSTOMER_PROGRAMS = [
  {
    id: "on-site-operator",
    title: "On-Site Operator Training",
    description:
      "Pelatihan operator di lokasi tambang untuk memastikan pengoperasian unit XCMG secara aman dan optimal.",
    image: TRAINING_IMAGES.programOperator,
    fallback: FALLBACK_IMAGES.miningEquipment,
    alt: "Pelatihan operator alat berat XCMG di area pertambangan",
  },
  {
    id: "daily-maintenance",
    title: "Daily Maintenance Training",
    description:
      "Pelatihan perawatan unit yang mencakup pemeriksaan harian dan prosedur pemeliharaan dasar alat berat.",
    image: TRAINING_IMAGES.programMaintenance,
    fallback: FALLBACK_IMAGES.maintenanceTech,
    alt: "Pelatihan pemeriksaan harian dan pemeliharaan unit XCMG",
  },
  {
    id: "product-knowledge",
    title: "Product Knowledge & Technology Introduction",
    description:
      "Pengenalan teknologi unit terbaru, seperti XCMG XW160H Hybrid Dump Truck serta fitur dan spesifikasi produk.",
    image: TRAINING_IMAGES.programProductKnowledge,
    fallback: FALLBACK_IMAGES.classroomTech,
    alt: "Pengenalan teknologi dan spesifikasi XCMG XW160H Hybrid Dump Truck",
  },
];

const DEFAULT_EMPLOYEE_PROGRAMS = [
  {
    id: "xcmg-principal",
    title: "XCMG Principal Training",
    description:
      "Pelatihan teknis dan pengembangan pengetahuan melalui program bersama prinsipal XCMG.",
    image: TRAINING_IMAGES.programPrincipal,
    fallback: FALLBACK_IMAGES.classroomTech,
    alt: "Pelatihan teknis langsung bersama prinsipal XCMG",
  },
  {
    id: "advanced-technical",
    title: "Advanced Technical Training",
    description:
      "Pelatihan teknis lanjutan seperti EV Technology, High Voltage Safety, Battery Management System dan troubleshooting.",
    image: TRAINING_IMAGES.programAdvancedTech,
    fallback: FALLBACK_IMAGES.maintenanceTech,
    alt: "Pelatihan teknis lanjutan EV Technology dan High Voltage Safety",
  },
  {
    id: "internal-training",
    title: "Internal Training",
    description:
      "Pembekalan berkelanjutan untuk meningkatkan pengetahuan teknis, standar operasional dan keselamatan kerja.",
    image: TRAINING_IMAGES.programInternal,
    fallback: FALLBACK_IMAGES.fieldBriefing,
    alt: "Pembekalan teknis dan keselamatan kerja tim internal PT. Servistama Pro Indonesia",
  },
  {
    id: "simulator-training",
    title: "Simulator Training",
    description:
      "Pelatihan menggunakan simulator unit XCMG untuk meningkatkan pemahaman mengenai pengoperasian alat berat.",
    image: TRAINING_IMAGES.programSimulator,
    fallback: FALLBACK_IMAGES.simulatorControl,
    alt: "Pelatihan pengoperasian alat berat menggunakan simulator unit XCMG",
  },
];

const DEFAULT_GALLERY_ACTIVITIES = [
  {
    id: "activity-1",
    title: "Operator Training di Area Pertambangan",
    category: "Field Operation",
    image: TRAINING_IMAGES.gallery1,
    fallback: FALLBACK_IMAGES.miningEquipment,
    alt: "Kegiatan operator training alat berat di area pertambangan",
  },
  {
    id: "activity-2",
    title: "Heavy Equipment Maintenance Training",
    category: "Preventive Maintenance",
    image: TRAINING_IMAGES.gallery2,
    fallback: FALLBACK_IMAGES.maintenanceTech,
    alt: "Praktik pemeliharaan komponen alat berat XCMG",
  },
  {
    id: "activity-3",
    title: "Technical Training Bersama Spesialis XCMG",
    category: "Principal Collaboration",
    image: TRAINING_IMAGES.gallery3,
    fallback: FALLBACK_IMAGES.classroomTech,
    alt: "Sesi pelatihan teknis bersama spesialis prinsipal XCMG",
  },
  {
    id: "activity-4",
    title: "Employee Development Activities",
    category: "Internal Competency",
    image: TRAINING_IMAGES.gallery4,
    fallback: FALLBACK_IMAGES.fieldBriefing,
    alt: "Pengembangan kompetensi dan keselamatan tim teknis PT Servistama Pro Indonesia",
  },
  {
    id: "activity-5",
    title: "Equipment Simulator Training",
    category: "Simulation Technology",
    image: TRAINING_IMAGES.gallery5,
    fallback: FALLBACK_IMAGES.simulatorControl,
    alt: "Simulasi pengoperasian alat berat XCMG menggunakan simulator",
  },
];

/**
- KOMPONEN REUSABLE: PUBLIC IMAGE WITH AUTO EXTENSION & FALLBACK
- Membaca gambar langsung dari folder `public/`, otomatis mencoba ekstensi umum
- (.jpg, .jpeg, .png, .webp) jika file asli di `public` memakai ekstensi berbeda,
- dan hanya memakai fallback jika file benar-benar belum ada di `public`.
 */
function SafeImage({ src, fallback, alt, className }) {
  const [attemptIndex, setAttemptIndex] = useState(0);

  const candidates = React.useMemo(() => {
    const resolved = publicAsset(src);
    if (!resolved) return [fallback];
    const match = resolved.match(/^(.*)\.(jpg|jpeg|png|webp)$/i);
    if (!match) {
      return [resolved, fallback];
    }
    const base = match[1];
    const originalExt = match[2].toLowerCase();
    const altExts = ["jpg", "jpeg", "png", "webp"].filter(
      (ext) => ext !== originalExt
    );
    return [
      resolved,
      ...altExts.map((ext) => `${base}.${ext}`),
      fallback,
    ];
  }, [src, fallback]);

  useEffect(() => {
    setAttemptIndex(0);
  }, [src]);

  const currentSrc = candidates[Math.min(attemptIndex, candidates.length - 1)];

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (attemptIndex < candidates.length - 1) {
          setAttemptIndex((prev) => prev + 1);
        }
      }}
    />
  );
}

/**
- KOMPONEN REUSABLE: REVEAL ON SCROLL
- Memberikan animasi masuk yang halus dan profesional saat section terlihat di viewport
 */
function RevealSection({ children, className = "" }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
- HELPER: Menghitung string CSS grid-template-columns dinamis berbasis fr
- Browser menginterpolasi perubahan unit `fr` secara native dan sangat halus
 */
function getGridTemplateColumns(total, activeIndex) {
  if (activeIndex === null || total <= 1) {
    return Array(Math.max(total, 1)).fill("1fr").join(" ");
  }
  const expandedRatio = total <= 3 ? "2fr" : "2.15fr";
  const collapsedRatio = total <= 3 ? "1fr" : "0.95fr";
  return Array.from({ length: total }, (_, idx) =>
    idx === activeIndex ? expandedRatio : collapsedRatio
  ).join(" ");
}

/**
- KOMPONEN REUSABLE: EXPANDABLE TRAINING CARD
- Menggunakan tinggi tetap (fixed height di desktop) agar elemen di bawahnya
- tidak pernah ikut naik-turun saat kartu melebar & menyempit
 */
function TrainingCard({ program, isExpanded, hasActiveCard, onActivate }) {
  return (
    <article
      onMouseEnter={onActivate}
      onClick={onActivate}
      className={`group min-w-0 lg:h-[360px] bg-white border rounded-[4px] overflow-hidden cursor-pointer flex flex-col justify-between transition-[opacity,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExpanded
          ? "border-[#0B2345]/25 shadow-xl ring-1 ring-[#FFC400]/70 opacity-100"
          : hasActiveCard
          ? "border-slate-200/90 shadow-xs opacity-85 hover:opacity-100"
          : "border-slate-200/90 shadow-xs hover:shadow-lg opacity-100"
      }`}
    >
      {/* Bagian Atas: Foto Relevan (Tanpa Zoom) */}
      <div className="relative h-44 sm:h-48 lg:h-52 w-full overflow-hidden bg-[#E9EDF2] shrink-0">
        <SafeImage
          src={program.image}
          fallback={program.fallback || FALLBACK_IMAGES.miningEquipment}
          alt={program.alt || program.title}
          className="w-full h-full object-cover object-center"
        />
        <div
          className={`absolute inset-x-0 bottom-0 h-1.5 transition-colors duration-700 ease-out ${
            isExpanded
              ? "bg-[#FFC400]"
              : "bg-transparent group-hover:bg-[#FFC400]"
          }`}
        />
      </div>

      {/* Bagian Konten Card */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between overflow-hidden">
        <div>
          <h3
            className={`text-[15px] sm:text-[16px] font-bold leading-snug mb-2.5 line-clamp-2 transition-colors duration-700 ease-out ${
              isExpanded
                ? "text-[#1769AA]"
                : "text-[#0B2345] group-hover:text-[#1769AA]"
            }`}
          >
            {program.title}
          </h3>
          <p className="text-[13px] sm:text-[14px] text-[#5F6B7A] leading-relaxed line-clamp-3">
            {program.description}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
- KOMPONEN UTAMA HALAMAN TRAINING CENTER
 */
export default function TrainingCenter({
  trainingPrograms = [],
  trainingGalleries = [],
}) {
  const [activeCustomerIndex, setActiveCustomerIndex] = useState(null);
  const [activeEmployeeIndex, setActiveEmployeeIndex] = useState(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedGalleryImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter data program dari database berdasarkan kategori
  const dbCustomerPrograms = (trainingPrograms || [])
    .filter((item) => item.category === "Mechanic & Operator Training")
    .map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image ? `/${item.image.replace(/^\//, "")}` : "",
      fallback: FALLBACK_IMAGES.miningEquipment,
      alt: item.title,
    }));

  const dbEmployeePrograms = (trainingPrograms || [])
    .filter((item) => item.category === "Employee Training & Development")
    .map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image ? `/${item.image.replace(/^\//, "")}` : "",
      fallback: FALLBACK_IMAGES.classroomTech,
      alt: item.title,
    }));

  // Map data galeri dokumentasi dari database
  const dbGalleryActivities = (trainingGalleries || []).map((item) => ({
    id: item.id,
    title: item.caption || "Training Activity & Documentation",
    category: "Training Documentation",
    image: item.image ? `/${item.image.replace(/^\//, "")}` : "",
    fallback: FALLBACK_IMAGES.miningEquipment,
    alt: item.caption || "Kegiatan Training Center PT. Servistama Pro Indonesia",
  }));

  // Gunakan data database jika ada, jika masih kosong gunakan data default bawaan
  const customerPrograms =
    dbCustomerPrograms.length > 0
      ? dbCustomerPrograms
      : DEFAULT_CUSTOMER_PROGRAMS;

  const employeePrograms =
    dbEmployeePrograms.length > 0
      ? dbEmployeePrograms
      : DEFAULT_EMPLOYEE_PROGRAMS;

  const galleryActivities =
    dbGalleryActivities.length > 0
      ? dbGalleryActivities
      : DEFAULT_GALLERY_ACTIVITIES;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B2345] font-sans antialiased selection:bg-[#FFC400] selection:text-[#0B2345] overflow-x-hidden">
      <Head title="Training Center | PT Servistama Pro Indonesia" />

      <Navbar />

      <main>
        {/* =================================================================
            SECTION 2 — HERO BANNER (FULL 1 LAYAR / 100VH)
        ================================================================== */}
        <section
          aria-label="Training Center Hero"
          className="relative w-full min-h-screen bg-[#0B2345] overflow-hidden flex items-center"
        >
          {/* Background Foto Pelatihan Operator Alat Berat XCMG di Area Tambang */}
          <SafeImage
            src="/images/hero-training.png"
            fallback={FALLBACK_IMAGES.miningEquipment}
            alt="Pelatihan operator dan teknisi alat berat XCMG PT Servistama Pro Indonesia"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Dark Navy Overlay Sisi Kiri */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B2345] via-[#0B2345]/80 via-35% to-transparent to-65%"
            aria-hidden="true"
          />

          {/* Konten Teks Hero */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 py-12 lg:py-0">
            <div className="max-w-2xl">
              <span className="sr-only">TRAINING CENTER</span>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold uppercase tracking-tight text-white leading-tight">
                <span className="inline-block">
                  <span className="block w-full h-1.5 bg-[#FFC400] mb-4" />
                  TRAINING
                </span>{" "}
                CENTER
              </h1>

              <p className="mt-2.5 text-base sm:text-lg lg:text-[20px] font-bold italic text-white/95">
                Developing Skills. Strengthening Performance.
              </p>

              <p className="mt-3.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-lg">
                PT Servistama Pro Indonesia berkomitmen meningkatkan kompetensi teknis mekanik, operator 
                serta karyawan internal melalui program pelatihan berkelanjutan yang berfokus pada pengoperasian 
                dan pemeliharaan alat berat XCMG.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3 — ABOUT OUR TRAINING
        ================================================================== */}
        <section
          aria-labelledby="about-training-heading"
          className="relative bg-[#FFFFFF] border-b border-slate-200/80 overflow-hidden"
        >
          <RevealSection className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Kolom Kiri: Heading & Deskripsi Editorial */}
              <div className="lg:col-span-5 px-4 sm:px-8 lg:pl-14 lg:pr-10 py-12 lg:py-16 flex flex-col justify-center bg-[#FFFFFF] relative z-10">
                <h2
                  id="about-training-heading"
                  className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#0B2345] leading-tight tracking-tight"
                >
                  <span className="inline-block">
                    <span className="block w-full h-1 bg-[#FFC400] mb-4" />
                    Building
                  </span>{" "}
                  Competence Through Continuous Training
                </h2>

                <p className="mt-4 text-sm sm:text-[15px] text-[#5F6B7A] leading-relaxed">
                  PT Servistama Pro Indonesia menyediakan program pelatihan yang berfokus 
                  pada peningkatan kompetensi dalam pengoperasian, pemeliharaan dan pemahaman 
                  teknologi alat berat XCMG. Program pelatihan ini terbagi menjadi dua kategori 
                  utama, yaitu pelatihan untuk mekanik dan operator serta pengembangan kompetensi 
                  teknis bagi karyawan internal PT Servistama Pro Indonesia.
                </p>

                {/* Pillar Indikator Kompetensi Teknis */}
                <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 bg-[#1769AA] shrink-0" />
                    <span className="text-xs sm:text-[13px] font-bold text-[#0B2345]">
                      XCMG Technical Standards
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 bg-[#FFC400] shrink-0" />
                    <span className="text-xs sm:text-[13px] font-bold text-[#0B2345]">
                      Mining Safety Compliance
                    </span>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Foto Kegiatan Pengarahan dengan Potongan Geometris Modern */}
              <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[370px] bg-[#E9EDF2]">
                <div
                  className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-[#FFFFFF] z-10 pointer-events-none"
                  style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
                  aria-hidden="true"
                />

                <div
                  className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-[#E9EDF2]/80 z-0 pointer-events-none"
                  style={{ clipPath: "polygon(0 0, 100% 0, 18% 100%, 0 100%)" }}
                  aria-hidden="true"
                />

                <SafeImage
                  src="/images/about-training.png"
                  fallback={FALLBACK_IMAGES.fieldBriefing}
                  alt="Instruktur PT Servistama Pro Indonesia memberikan pengarahan teknis kepada tim operator di lapangan"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </RevealSection>
        </section>

        {/* =================================================================
            SECTION 4 — TRAINING PROGRAMS (SUSUNAN VERTIKAL PER KATEGORI)
        ================================================================== */}
        <section
          aria-labelledby="training-programs-heading"
          className="bg-[#F8FAFC] py-14 lg:py-16 border-b border-slate-200/80"
        >
          <RevealSection className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
            {/* Section Header */}
            <div className="mb-10 lg:mb-12">
              <h2
                id="training-programs-heading"
                className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#0B2345] tracking-tight"
              >
                <span className="inline-block">
                  <span className="block w-full h-1 bg-[#FFC400] mb-3.5" />
                  Our Training
                </span>{" "}
                Programs
              </h2>
            </div>

            {/* Susunan Vertikal: Kategori A di Atas, Kategori B di Bawah */}
            <div className="space-y-14 lg:space-y-16">
              {/* -----------------------------------------------------------
                  CATEGORY A — MECHANIC & OPERATOR TRAINING
              ------------------------------------------------------------ */}
              <div className="flex flex-col">
                <div className="relative bg-[#0B2345] text-white px-5 py-4 flex items-center gap-3 overflow-hidden">
                  <span className="text-[#FFC400] shrink-0" aria-hidden="true">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
                      <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
                      <path d="M4 15v-3a6 6 0 0 1 6-6h0" />
                      <path d="M14 6h0a6 6 0 0 1 6 6v3" />
                    </svg>
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                    MECHANIC &amp; OPERATOR TRAINING
                  </h3>
                </div>

                <p className="mt-4 mb-7 text-sm sm:text-[15px] text-[#5F6B7A] leading-relaxed max-w-3xl">
                  Program pelatihan yang ditujukan bagi mekanik dan operator
                  untuk meningkatkan keterampilan dalam pengoperasian serta
                  pemeliharaan alat berat XCMG di area pertambangan.
                </p>

                <div
                  onMouseLeave={() => setActiveCustomerIndex(null)}
                  style={{
                    gridTemplateColumns: getGridTemplateColumns(
                      customerPrograms.length,
                      activeCustomerIndex
                    ),
                    transition:
                      "grid-template-columns 750ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="grid grid-cols-1 lg:grid-cols-none gap-5 lg:gap-6 items-stretch"
                >
                  {customerPrograms.map((program, index) => (
                    <TrainingCard
                      key={program.id}
                      program={program}
                      isExpanded={activeCustomerIndex === index}
                      hasActiveCard={activeCustomerIndex !== null}
                      onActivate={() => setActiveCustomerIndex(index)}
                    />
                  ))}
                </div>
              </div>

              {/* -----------------------------------------------------------
                  CATEGORY B — EMPLOYEE TRAINING & DEVELOPMENT
              ------------------------------------------------------------ */}
              <div className="flex flex-col">
                <div className="relative bg-[#0B2345] text-white px-5 py-4 flex items-center gap-3 overflow-hidden">
                  <span className="text-[#FFC400] shrink-0" aria-hidden="true">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                    EMPLOYEE TRAINING &amp; DEVELOPMENT
                  </h3>
                </div>

                <p className="mt-4 mb-7 text-sm sm:text-[15px] text-[#5F6B7A] leading-relaxed max-w-3xl">
                  Program pengembangan bagi karyawan internal untuk menjaga
                  standar kualitas layanan teknis dan meningkatkan kompetensi
                  tim PT Servistama Pro Indonesia.
                </p>

                <div
                  onMouseLeave={() => setActiveEmployeeIndex(null)}
                  style={{
                    gridTemplateColumns: getGridTemplateColumns(
                      employeePrograms.length,
                      activeEmployeeIndex
                    ),
                    transition:
                      "grid-template-columns 750ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="grid grid-cols-1 lg:grid-cols-none gap-5 lg:gap-6 items-stretch"
                >
                  {employeePrograms.map((program, index) => (
                    <TrainingCard
                      key={program.id}
                      program={program}
                      isExpanded={activeEmployeeIndex === index}
                      hasActiveCard={activeEmployeeIndex !== null}
                      onActivate={() => setActiveEmployeeIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </section>

        {/* =================================================================
            SECTION 5 — TRAINING ACTIVITIES & DOCUMENTATION
        ================================================================== */}
        <section
          aria-labelledby="training-gallery-heading"
          className="bg-[#FFFFFF] py-14 lg:py-16"
        >
          <RevealSection className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
            <div className="mb-8">
              <h2
                id="training-gallery-heading"
                className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#0B2345] tracking-tight"
              >
                <span className="inline-block">
                  <span className="block w-full h-1 bg-[#FFC400] mb-3.5" />
                  Training
                </span>{" "}
                Activities &amp; Documentation
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {galleryActivities.map((item) => (
                <figure
                  key={item.id}
                  onClick={() => setSelectedGalleryImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedGalleryImage(item);
                    }
                  }}
                  className="group relative aspect-[4/3] bg-[#E9EDF2] rounded-[4px] overflow-hidden border border-slate-200/80 shadow-xs cursor-zoom-in"
                >
                  <SafeImage
                    src={item.image}
                    fallback={item.fallback || FALLBACK_IMAGES.miningEquipment}
                    alt={item.alt || item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <figcaption className="absolute inset-0 bg-gradient-to-t from-[#0B2345]/95 via-[#0B2345]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFC400] mb-1">
                      {item.category}
                    </span>
                    <p className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* MODAL ZOOM FOTO (KHUSUS TRAINING ACTIVITIES & DOCUMENTATION) */}
        {selectedGalleryImage && (
          <div
            onClick={() => setSelectedGalleryImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 cursor-zoom-out"
            role="dialog"
            aria-modal="true"
            aria-label={selectedGalleryImage.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center cursor-default"
            >
              <button
                type="button"
                onClick={() => setSelectedGalleryImage(null)}
                aria-label="Tutup foto"
                className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-10 w-9 h-9 rounded-full bg-slate-900/90 text-white hover:bg-red-600 flex items-center justify-center font-bold text-sm transition shadow-xl cursor-pointer"
              >
                ✕
              </button>

              <SafeImage
                src={selectedGalleryImage.image}
                fallback={
                  selectedGalleryImage.fallback || FALLBACK_IMAGES.miningEquipment
                }
                alt={selectedGalleryImage.alt || selectedGalleryImage.title}
                className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-2xl bg-slate-900"
              />

              <div className="mt-3 text-center text-white">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#FFC400]">
                  {selectedGalleryImage.category}
                </span>
                <p className="text-sm sm:text-base font-bold mt-0.5">
                  {selectedGalleryImage.title}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            SECTION 6 — CLOSING STATEMENT
        ================================================================== */}
        <section
          aria-label="Closing Statement"
          className="relative w-full bg-[#0B2345] overflow-hidden"
        >
          <SafeImage
            src={TRAINING_IMAGES.closingMiningTruck}
            fallback={FALLBACK_IMAGES.dumpTruckMining}
            alt="Operasional dump truck XCMG di area pertambangan"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B2345]/95 via-[#0B2345]/85 to-[#0B2345]/35"
            aria-hidden="true"
          />

          <RevealSection className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-16 lg:py-20">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold italic text-white leading-tight tracking-tight">
                Empowering{" "}
                <span className="text-[#FFC400]">People.</span> Enhancing{" "}
                <span className="text-[#FFC400]">Performance.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-xl">
                PT Servistama Pro Indonesia berkomitmen meningkatkan kompetensi melalui program pelatihan 
                berkelanjutan guna mendukung pengoperasian serta pemeliharaan alat berat secara aman, optimal
                dan andal
              </p>
            </div>
          </RevealSection>
        </section>
      </main>

      <Footer />
    </div>
  );
}