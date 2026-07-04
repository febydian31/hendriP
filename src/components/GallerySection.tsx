"use client";
import { useState } from "react";

// Extract file ID from Google Drive share URL
function getDriveId(shareUrl: string): string {
  const match = shareUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : "";
}

// Multiple URL formats with fallback
function getDriveUrls(shareUrl: string): string[] {
  const id = getDriveId(shareUrl);
  return [
    `https://lh3.googleusercontent.com/d/${id}`,
    `https://drive.google.com/thumbnail?id=${id}&sz=w800`,
    `https://drive.google.com/uc?export=view&id=${id}`,
  ];
}

const rawGallery = [
  "https://drive.google.com/file/d/1G_8cID0KlWaVtoMk8j7Eb4TMvLlzYswN/view?usp=sharing",
  "https://drive.google.com/file/d/1mJFIAXqm5NkJl-0eXC6IHXTxuW0mzuqt/view?usp=sharing",
  "https://drive.google.com/file/d/1BJvWQJOzMuVhxvbvl2gusPhd-QOtM7Ov/view?usp=sharing",
  "https://drive.google.com/file/d/1dSKbRvsIv1j-n75L9l5zFNDBoc1RrpP5/view?usp=sharing",
  "https://drive.google.com/file/d/1DPJJI0jbWIM0tEQQtM6EBL0beSwT84Rx/view?usp=sharing",
];

const galleryItems = rawGallery.map((url, i) => ({
  urls: getDriveUrls(url),
  alt: `Kegiatan coffee shop ${i + 1}`,
}));

/** Single gallery image with automatic URL fallback */
function GalleryImage({
  urls,
  alt,
  className,
}: {
  urls: string[];
  alt: string;
  className: string;
}) {
  const [idx, setIdx] = useState(0);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={idx}
      src={urls[idx]}
      alt={alt}
      onError={() => idx < urls.length - 1 && setIdx((p) => p + 1)}
      referrerPolicy="no-referrer"
      crossOrigin="anonymous"
      className={className}
    />
  );
}

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<string[] | null>(null);

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 bg-gradient-to-br from-sky-50/60 via-white to-slate-50/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-5">
            Galeri <span className="gradient-text">Kegiatan</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#0891b2] rounded-full mx-auto mb-4" />
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            Sekilas momen dari perjalanan karier saya di dunia kopi
          </p>
        </div>

        {/*
          Responsive uniform grid:
          Mobile  (< 640px) : 1 col
          Tablet  (≥ 640px) : 2 col
          Desktop (≥ 1024px): 3 col — all cards same height
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              id={`gallery-${i}`}
              onClick={() => setLightbox(item.urls)}
              className="relative overflow-hidden rounded-2xl cursor-pointer h-56 sm:h-60 lg:h-64 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group bg-slate-100"
            >
              <GalleryImage
                urls={item.urls}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          id="lightbox-overlay"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <GalleryImage
              urls={lightbox}
              alt="Lightbox preview"
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />
          </div>
          <button
            id="lightbox-close"
            aria-label="Tutup lightbox"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors text-lg"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
