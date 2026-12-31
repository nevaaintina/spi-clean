import React, { useState, useEffect } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import AOS from 'aos';
import 'aos/dist/aos.css';

const categoryIcons = {
  "All": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  "Excavator": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {/* Rantai track & 4 roda */}
      <rect x="2" y="16" width="11" height="4.2" rx="2.1" strokeWidth="1.4" />
      <circle cx="4.3" cy="18.1" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="6.4" cy="18.1" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="18.1" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="10.6" cy="18.1" r="0.6" fill="currentColor" stroke="none" />
      {/* Dudukan putar (swing bearing) */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M5.5 16v-1.2h4V16" />
      {/* Bodi mesin belakang */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M2.6 14.8v-3.2c0-.6.5-1.1 1.1-1.1h2v4.3h-3.1z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M3.9 12.1h.6M3.9 13.3h.6" />
      {/* Kabin operator */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M5.7 14.8V8.8c0-1 .8-1.8 1.8-1.8h1.8l2.7 4.2v3.6H5.7z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M7.6 8.5v4.8" />
      {/* Boom naik ke atas */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M10.4 9.1l4.4-5.4 1.6 1.1-4.4 5.9" />
      {/* Engsel atas */}
      <circle cx="15.8" cy="4" r="1.2" strokeWidth="1.4" />
      {/* Arm turun ke bawah */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M16.8 4.8l4 7.2M15.4 5.2l3.8 7.5" />
      {/* Engsel bucket */}
      <circle cx="20.4" cy="12.6" r="0.9" strokeWidth="1.3" />
      {/* Bucket */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M20.2 13.5l-5.8 2.2c.6 1.6 2.1 2.7 3.8 2.5 1.4-.2 2.4-1.2 2.7-2.6l-.7-2.1z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M14.4 15.7l-1.2-.8" />
    </svg>
  ),
  "Wheel Loader": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {/* Knalpot belakang */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M4.2 11.2V9.3l-.7-.8" />
      {/* Bodi mesin belakang */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M1.8 14.8v-2.4c0-.8.7-1.4 1.5-1.4h3v2.5" />
      {/* Kabin & atap */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M5.8 7.5h4.8l.8 4.2-.8 2.1H6.3V7.5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M5.4 7.5h5.6" />
      {/* Sasis tengah penghubung */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M8.5 16.5h4.2" />
      {/* Lengan boom terangkat & silinder hidrolik */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M12.2 12.2l4.8-3.8 1.5-1.2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M13.2 13.3l3.2-2.2" />
      <circle cx="13.5" cy="8.2" r="0.7" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M14.2 8.2h2.8" />
      {/* Bucket depan terangkat */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M17.2 4.2l1.2 1.2h3.8l-2.6 2.8c-1.1.4-2.1-.3-2.4-1.5V4.2z" />
      {/* Roda belakang & depan */}
      <circle cx="5.2" cy="15.8" r="2.6" strokeWidth="1.4" />
      <circle cx="5.2" cy="15.8" r="0.9" strokeWidth="1.2" />
      <circle cx="15.2" cy="15.8" r="2.6" strokeWidth="1.4" />
      <circle cx="15.2" cy="15.8" r="0.9" strokeWidth="1.2" />
      {/* Garis tanah */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" d="M1.2 18.8h19.5" />
    </svg>
  ),
  "Motor Grader": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {/* Knalpot belakang */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M4.6 11.5V8.6l-.8-1" />
      {/* Bodi mesin belakang & kabin */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M1.8 14.2v-2.2c0-.3.2-.5.5-.5h4v2.7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M6.3 11.5V7.8c0-.3.2-.5.5-.5h4.8l-1.1 4.2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M8.6 9.1v2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M1.5 14.2h9" />
      {/* Rangka panjang ke depan */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M10.5 13.8l3.7-1.4 4.8 1.2" />
      {/* Blade tengah (moldboard) */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M14.2 11.7v4.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M13.2 14.2c-.8.4-.8 1.8.2 2h1.6" />
      {/* Attachment / blade depan */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M20.2 12.2l2.1 2.7v1.1" />
      {/* Dua roda belakang tandem & satu roda depan */}
      <circle cx="5.2" cy="15.8" r="1.9" strokeWidth="1.4" />
      <circle cx="5.2" cy="15.8" r="0.5" fill="currentColor" stroke="none" />
      <circle cx="9.4" cy="15.8" r="1.9" strokeWidth="1.4" />
      <circle cx="9.4" cy="15.8" r="0.5" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="15.8" r="1.9" strokeWidth="1.4" />
      <circle cx="19.5" cy="15.8" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  "Dump Truck": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {/* Muatan di atas bak */}
      <path
        fill="currentColor"
        stroke="none"
        d="M9.6 7.5c.3-.9 1.3-1.4 2.2-.9.6-.9 1.9-1.1 2.6-.2.7-.5 1.8-.3 2.2.4.7-.6 1.9-.5 2.4.3.7-.3 1.7.1 1.9 1h-11.3v-.6z"
      />
      {/* Topi / pelindung bak di atas kabin & bak belakang */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M3 6.2h5.5l2 1.8h10.7l1.3 3.2-5 1.8H8.6L7 7.2H3V6.2z" />
      {/* Rusuk-rusuk pada bak */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M9.5 9.2h10.5M10.5 9.2l.7 2.2M12.6 9.2l.7 2.2M14.7 9.2l.7 2.2M16.8 9.2l.7 2.2M18.9 9.2l.6 2" />
      {/* Kabin & bemper depan */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M2.5 14.8v-3c0-.5.4-.9.9-.9h3.4l.8-2.4c.2-.5.6-.8 1.1-.8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M4.2 10.9l.6-2.4H6.5v2.4" />
      {/* Grille depan */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" d="M2.5 12.2h1.3M2.5 13.3h1.3" />
      {/* Garis sasis bawah */}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M2.5 14.8h1.1M9.2 14.8h4.2" />
      {/* Roda depan & belakang */}
      <circle cx="6.4" cy="15.2" r="2.6" strokeWidth="1.4" />
      <circle cx="6.4" cy="15.2" r="0.9" strokeWidth="1.2" />
      <circle cx="16.2" cy="15.2" r="2.6" strokeWidth="1.4" />
      <circle cx="16.2" cy="15.2" r="0.9" strokeWidth="1.2" />
    </svg>
  ),
  "Bulldozer": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6.5 7.5V6.2c0-.4.3-.7.7-.7h2.6c.4 0 .7.3.7.7v1.3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.5 14v-2c0-.3.2-.5.5-.5h.5V8.2c0-.4.3-.7.7-.7h4.3l2.2 3.2h2.3c.5 0 .9.4.9.9v2.4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 9.2h2.8l1.4 2.1H7V9.2z" />
      <rect x="2.5" y="14" width="13.5" height="4.2" rx="2.1" strokeWidth="1.5" />
      <circle cx="5.2" cy="16.1" r="0.7" fill="currentColor" />
      <circle cx="9.25" cy="16.1" r="0.7" fill="currentColor" />
      <circle cx="13.3" cy="16.1" r="0.7" fill="currentColor" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 16.5h1.5l1.3-3.2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.2 10.5c0 .8.4 3.8 1.8 6.2h-2.5v-6.2h.7z" />
    </svg>
  ),
  "Mining Road": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9 4L6 20M15 4l3 16M12 5v3M12 11v3M12 17v2" />
    </svg>
  ),
};

const defaultCategoryIcon = (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);

export default function ProductIndex({ products = [], catalogPdfUrl = null }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Inisialisasi AOS dengan durasi animasi santai (2.2 detik)
  useEffect(() => {
    AOS.init({
      duration: 2200,
      once: false,
      easing: 'cubic-bezier(0.12, 1, 0.2, 1)',
    });
  }, []);

  const categories = [
    "Excavator",
    "Wheel Loader",
    "Motor Grader",
    "Dump Truck",
    "Bulldozer",
    "Mining Road",
  ];

  const categoryList = [
    { name: "All", icon: categoryIcons["All"] },
    ...categories.map((cat) => ({
      name: cat,
      icon: categoryIcons[cat] || defaultCategoryIcon,
    })),
  ];

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );

  const handleDownloadCatalog = () => {
    if (catalogPdfUrl) {
      window.open(`/${catalogPdfUrl.replace(/^\//, '')}`, "_blank");
    } else {
      alert("File katalog PDF utama belum tersedia. Silakan hubungi admin.");
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-[#ffc107] selection:text-[#0f2b5c] overflow-x-hidden">
      <Head title="Katalog Produk & Alat Berat - PT Servistama Pro Indonesia" />
      <Navbar />

      {/* HERO BANNER */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 scale-105 transition-transform duration-[4000ms]"
          style={{
            backgroundImage: `url('/images/hero-product.png')`,
          }}
          data-aos="zoom-out"
          data-aos-duration="3000"
        />
        <div className="absolute inset-0 bg-[#071b38]/30 z-10" />

        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20 py-24 sm:py-36 lg:py-48 min-h-[480px] sm:min-h-[660px] lg:min-h-[740px] flex items-center z-20">
          <div className="w-full max-w-[820px]" data-aos="fade-up" data-aos-duration="2400">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6" data-aos="fade-right" data-aos-delay="200">
              <span className="w-5 sm:w-7 h-[2.5px] sm:h-[3px] bg-[#ffc107]" />
              <span className="text-[11px] sm:text-sm md:text-[15px] font-extrabold tracking-[0.08em] text-[#ffc107] uppercase drop-shadow-md">
                KATALOG ALAT BERAT & PRODUK
              </span>
            </div>

            <h1 className="text-2xl sm:text-[50px] md:text-[60px] xl:text-[70px] leading-[1.12] sm:leading-[1.08] tracking-[-0.02em] font-semibold text-white drop-shadow-lg" data-aos="fade-up" data-aos-delay="400">
              Solusi Alat Berat & <br />
              <span className="text-[#ffc107] font-bold">Suku Cadang XCMG</span>
            </h1>

            <p className="mt-4 sm:mt-7 max-w-[680px] text-xs sm:text-[16px] md:text-[18px] leading-relaxed sm:leading-8 text-slate-100 font-medium drop-shadow-md" data-aos="fade-up" data-aos-delay="600">
              Temukan berbagai lini produk berkualitas tinggi untuk mendukung efisiensi dan produktivitas proyek pertambangan Anda.
            </p>

            <div className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4" data-aos="fade-up" data-aos-delay="800">
              <a
                href="#products"
                className="inline-flex items-center gap-2 sm:gap-3 bg-[#ffc107] hover:bg-[#e0a806] text-[#0f2b5c] px-5 sm:px-8 py-3 sm:py-4 rounded-xl text-xs sm:text-sm font-black shadow-lg transition-all duration-500 hover:-translate-y-1 cursor-pointer"
              >
                LIHAT PRODUK
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-5-5l5 5-5 5" />
                </svg>
              </a>

              <button
                type="button"
                onClick={handleDownloadCatalog}
                className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 hover:bg-white hover:text-[#0f2b5c] text-white border border-white/30 px-5 sm:px-8 py-3 sm:py-4 rounded-xl text-xs sm:text-sm font-black shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 cursor-pointer"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                </svg>
                DOWNLOAD PRODUCT SHOWCASE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section id="products" className="relative bg-white py-12 sm:py-16 lg:py-20">
        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-8 sm:mb-10" data-aos="fade-up">
            <div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-2 sm:mb-3">
                <span className="w-6 sm:w-7 h-[2px] bg-[#ffc107]" />
                <span className="text-[10px] sm:text-[11px] font-black tracking-[0.16em] uppercase text-[#0f2b5c]">
                  OUR PRODUCTS
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b5c] tracking-tight">
                Pilihan Alat Berat <span className="text-[#ffc107]">Berkualitas</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-slate-500 font-light">
              Pilih kategori untuk menemukan produk yang sesuai dengan kebutuhan proyek Anda.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex lg:grid lg:grid-cols-7 gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-visible pb-3 sm:pb-4 mb-8 sm:mb-12 scrollbar-hide" data-aos="fade-up" data-aos-delay="200">
            {categoryList.map((category) => {
              const active = selectedCategory === category.name;
              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => setSelectedCategory(category.name)}
                  className={`
                    shrink-0 lg:shrink flex items-center justify-center gap-2 px-4 lg:px-3 py-2.5 sm:py-3 rounded-xl border text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all duration-300 cursor-pointer
                    ${
                      active
                        ? "bg-[#0f2b5c] border-[#0f2b5c] text-[#ffc107] shadow-md"
                        : "bg-white border-slate-200 text-slate-600 hover:border-[#0f2b5c] hover:text-[#0f2b5c]"
                    }
                  `}
                >
                  <span className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${active ? "text-[#ffc107]" : "text-[#0f2b5c]"}`}>{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          {/* PRODUCT GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6" data-aos="fade-up" data-aos-duration="2400">
            {filteredProducts.map((product, idx) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group relative bg-slate-100 border border-slate-200 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-end h-[220px] sm:h-[300px] lg:h-[400px] text-center cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 150}
              >
                {/* Gambar Full Cover Card */}
                <div className="absolute inset-0 w-full h-full z-0">
                  <img
                    src={product.image ? `/${product.image}` : "https://via.placeholder.com/300"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Overlay Informasi (Default bersih hanya gambar. Teks judul dan sedikit deskripsi muncul saat di-hover/disentuh kursor) */}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6 bg-gradient-to-t from-[#0b2348] via-[#0b2348]/95 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out flex flex-col items-center justify-end text-center z-20">
                  <h3 className="text-xs sm:text-base font-bold text-white tracking-wide mb-1 line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200 font-light leading-relaxed mb-2 line-clamp-2">
                    {product.overview || product.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-black text-[#ffc107]">
                    Lihat Produk <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-16 text-center" data-aos="fade">
              <h3 className="text-base font-bold text-[#0f2b5c]">Produk tidak ditemukan</h3>
              <p className="mt-1 text-xs text-slate-400 font-light">Belum ada produk pada kategori ini.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}