import React from "react";

/* =========================================================
   INLINE SVG ICONS
   ========================================================= */
const IconTarget = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const IconHandshake = (props) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="4.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Manset lengan kiri */}
    <rect x="10" y="25" width="14" height="32" rx="3.5" transform="rotate(27 17 41)" />
    {/* Manset lengan kanan */}
    <rect x="76" y="25" width="14" height="32" rx="3.5" transform="rotate(-22 83 41)" />

    {/* Pergelangan atas kiri ke tengah */}
    <path d="M29 31 C34 33, 39 35, 45 34" />
    {/* Pergelangan atas kanan ke jempol */}
    <path d="M72 31 C64 33, 56 30, 50 32 C45 34, 41 37, 38 41 C37 44, 38 49, 41 51 C44 52, 47 47, 50 43 C52 41, 55 43, 60 47 L71 57" />

    {/* Sisi bawah pergelangan kiri ke jari */}
    <path d="M20 51 C22 53, 24 55, 26 57" />
    {/* Sisi bawah pergelangan kanan ke bawah telapak */}
    <path d="M80 51 C76 54, 73 56, 70 59" />

    {/* 4 ruas jari tangan kiri yang menekuk di kiri bawah */}
    <path d="M26 57 C23 60, 26 65, 30 62 C33 59, 30 54, 26 57 Z" />
    <path d="M31 62 C28 65, 31 70, 35 67 C38 64, 35 59, 31 62 Z" />
    <path d="M36 67 C33 70, 36 75, 40 72 C43 69, 40 64, 36 67 Z" />
    <path d="M41 72 C38 75, 41 79, 45 76 C48 73, 45 69, 41 72 Z" />

    {/* Jari-jari tangan kanan yang melengkung ke kanan bawah */}
    <path d="M45 76 L49 79 C52 81, 56 78, 53 74 L48 69" />
    <path d="M53 74 C56 77, 61 74, 58 70 L53 65" />
    <path d="M58 70 C61 73, 66 70, 63 66 L58 61" />
    <path d="M63 66 C66 69, 71 65, 68 61 L63 56" />
  </svg>
);

const IconHeartHand = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Garis Hati (di belakang tangan) */}
    <path d="M12 20.5 19 13.5" />
    <path d="M3.8 11.2C2 8.7 2.8 5.3 5.5 4.1 8 3 10.6 4.1 12 6.2c1.4-2.1 4-3.2 6.5-2.1 2.7 1.2 3.5 4.6 1.7 7.1l-1.2 1.3" />
    <path d="M10.5 19 12 20.5" />

    {/* Titik aksen kecil di kanan bawah hati */}
    <circle cx="17.5" cy="15" r="0.6" fill="currentColor" stroke="none" />

    {/* Bentuk Tangan (di depan hati) */}
    <path d="M4.2 15.8 3.2 16.8l3.5 3.5 1-1c1.2.4 2.6.1 3.5-.8l5-5c.6-.6.6-1.5 0-2.1s-1.5-.6-2.1 0l-1.2 1.2" />
    {/* Jari-jari */}
    <path d="M12.9 12.6 15 10.5c.6-.6.6-1.5 0-2.1s-1.5-.6-2.1 0l-2.4 2.4" />
    <path d="M10.5 10.8 12.6 8.7c.6-.6.6-1.5 0-2.1s-1.5-.6-2.1 0L7.8 9.3" />
    <path d="M7.8 9.3 6.7 8.2c-.6-.6-1.5-.6-2.1 0-.4.4-.5 1-.3 1.5l1.5 3.6c.2.5.1 1.1-.3 1.5l-1.3 1" />
    {/* Garis lipatan jari */}
    <path d="M10.8 14.7 12.9 12.6" />
    <path d="M8.7 12.9 10.5 10.8" />
  </svg>
);

const IconShieldCheck = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const IconGear = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3v2.2M12 18.8V21M21 12h-2.2M5.2 12H3M18.1 5.9l-1.6 1.6M7.5 16.5l-1.6 1.6M18.1 18.1l-1.6-1.6M7.5 7.5 5.9 5.9" />
  </svg>
);

const IconQuote = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M9.6 6.4C6.4 7.6 4.5 10 4.5 13.2c0 2.7 1.7 4.4 3.8 4.4 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.2-3-2.9-3.1-.1-1.5.9-3 2.9-3.8L9.6 6.4Zm9 0C15.4 7.6 13.5 10 13.5 13.2c0 2.7 1.7 4.4 3.8 4.4 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.2-3-2.9-3.1-.1-1.5.9-3 2.9-3.8l-1-1Z" />
  </svg>
);

const IconClipboardCheck = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 14l2 2 4-4" />
  </svg>
);

const IconLightbulb = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .4 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

/* =========================================================
   COMPONENT
   ========================================================= */
export default function VisionMission() {
  const missions = [
    { 
      icon: IconGear, 
      text: "Menyediakan jasa servis dan suku cadang alat berat terbaik serta terlengkap." 
    },
    { 
      icon: IconHandshake, 
      text: "Membangun layanan berbasis konsumen dan memberikan solusi sesuai kebutuhan pelanggan." 
    },
    { 
      icon: IconShieldCheck, 
      text: "Menjaga dan meningkatkan kualitas pelayanan secara berkesinambungan." 
    },
  ];

  const coreValues = [
    { 
      icon: IconHeartHand, 
      title: "Honest", 
      desc: "Melayani klien dengan kejujuran." 
    },
    { 
      icon: IconShieldCheck, 
      title: "Integrity", 
      desc: "Bertanggung jawab atas setiap tindakan." 
    },
    { 
      icon: IconTarget, 
      title: "Perseverance", 
      desc: "Tekun mencapai tujuan jangka panjang." 
    },
    { 
      icon: IconClipboardCheck, 
      title: "Respect", 
      desc: "Menghargai klien dengan proses terarah." 
    },
    { 
      icon: IconLightbulb, 
      title: "Open-minded", 
      desc: "Menerima masukan demi evaluasi layanan." 
    },
  ];

  return (
    <section className="bg-[#F8FAFC] pt-8 pb-16 md:pt-10 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* BARIS ATAS: Visi & Misi Dibuat Sejajar 1 Baris di Mobile (grid-cols-2) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2">
          
         {/* 1. VISION */}
         <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#0F2B5C] p-3.5 sm:p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC107]/50 hover:shadow-2xl hover:shadow-[#0F2B5C]/30">
           <div className="flex flex-col h-full justify-between">
             <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FFC107]">
               Our Vision
             </h3>

             <div className="my-auto py-2 sm:py-4">
               <p className="text-xs sm:text-lg font-normal leading-relaxed text-white/95">
                 Menjadi perusahaan penyedia jasa servis dan suku cadang alat berat terlengkap dan terbesar dengan pelayanan terbaik di Indonesia.
               </p>
             </div>
           </div>
         </div> 

         {/* 2. MISSION */}
         <div className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-[#E2E8F0] bg-white p-3.5 sm:p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC107] hover:shadow-2xl hover:shadow-[#0F2B5C]/10">
           <div>
             <h3 className="mb-3 sm:mb-5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FFC107]">
               Our Mission
             </h3>
             <ul className="space-y-2.5 sm:space-y-4">
               {missions.map((m, i) => {
                 const Icon = m.icon;
                 return (
                   <li key={i} className="flex items-start gap-2 sm:gap-3.5">
                     <span className="mt-0.5 flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2B5C]/5 text-[#0F2B5C] transition-colors duration-300 group-hover:bg-[#FFC107] group-hover:text-[#0F2B5C]">
                       <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                     </span>
                     <span className="text-[11px] sm:text-sm font-medium leading-relaxed text-[#64748B] transition-colors duration-300 group-hover:text-[#0F2B5C]">
                       {m.text}
                     </span>
                   </li>
                 );
               })}
             </ul>
           </div>
         </div>

        </div> 

        {/* BARIS KEDUA: CORE VALUES (HIPRO) */}
        <div className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC107] hover:shadow-2xl hover:shadow-[#0F2B5C]/10">
          <h3 className="mb-4 sm:mb-5 text-xs font-bold uppercase tracking-widest text-[#FFC107]">
            Core Values (HIPRO)
          </h3>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 lg:grid-cols-5 sm:gap-4">
            {coreValues.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col rounded-xl border border-transparent bg-[#F8FAFC] p-3 sm:p-4 transition-all duration-300 hover:border-[#FFC107]/40 hover:bg-[#0F2B5C]/5"
                >
                  <div className="mb-2 sm:mb-3 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-[#0F2B5C]/10 text-[#0F2B5C] transition-all duration-300 group-hover:bg-[#0F2B5C] group-hover:text-[#FFC107]">
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#0F2B5C]">{v.title}</p>
                  <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs leading-tight sm:leading-snug text-[#64748B]">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* BARIS KETIGA: BUSINESS PHILOSOPHY (BANNER HORIZONTAL) */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F2B5C] p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC107]/50 hover:shadow-2xl hover:shadow-[#0F2B5C]/30">
          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#FFC107]/10 blur-2xl transition-all duration-500 group-hover:bg-[#FFC107]/20" />
          
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
            <IconQuote className="h-10 w-10 shrink-0 text-[#FFC107] transition-transform duration-300 group-hover:scale-110" />
            <div>
              <h3 className="mb-1 text-xs font-bold uppercase tracking-widest text-[#FFC107]">
                Business Philosophy
              </h3>
              <p className="text-base italic leading-relaxed text-white/90">
                &ldquo;Delivering excellence in heavy equipment support and spare parts, grounded in honesty, integrity, and continuous service improvement.&rdquo;
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}