"use client";

const skills = [
  {
    icon: "🎯",
    title: "Customer Service",
    desc: "Berpengalaman melayani pelanggan dengan standar tinggi dan senyum yang tulus di berbagai tempat kerja.",
    color: "from-[#1e3a5f] to-[#0f6fad]",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    icon: "⏰",
    title: "Time Management",
    desc: "Mampu menyeimbangkan antara kehidupan sekolah dan profesional secara efektif dan disiplin.",
    color: "from-[#0f6fad] to-[#0891b2]",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
  },
  {
    icon: "🤝",
    title: "Teamwork",
    desc: "Senang bekerja dalam tim, saling mendukung, dan mencapai tujuan bersama dengan sinergi yang baik.",
    color: "from-[#155e75] to-[#0f6fad]",
    bg: "bg-slate-50",
    border: "border-slate-100",
  },
  {
    icon: "💼",
    title: "Tanggung Jawab",
    desc: "Memiliki rasa tanggung jawab tinggi terhadap setiap tugas dan amanah yang diberikan.",
    color: "from-[#1e3a5f] to-[#155e75]",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    icon: "💬",
    title: "Komunikasi",
    desc: "Kemampuan komunikasi verbal yang baik, mampu menyampaikan informasi dengan jelas kepada pelanggan dan tim.",
    color: "from-[#0f6fad] to-[#0891b2]",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-5">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#0891b2] rounded-full mx-auto mb-8" />
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto text-justify">
            Saya adalah seorang profesional muda yang berdedikasi, dengan pengalaman lebih dari 5 tahun
            di industri F&B khususnya di bidang kopi. Saya memulai karier sebagai koki dan barista,
            kemudian berkembang menjadi koordinator dan trainer. Selain itu, saya juga berpengalaman
            sebagai promotor dan SPB event, yang membentuk kemampuan komunikasi serta pelayanan pelanggan
            saya menjadi lebih matang dan profesional.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <div
              key={skill.title}
              id={`skill-${i}`}
              className={`group relative ${skill.bg} border ${skill.border} rounded-2xl p-6 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300 cursor-default`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-2xl mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                {skill.icon}
              </div>

              <h3 className="text-slate-800 font-bold text-lg mb-2">{skill.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{skill.desc}</p>

              {/* Decorative corner */}
              <div className={`absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl ${skill.color} opacity-5 rounded-tl-3xl rounded-br-2xl`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
