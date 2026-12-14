import React, { useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

function FadeReveal({ children, className = "", delay = 0 }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {children}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 21l-4.35-4.35m2.1-5.15a7.25 7.25 0 11-14.5 0 7.25 7.25 0 0114.5 0z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.5" strokeWidth="1.8" />
    </svg>
  );
}

export default function Index({ spareParts = [], filters = {}, catalogPdfUrl = null, explodedImages = {}, explodedPartsData = {} }) {
  const categories = [
    "Semua",
    "Hydraulic System",
    "Filters & Maintenance",
    "Undercarriage",
    "Engine Parts",
    "Electrical System",
    "Transmission & Brake",
  ];

  const [activeCategory, setActiveCategory] = useState(filters?.category || "Semua");
  const [keyword, setKeyword] = useState(filters?.search || "");

  const allAssemblyKeys = Array.from(
    new Set([...Object.keys(explodedImages), ...Object.keys(explodedPartsData)])
  );

  const availableAssemblies = allAssemblyKeys.length > 0 
    ? allAssemblyKeys 
    : ["Hydraulic System", "Filters & Maintenance", "Undercarriage", "Engine Parts", "Electrical System", "Transmission & Brake"];

  const [explodedSystem, setExplodedSystem] = useState(availableAssemblies[0] || "Hydraulic System");
  
  // State untuk pagination komponen Exploded View
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Jumlah item per halaman

  const defaultImages = {
    "Hydraulic System": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    "Filters & Maintenance": "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    "Undercarriage": "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80",
    "Engine Parts": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    "Electrical System": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    "Transmission & Brake": "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80",
  };

  const currentImage = explodedImages[explodedSystem] 
    ? `/${explodedImages[explodedSystem].replace(/^\//, '')}` 
    : (defaultImages[explodedSystem] || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80");

  // Ambil data komponen secara aman dari database admin
  const rawPartsData = explodedPartsData[explodedSystem];
  let allParts = [];
  if (Array.isArray(rawPartsData)) {
    allParts = rawPartsData;
  } else if (rawPartsData && typeof rawPartsData === 'object') {
    allParts = rawPartsData.components || rawPartsData.parts || rawPartsData.data || Object.values(rawPartsData);
  }
  
  if (!Array.isArray(allParts) || allParts.length === 0) {
    allParts = [{ no: "01", component: "Belum ada konfigurasi komponen" }];
  }

  // Hitung data untuk Pagination
  const totalPages = Math.ceil(allParts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentParts = allParts.slice(indexOfFirstItem, indexOfLastItem);

  const handleSearch = (e) => {
    e.preventDefault();
    router.get('/spare-parts', { search: keyword, category: activeCategory }, { preserveState: true });
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    router.get('/spare-parts', { search: keyword, category }, { preserveState: true });
  };

  const handleDownloadCatalog = () => {
    if (catalogPdfUrl) {
      window.open(`/${catalogPdfUrl.replace(/^\//, '')}`, "_blank");
    } else if (spareParts.length > 0) {
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        alert("Mohon izinkan pop-up pada browser Anda untuk mendownload brosur PDF.");
        return;
      }

      let allImages = [];
      spareParts.forEach(part => {
        if (part.image) allImages.push({ url: `/${part.image.replace(/^\//, '')}`, title: `${part.name} (Part No: ${part.part_number})` });
        if (Array.isArray(part.gallery)) {
          part.gallery.forEach(img => allImages.push({ url: `/${img.replace(/^\//, '')}`, title: `${part.name} (Galeri)` }));
        }
      });

      if (allImages.length === 0) {
        alert("Belum ada foto spare parts yang tersedia untuk digabungkan ke brosur.");
        printWindow.close();
        return;
      }

      const htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Brosur Suku Cadang - PT. Servistama Pro Indonesia</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; color: #0f2b5c; }
              .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #ffc107; padding-bottom: 15px; }
              .header h1 { margin: 0; font-size: 24px; }
              .header p { margin: 5px 0 0; font-size: 14px; color: #555; }
              .page { page-break-after: always; text-align: center; margin-bottom: 40px; }
              .page img { max-width: 100%; max-height: 700px; object-align: contain; border: 1px solid #ddd; border-radius: 8px; padding: 10px; background: #fff; }
              .title { font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #071b38; }
              .footer { font-size: 11px; color: #888; margin-top: 10px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>PT. SERVISTAMA PRO INDONESIA</h1>
              <p>Brosur Resmi Suku Cadang Alat Berat & Komponen XCMG</p>
            </div>
            ${allImages.map((item, idx) => `
              <div class="page">
                <div class="title">${idx + 1}.${item.title}</div>
                <img src="${window.location.origin}${item.url}" alt="Part Image" />
                <div class="footer">Halaman ${idx + 1} dari ${allImages.length} | PT. Servistama Pro Indonesia</div>
              </div>
            `).join('')}
            <script>
              window.onload = function() {
                window.print();
              };
            </script>
          </body>
        </html>
      `;

      printWindow.document.write(htmlContent);
      printWindow.document.close();
    } else {
      alert("Belum ada data spare parts atau file brosur PDF yang tersedia.");
    }
  };

  const handleExplodedView = () => {
    const section = document.getElementById("exploded-view-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-700 font-sans overflow-x-hidden">
      <Head title="Spare Parts Brochure - PT. Servistama Pro Indonesia" />
      <Navbar />

      {/* HERO BANNER */}
      <section className="relative w-full min-h-[380px] sm:min-h-[500px] lg:min-h-[720px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url('/images/hero-spare.png')`,
          }}
        />
        <div className="absolute inset-0 bg-[#071b38]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071b38]/70 via-[#071b38]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 sm:h-40 bg-gradient-to-t from-[#071b38]/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 xl:px-16 w-full py-16 sm:py-24">
          <FadeReveal className="max-w-3xl">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <span className="w-6 sm:w-9 h-[2px] bg-[#ffc107]" />
              <span className="text-[10px] md:text-xs uppercase tracking-[0.22em] text-[#ffc107] font-medium">
                Spare Parts & Components
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-[66px] leading-[1.08] sm:leading-[1.05] tracking-tight font-medium text-white drop-shadow-md">
              Suku Cadang <br />
              <span className="text-[#ffc107]">Original XCMG</span>
            </h1>

            <div className="mt-4 sm:mt-7 w-12 sm:w-16 h-[3px] bg-[#ffc107]" />

            <p className="mt-4 sm:mt-7 text-xs sm:text-sm md:text-base leading-relaxed sm:leading-7 text-slate-100 max-w-2xl font-normal drop-shadow">
              Temukan berbagai komponen dan suku cadang original untuk menjaga performa, keandalan dan produktivitas alat berat Anda.
            </p>

            <div className="mt-6 sm:mt-9 flex flex-wrap gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleDownloadCatalog}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-[#ffc107] text-[#071b38] text-[11px] sm:text-xs font-medium hover:bg-white transition-all duration-300 shadow-lg shadow-black/20 cursor-pointer"
              >
                <DownloadIcon />
                Download Brosur
              </button>

              <a
                href="#katalog-section"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm text-white text-[11px] sm:text-xs font-medium hover:bg-white hover:text-[#071b38] transition-all duration-300"
              >
                <EyeIcon />
                Lihat Daftar Part
              </a>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* CATALOG / BROCHURE SECTION */}
      <section id="katalog-section" className="relative bg-[#f7f9fc] py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 xl:px-16">
          <FadeReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-7 mb-6 sm:mb-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 sm:gap-2.5 mb-2 sm:mb-3">
                  <span className="w-6 sm:w-7 h-[2px] bg-[#ffc107]" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#a97800] font-medium">Parts Brochure</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#071b38] font-medium tracking-tight">Daftar Suku Cadang</h2>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-slate-500 max-w-xl">
                  Klik pada nama komponen atau baris part untuk melihat rincian lengkap beserta detail spesifikasi.
                </p>
              </div>

              <form onSubmit={handleSearch} className="relative w-full lg:w-[300px]">
                <input
                  type="text"
                  placeholder="Cari kode atau nama part..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full h-10 sm:h-11 pl-4 pr-11 rounded-xl bg-white border border-slate-200 text-xs text-[#071b38] outline-none focus:border-[#ffc107] focus:ring-2 focus:ring-[#ffc107]/10 transition"
                />
                <button type="submit" className="absolute right-4 top-3 sm:top-3.5 text-slate-400 cursor-pointer"><SearchIcon /></button>
              </form>
            </div>
          </FadeReveal>

          <FadeReveal delay={100}>
            <div className="flex gap-2 overflow-x-auto pb-3 mb-6 sm:mb-7 scrollbar-hide">
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`shrink-0 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-normal transition-all duration-300 border cursor-pointer ${
                      active ? "bg-[#071b38] border-[#071b38] text-[#ffc107]" : "bg-white border-slate-200 text-slate-500 hover:border-[#071b38] hover:text-[#071b38]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </FadeReveal>

          <FadeReveal delay={150}>
            <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="hidden lg:grid grid-cols-[220px_1fr_180px] bg-[#071b38] text-white divide-x divide-white/10">
                <div className="px-6 py-4 text-[10px] uppercase tracking-[0.16em] text-[#ffc107]">Nomor Part</div>
                <div className="px-6 py-4 text-[10px] uppercase tracking-[0.16em] text-slate-300">Nama Component</div>
                <div className="px-6 py-4 text-[10px] uppercase tracking-[0.16em] text-slate-300 text-center">Foto</div>
              </div>

              <div className="divide-y divide-slate-200">
                {spareParts.length > 0 ? (
                  spareParts.map((item) => (
                    <Link 
                      key={item.id} 
                      href={`/spare-parts/${item.id}`}
                      className="group relative grid grid-cols-1 lg:grid-cols-[220px_1fr_180px] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 hover:bg-[#fffdf5] transition-all duration-300 items-center block cursor-pointer"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ffc107] opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="p-4 sm:p-6">
                        <p className="lg:hidden text-[9px] uppercase tracking-[0.16em] text-[#b27b00] font-medium mb-1">Nomor Part</p>
                        <p className="text-xs font-mono font-bold text-[#071b38]">{item.part_number}</p>
                      </div>

                      <div className="p-4 sm:p-6">
                        <p className="lg:hidden text-[9px] uppercase tracking-[0.16em] text-slate-400 mb-1">Nama Component</p>
                        <h3 className="text-xs sm:text-sm text-[#071b38] font-medium leading-snug group-hover:text-[#b27b00] transition-colors">{item.name}</h3>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1">
                          {item.category} &bull; {item.brand || 'XCMG'} &bull; Klik untuk detail &rarr;
                        </p>
                      </div>

                      <div className="p-4 sm:p-6 flex justify-center">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 aspect-square rounded-2xl border-2 border-slate-200 bg-slate-100 overflow-hidden shrink-0 shadow-sm flex items-center justify-center p-1">
                          <img 
                            src={item.image ? `/${item.image.replace(/^\//, '')}` : 'https://via.placeholder.com/150'} 
                            alt={item.name} 
                            className="w-full h-full object-cover aspect-square rounded-xl group-hover:scale-105 transition-transform duration-500" 
                          />
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="py-16 sm:py-20 text-center">
                    <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center"><SearchIcon /></div>
                    <h3 className="mt-4 text-sm text-[#071b38] font-medium">Part tidak ditemukan</h3>
                    <p className="mt-1 text-xs text-slate-500">Coba gunakan kata kunci atau kategori lainnya.</p>
                  </div>
                )}
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* DIGITAL PARTS REFERENCE (DOWNLOAD & EXPLODED VIEW CARDS) */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 xl:px-16">
          <FadeReveal>
            <div className="max-w-2xl mb-8 sm:mb-12">
              <div className="flex items-center gap-2 sm:gap-2.5 mb-2 sm:mb-3">
                <span className="w-6 sm:w-7 h-[2px] bg-[#ffc107]" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#a97800] font-bold">
                  Digital Parts Reference
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#071b38] font-bold tracking-tight">
                Brosur & Exploded View
              </h2>
            </div>
          </FadeReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <FadeReveal delay={100}>
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200 shadow-sm flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-start mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#071b38] text-[#ffc107] flex items-center justify-center shadow-md">
                      <DownloadIcon />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#071b38] mb-2 sm:mb-3">Download Parts Brochure</h3>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed mb-6 sm:mb-8">
                    Simpan daftar referensi suku cadang untuk kebutuhan pengecekan kode dan kompatibilitas unit.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleDownloadCatalog}
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#071b38] text-white hover:bg-[#ffc107] hover:text-[#071b38] font-bold text-xs transition-all shadow cursor-pointer"
                  >
                    <DownloadIcon />
                    Download Brosur
                  </button>
                </div>
              </div>
            </FadeReveal>

            <FadeReveal delay={200}>
              <div className="bg-[#071b38] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-xl flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-start mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#ffc107] text-[#071b38] flex items-center justify-center shadow-md">
                      <EyeIcon />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3">Exploded View</h3>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6 sm:mb-8">
                    Lihat struktur komponen secara lebih detail untuk membantu identifikasi posisi dan hubungan antar spare parts.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleExplodedView}
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-white text-[#071b38] hover:bg-[#ffc107] font-bold text-xs transition-all shadow cursor-pointer"
                  >
                    <EyeIcon />
                    Buka Exploded View
                  </button>
                </div>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* SECTION: EXPLODED VIEW INTERAKTIF DINAMIS */}
      <section id="exploded-view-section" className="py-12 sm:py-16 md:py-24 bg-[#f7f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 xl:px-16">
          <FadeReveal>
            <div className="mb-8 sm:mb-10">
              <div className="flex items-center gap-2 sm:gap-2.5 mb-2">
                <span className="w-6 sm:w-7 h-[2px] bg-[#ffc107]" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#a97800] font-bold">
                  Exploded View
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#071b38] font-bold tracking-tight">
                Component Reference
              </h2>
            </div>
          </FadeReveal>

          {/* PILIHAN SPARE PART / ASSEMBLY (SCROLL HORIZONTAL) */}
          <FadeReveal delay={50}>
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide flex-nowrap">
              {availableAssemblies.map((asmName) => {
                const isActive = explodedSystem === asmName;
                return (
                  <button
                    key={asmName}
                    type="button"
                    onClick={() => {
                      setExplodedSystem(asmName);
                      setCurrentPage(1); // Reset ke halaman 1 saat ganti pilihan
                    }}
                    className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer shadow-sm ${
                      isActive 
                        ? "bg-[#ffc107] text-[#071b38] scale-105 shadow-md" 
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {asmName}
                  </button>
                );
              })}
            </div>
          </FadeReveal>

          <FadeReveal delay={100}>
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-[#071b38] px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#ffc107] font-bold block mb-0.5 sm:mb-1">{explodedSystem}</span>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">Interactive Diagram & Components</h3>
                </div>
              </div>

              <div className="p-4 sm:p-6 md:p-8">
                {/* GAMBAR EXPLODED VIEW */}
                <div className="relative w-full h-[280px] sm:h-[380px] md:h-[480px] bg-slate-100 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center">
                  <img
                    src={currentImage}
                    alt={explodedSystem}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-black/70 backdrop-blur-sm text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg">
                    Diagram Preview
                  </div>
                </div>

                <div className="mt-6 sm:mt-8 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[300px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-[10px] uppercase tracking-[0.16em] text-slate-400 font-bold">
                        <th className="py-2.5 sm:py-3 px-3 sm:px-4 w-20">No.</th>
                        <th className="py-2.5 sm:py-3 px-3 sm:px-4">Component</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {currentParts.length > 0 ? (
                        currentParts.map((part, idx) => (
                          <tr key={idx} className="hover:bg-slate-50 transition">
                            <td className="py-3 sm:py-4 px-3 sm:px-4 font-mono font-bold text-slate-400">{part.no || part.number || (indexOfFirstItem + idx + 1)}</td>
                            <td className="py-3 sm:py-4 px-3 sm:px-4 font-bold text-[#071b38]">{part.component || part.name || part.title}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="2" className="py-6 text-center text-slate-400 text-xs">
                            Komponen tidak ditemukan.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* PAGINATION CONTROLS */}
                {totalPages > 1 && (
                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 px-2">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        currentPage === 1 
                          ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" 
                          : "bg-white text-[#071b38] border-slate-300 hover:bg-slate-50 cursor-pointer"
                      }`}
                    >
                      &larr; Sebelumnya
                    </button>

                    <div className="flex items-center gap-1.5 overflow-x-auto">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`w-8 h-8 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center ${
                            currentPage === pageNumber
                              ? "bg-[#071b38] text-[#ffc107] shadow-sm"
                              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        currentPage === totalPages 
                          ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" 
                          : "bg-white text-[#071b38] border-slate-300 hover:bg-slate-50 cursor-pointer"
                      }`}
                    >
                      Selanjutnya &rarr;
                    </button>
                  </div>
                )}
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}