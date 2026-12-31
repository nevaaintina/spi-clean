import React, { useEffect, useRef, useState } from 'react';
import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';

// 1. KOMPONEN HERO BANNER
function AnimatedHeroBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 150);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative h-[80vh] sm:h-screen w-full flex items-center justify-start overflow-hidden border-b-2 border-slate-300">
            {/* Background Zoom-Out Halus */}
            <img 
                src="/images/hero-esg.png" 
                alt="Hero HSE Background"
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2500ms] ease-[cubic-bezier(0.12,1,0.2,1)] ${
                    isVisible ? 'scale-100' : 'scale-115'
                }`}
            />
            {/* Overlay Gradien Putih Halus */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/45 to-transparent" />
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-12 lg:px-16 w-full pt-16">
                <div 
                    className={`transition-all duration-[2000ms] ease-[cubic-bezier(0.12,1,0.2,1)] ${
                        isVisible 
                            ? 'opacity-100 translate-y-0 scale-100' 
                            : 'opacity-0 translate-y-24 scale-95'
                    }`}
                >
                    <h1 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight drop-shadow-sm leading-tight text-[#0f2b5c]">
                        Safety First
                    </h1>
                </div>

                <div 
                    className={`transition-all duration-[2200ms] delay-300 ease-[cubic-bezier(0.12,1,0.2,1)] ${
                        isVisible 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-20'
                    }`}
                >
                    <p className="mt-3 sm:mt-4 text-xs sm:text-xl text-slate-700 max-w-2xl font-medium leading-relaxed drop-shadow-sm">
                        Prioritas utama PT Servistama Pro Indonesia adalah keselamatan setiap pekerja, kepatuhan regulasi lingkungan, dan kesehatan operasional tanpa kompromi.
                    </p>
                </div>
            </div>
        </section>
    );
}

// 2. KOMPONEN 8 SECTION PROGRAM HSE
function AnimatedHseSection({ program, isEven }) {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.15,
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section 
            ref={sectionRef}
            className="relative min-h-auto sm:min-h-screen w-full flex items-center justify-center py-12 sm:py-20 px-4 sm:px-12 lg:px-16 overflow-hidden"
        >
            <img 
                src={program.bgImage} 
                alt={`Background ${program.heading}`}
                className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] z-[1]" />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white z-[2] pointer-events-none opacity-90" />

            <div className="relative z-10 max-w-7xl mx-auto w-full">
                <div className={`flex flex-col lg:items-center gap-8 sm:gap-12 lg:gap-20 ${
                    isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}>
                    
                    <div 
                        className={`w-full lg:w-1/2 flex justify-center transition-all duration-[2000ms] ease-[cubic-bezier(0.12,1,0.2,1)] ${
                            isVisible 
                                ? 'opacity-100 translate-x-0 scale-100' 
                                : isEven 
                                    ? 'opacity-100 sm:opacity-0 sm:translate-x-36 sm:scale-90' 
                                    : 'opacity-100 sm:opacity-0 sm:-translate-x-36 sm:scale-90'
                        }`}
                    >
                        <div className="relative w-full max-w-[500px] p-3 sm:p-8">
                            <svg 
                                className={`absolute -top-1 -bottom-1 ${isEven ? '-right-1 -left-3' : '-left-1 -right-3'} h-[calc(100%+8px)] w-[calc(100%+16px)] pointer-events-none transition-transform duration-1000 ease-in-out ${
                                    isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                                }`}
                                viewBox="0 0 530 430" 
                                fill="none" 
                                xmlns="http://www.w3.org/2000/svg"
                                preserveAspectRatio="none"
                            >
                                <path 
                                    d="M 40 16 C 16 16 16 40 16 70 V 350 C 16 380 40 404 70 404 H 460 C 490 404 514 380 514 350 V 70 C 514 40 490 16 460 16 H 120" 
                                    stroke="#ffc107" 
                                    strokeWidth="4" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                />
                            </svg>

                            <div className="relative rounded-xl sm:rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-slate-200 group z-10">
                                <img 
                                    src={program.image} 
                                    alt={program.heading}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>

                    <div 
                        className={`w-full lg:w-1/2 flex flex-col justify-center transition-all duration-[2200ms] delay-200 ease-[cubic-bezier(0.12,1,0.2,1)] ${
                            isVisible 
                                ? 'opacity-100 translate-y-0' 
                                : 'opacity-100 sm:opacity-0 sm:translate-y-28'
                        }`}
                    >
                        <h2 className="text-xl sm:text-4xl lg:text-4xl xl:text-5xl font-black text-[#0f2b5c] leading-tight mb-3 sm:mb-6">
                            {program.heading}
                        </h2>

                        <p className="text-xs sm:text-base lg:text-lg text-slate-700 leading-relaxed font-normal text-justify">
                            {program.desc}
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}

// 3. KOMPONEN GALLERY BERJALAN OTOMATIS (MENYESUAIKAN JUMLAH DATA DARI DATABASE)
function HseGallerySection({ hseGalleries = [] }) {
    const galleryScrollRef = useRef(null);
    const [selectedMedia, setSelectedMedia] = useState(null);

    // Jika data kurang dari 4, tampilkan apa adanya tanpa duplikasi berlebih agar tidak numpuk
    const duplicatedGalleries = hseGalleries.length > 0 && hseGalleries.length < 4 
        ? hseGalleries 
        : [...hseGalleries, ...hseGalleries];

    useEffect(() => {
        const scrollContainer = galleryScrollRef.current;
        if (!scrollContainer || hseGalleries.length === 0) return;

        let animationFrameId;
        const scrollSpeed = 0.6;

        const autoScroll = () => {
            if (scrollContainer) {
                scrollContainer.scrollLeft += scrollSpeed;
                if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
                    scrollContainer.scrollLeft = 0;
                }
            }
            animationFrameId = requestAnimationFrame(autoScroll);
        };

        animationFrameId = requestAnimationFrame(autoScroll);

        const handleMouseEnter = () => cancelAnimationFrame(animationFrameId);
        const handleMouseLeave = () => {
            animationFrameId = requestAnimationFrame(autoScroll);
        };

        scrollContainer.addEventListener('mouseenter', handleMouseEnter);
        scrollContainer.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationFrameId);
            if (scrollContainer) {
                scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
                scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [hseGalleries]);

    if (hseGalleries.length === 0) {
        return null; 
    }

    return (
        <section className="relative w-full bg-white py-12 sm:py-20 px-4 sm:px-12 lg:px-16 border-t border-slate-200 overflow-hidden">
            <div className="max-w-7xl mx-auto w-full">
                
                <div className="mb-6 sm:mb-8">
                    <span className="text-[10px] sm:text-xs font-black tracking-widest text-[#0284c7] uppercase bg-sky-50 px-2.5 sm:px-3 py-1 rounded-none border-l-4 border-[#0284c7] inline-block mb-1 sm:mb-2">
                        Dokumentasi
                    </span>
                    <h2 className="text-xl sm:text-4xl font-black text-[#0f2b5c] tracking-tight">
                        Galeri HSE
                    </h2>
                </div>

                <div 
                    ref={galleryScrollRef}
                    className="flex overflow-x-hidden gap-4 sm:gap-6 pb-4 select-none cursor-grab active:cursor-grabbing"
                >
                    {duplicatedGalleries.map((item, idx) => {
                        const isVid = item.media_type?.toLowerCase().includes('video') || item.file_path?.endsWith('.mp4');
                        const filePath = item.file_path ? (item.file_path.startsWith('http') ? item.file_path : `/${item.file_path}`) : '';

                        return (
                            <div 
                                key={idx}
                                onClick={() => setSelectedMedia(item)}
                                className="flex-shrink-0 w-[280px] sm:w-[360px] lg:w-[400px] snap-start group cursor-pointer"
                            >
                                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden rounded-none border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300">
                                    {isVid ? (
                                        <video src={filePath} className="w-full h-full object-cover pointer-events-none" />
                                    ) : (
                                        <img 
                                            src={filePath || '/images/placeholder.jpg'} 
                                            alt="Dokumentasi HSE" 
                                            className="w-full h-full object-cover rounded-none transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                        <p className="text-white text-xs sm:text-sm font-bold truncate">{item.category}</p>
                                    </div>
                                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ffc107] transition-colors duration-300 pointer-events-none rounded-none" />
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

            {/* MODAL LIGHTBOX FULL LAYAR */}
            {selectedMedia && (
                <div 
                    className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
                    onClick={() => setSelectedMedia(null)}
                >
                    <div 
                        className="relative max-w-5xl w-full flex flex-col items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative inline-block max-w-full rounded-2xl overflow-hidden shadow-2xl">
                            <button 
                                onClick={() => setSelectedMedia(null)}
                                aria-label="Tutup Tampilan Penuh"
                                className="absolute top-3 right-3 text-white hover:text-[#ffc107] bg-black/60 hover:bg-black/80 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer z-50"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {selectedMedia.media_type?.toLowerCase().includes('video') || selectedMedia.file_path?.endsWith('.mp4') ? (
                                <video src={selectedMedia.file_path.startsWith('http') ? selectedMedia.file_path : `/${selectedMedia.file_path}`} className="max-w-full max-h-[75vh] object-contain rounded-2xl block" controls autoPlay />
                            ) : (
                                <img 
                                    src={selectedMedia.file_path.startsWith('http') ? selectedMedia.file_path : `/${selectedMedia.file_path}`} 
                                    alt={selectedMedia.category} 
                                    className="max-w-full max-h-[75vh] object-contain rounded-2xl select-none block"
                                />
                            )}
                        </div>

                        <div className="mt-4 text-center">
                            <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.12em] text-[#ffc107] uppercase">
                                HSE DOCUMENTATION
                            </span>
                            <h3 className="text-white text-sm sm:text-base font-bold mt-1">{selectedMedia.category}</h3>
                            {selectedMedia.description && (
                                <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl mx-auto">{selectedMedia.description}</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default function Hse({ hseGalleries = [] }) {
    const hsePrograms = [
        {
            heading: "General Safety Talk (GST): Membangun Budaya K3 Secara Berkelanjutan",
            desc: "General Safety Talk (GST) merupakan forum pertemuan berkala antara pihak pengawas dan seluruh karyawan guna menegaskan kembali pentingnya Keselamatan dan Kesehatan Kerja (K3) di lingkungan operasional. Sebagai mitra kerja BSS yang berkomitmen terhadap keselamatan kerja, kami secara rutin menghadiri agenda ini setiap awal bulan sebagai langkah strategis dalam memitigasi risiko kerja.",
            image: "/images/hseprog1.jpeg",
            bgImage: "/images/HSE-01.png"
        },
        {
            heading: "Komite Keselamatan Pertambangan (KKP): Sinergi & Koordinasi Antar Mitra",
            desc: "Pertemuan rutin Komite Keselamatan Pertambangan (KKP) diselenggarakan setiap bulan bersama seluruh mitra kerja BSS. Forum ini menjadi sarana diskusi strategis dalam membahas isu-isu keselamatan di area operasional pertambangan, sekaligus wadah pemantauan dan evaluasi progres program kerja HSE dari masing-masing mitra kerja demi terciptanya standardisasi operasional yang unggul.",
            image: "/images/hseprog2.jpeg",
            bgImage: "/images/HSE-02.jpeg"
        },
        {
            heading: "Pertemuan 5 Menit (P5M): Pengarahan Singkat untuk Keselamatan Kerja",
            desc: "P5M (Pertemuan / Pembicaraan 5 Menit) adalah sesi briefing harian yang wajib dilaksanakan sebelum seluruh aktivitas pekerjaan dimulai. Melalui sesi singkat ini, pengawas memberikan instruksi kerja teknis serta mengingatkan kembali kepatuhan terhadap standar keselamatan dan kesehatan kerja (K3), memastikan setiap personil memulai pekerjaan dalam kondisi siap dan sadar bahaya.",
            image: "/images/hseprog3.jpeg",
            bgImage: "/images/HSE-03.png"
        },
        {
            heading: "Sosialisasi Kebijakan K3: Penyelarasan Standar Keselamatan Operasional",
            desc: "Kegiatan sosialisasi kebijakan keselamatan diselenggarakan secara berkelanjutan guna memastikan seluruh personil memahami dan mematuhi regulasi K3 yang ditetapkan oleh BSS. Langkah ini merupakan perwujudan komitmen nyata dalam menyelaraskan visi keselamatan perusahaan dengan implementasi praktis di lapangan.",
            image: "/images/hseprog4.jpeg",
            bgImage: "/images/HSE-04.png"
        },
        {
            heading: "Pemeriksaan & Pengecekan Harian (P2H): Kesiapan Unit Menjelang Operasi",
            desc: "P2H merupakan prosedur inspeksi wajib yang dilaksanakan oleh setiap pengemudi atau operator sebelum mengoperasikan unit armada, khususnya unit Light Vehicle (LV) operasional. Pengecekan berkala ini bertujuan memastikan seluruh sarana mobilisasi berada dalam kondisi prima, layak operasi, serta aman digunakan dalam aktivitas kerja sehari-hari.",
            image: "/images/hseprog5.jpeg",
            bgImage: "/images/HSE-05.jpeg"
        },
        {
            heading: "Pelatihan Berkala: Penguatan Kapasitas dan Kompetensi Personel",
            desc: "Kami senantiasa berpartisipasi aktif dalam rangkaian kegiatan training dan pembekalan keselamatan yang diselenggarakan oleh pihak site. Program ini berfokus pada peningkatan keahlian, penyegaran pemahaman prosedur darurat, serta penanaman standar profesionalisme kerja demi mendukung keselamatan tanpa kompromi.",
            image: "/images/hseprog6.jpeg",
            bgImage: "/images/HSE-06.png"
        },
        {
            heading: "Fatigue Test: Menjaga Kebugaran Fisik dan Fokus Kerja Personel",
            desc: "Fatigue test merupakan prosedur pengujian kesehatan harian untuk memonitor tingkat kelelahan fisik maupun kesiapan mental tenaga kerja sebelum bertugas. Melalui pemeriksaan tekanan darah menggunakan tensimeter serta pemantauan kondisi fisik, program ini memastikan seluruh pekerja beroperasi dalam kondisi fit dan bebas dari risiko kelelahan ekstrem di area kerja.",
            image: "/images/hseprog7.jpeg",
            bgImage: "/images/HSE-07.png"
        },
        {
            heading: "Alcohol Test: Disiplin dan Kesiapan Penuh Tanpa Kompromi",
            desc: "Pemeriksaan skrining alkohol dilakukan secara berkala dan ketat untuk memastikan tidak ada personil yang bekerja di bawah pengaruh alkohol maupun zat terlarang. Pengujian ini merupakan langkah protektif fundamental dalam menjamin kewaspadaan penuh serta menekan potensi insiden kerja hingga tingkat zero accident.",
            image: "/images/hseprog8.jpeg",
            bgImage: "/images/HSE-08.jpeg"
        }
    ];

    return (
        <div className="min-h-screen bg-white text-[#0f2b5c] font-sans selection:bg-[#ffc107] selection:text-[#0f2b5c] overflow-x-hidden">
            <Head title="Health, Safety & Environment (HSE) - PT Servistama Pro Indonesia" />
            <Navbar />

            {/* HERO BANNER SECTION */}
            <AnimatedHeroBanner />

            {/* LIST 8 SECTION PROGRAM HSE */}
            <div className="flex flex-col w-full">
                {hsePrograms.map((program, index) => (
                    <AnimatedHseSection 
                        key={index}
                        program={program}
                        isEven={index % 2 === 1}
                    />
                ))}
            </div>

            {/* SECTION GALLERY */}
            <HseGallerySection hseGalleries={hseGalleries} />

            <Footer />
        </div>
    );
}