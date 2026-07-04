"use client";

const experiences = [
  {
    role: "Barista",
    company: "Canie Coffee",
    period: "September 2025 – Februari 2026",
    icon: "☕",
    tags: ["Barista", "Coffee Art", "Customer Service"],
    desc: "Menyajikan berbagai minuman kopi berkualitas tinggi, menjaga kebersihan area kerja, dan memberikan pelayanan terbaik kepada pelanggan.",
    color: "from-[#1e3a5f] to-[#0f6fad]",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    role: "Promotor",
    company: "Indosat Ooredoo",
    period: "Februari 2022 – September 2022",
    icon: "📱",
    tags: ["Promosi", "Sales", "Komunikasi"],
    desc: "Mempromosikan produk Indosat kepada calon pelanggan, menjelaskan manfaat produk secara persuasif, dan mencapai target penjualan.",
    color: "from-[#0f6fad] to-[#0891b2]",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
  },
  {
    role: "Koki, Barista, Kasir & Server",
    company: "Bento Kopi",
    period: "September 2018 – Agustus 2021",
    icon: "🍳",
    tags: ["Multi-role", "Barista", "Kitchen", "Kasir"],
    desc: "Menjalankan berbagai peran secara bersamaan dalam lingkungan café yang dinamis – memasak, menyeduh kopi, melayani kasir, dan mengantar pesanan.",
    color: "from-[#155e75] to-[#0f6fad]",
    bg: "bg-slate-50",
    border: "border-slate-100",
  },
  {
    role: "Koordinator & Trainer",
    company: "Parsamosier Cafe",
    period: "Januari 2023 – Juli 2023",
    icon: "👨‍🏫",
    tags: ["Leadership", "Training", "Koordinasi"],
    desc: "Mengoordinasikan operasional café sehari-hari dan melatih staf baru dalam standar pelayanan, pembuatan kopi, dan prosedur kerja.",
    color: "from-[#1e3a5f] to-[#155e75]",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    role: "SPB Event (Perbantuan)",
    company: "Matahari",
    period: "Event-based",
    icon: "🏪",
    tags: ["Event", "Sales", "Retail"],
    desc: "Bertugas sebagai Sales Promotion Boy (SPB) dalam berbagai event retail Matahari, membantu promosi produk dan meningkatkan customer engagement.",
    color: "from-[#0f6fad] to-[#0891b2]",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-5">
            Pengalaman <span className="gradient-text">Kerja</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#0891b2] rounded-full mx-auto" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {experiences.map((exp, i) => (
            <div
              key={`${exp.company}-${i}`}
              id={`exp-${i}`}
              className={`group relative ${exp.bg} border ${exp.border} rounded-2xl p-6 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {exp.icon}
                </div>
                <span className="text-xs text-slate-400 font-medium text-right leading-snug max-w-[140px]">
                  {exp.period}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-bold text-slate-800 text-base leading-snug mb-1">{exp.role}</h3>
              <p className={`text-sm font-semibold mb-3 bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                {exp.company}
              </p>
              <p className="text-slate-500 text-sm leading-relaxed flex-grow mb-4">{exp.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-slate-600 bg-white/80 border border-slate-200 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Decorative corner */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${exp.color} opacity-5 rounded-bl-3xl rounded-tr-2xl`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
