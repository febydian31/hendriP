"use client";
import { useEffect, useState } from "react";

// Extract file ID from Google Drive share URL
function getDriveId(shareUrl: string): string {
  const match = shareUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : "";
}

const FILE_ID = getDriveId(
  "https://drive.google.com/file/d/1E1x4m91_48HTHIr8lives2lt1vNAICD2/view?usp=sharing"
);

// Multiple URL formats to try – browser will try src first, then fallback via onError
const PROFILE_URLS = [
  `https://lh3.googleusercontent.com/d/${FILE_ID}`,
  `https://drive.google.com/thumbnail?id=${FILE_ID}&sz=w600`,
  `https://drive.google.com/uc?export=view&id=${FILE_ID}`,
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleImgError = () => {
    if (imgIndex < PROFILE_URLS.length - 1) {
      setImgIndex((prev) => prev + 1);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-slate-50/60 to-sky-50/40"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-sky-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-slate-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-100/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-28 md:py-0">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-8">
          {/* Left – Text Content */}
          <div
            className={`flex-1 text-center md:text-left transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-800 mb-4">
              Hai, Saya{" "}
              <span className="gradient-text">Hendri</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">
              Profesional muda berpengalaman di industri F&B, coffee, dan{" "}
              <span className="font-semibold text-[#0f6fad]">customer service</span>,
              siap memberikan pelayanan terbaik dan hasil kerja yang profesional. ☕
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                id="btn-resume"
                href="/resume.pdf"
                download
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#1e3a5f] to-[#0f6fad] text-white font-semibold px-7 py-3.5 rounded-2xl shadow-lg shadow-slate-300/50 hover:shadow-slate-400/50 hover:scale-105 transition-all duration-200"
              >
                <svg className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </a>
              <a
                id="btn-contact-hero"
                href="#contact"
                className="inline-flex items-center gap-2 border-2 border-[#1e3a5f]/40 text-[#1e3a5f] font-semibold px-7 py-3.5 rounded-2xl hover:bg-slate-50 hover:border-[#1e3a5f] hover:scale-105 transition-all duration-200"
              >
                Hubungi Saya
              </a>
            </div>
          </div>

          {/* Right – Profile Photo */}
          <div
            className={`flex-shrink-0 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative">
              {/* Outer ring gradient */}
              <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-br from-[#1e3a5f] via-[#0f6fad] to-[#0891b2] shadow-2xl shadow-sky-300/40">
                {/* Inner white ring */}
                <div className="w-full h-full rounded-full p-1 bg-white">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={imgIndex}
                      src={PROFILE_URLS[imgIndex]}
                      alt="Foto profil Hendri"
                      onError={handleImgError}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                      crossOrigin="anonymous"
                    />
                  </div>
                </div>
              </div>
              {/* Decorative dots */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-sky-200 rounded-full opacity-60" />
              <div className="absolute top-8 -right-6 w-4 h-4 bg-[#0891b2] rounded-full opacity-50" />
              <div className="absolute -bottom-3 left-8 w-5 h-5 bg-slate-300 rounded-full opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
