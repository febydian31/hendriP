"use client";

const educations = [
  {
    school: "MI Irsyadul Ibad",
    level: "Madrasah Ibtidaiyah",
    period: "2008 – 2013",
    icon: "📚",
    color: "from-[#1e3a5f] to-[#0f6fad]",
  },
  {
    school: "MTs Ahlusunnah Waljamaah",
    level: "Madrasah Tsanawiyah",
    period: "2013 – 2016",
    icon: "🏫",
    color: "from-[#0f6fad] to-[#0891b2]",
  },
  {
    school: "MA Al-Miftah",
    level: "Madrasah Aliyah",
    period: "2016 – 2018",
    icon: "🎓",
    color: "from-[#155e75] to-[#0f6fad]",
  },
  {
    school: "Universitas Sunan Kalijaga Yogyakarta",
    level: "Perguruan Tinggi",
    period: "Lulus",
    extra: "IPK 3,52",
    icon: "🏛️",
    color: "from-[#1e3a5f] to-[#155e75]",
    highlight: true,
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-28 bg-gradient-to-br from-sky-50/60 via-white to-slate-50/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-5">
            Riwayat <span className="gradient-text">Pendidikan</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#0891b2] rounded-full mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1e3a5f] via-[#0f6fad] to-[#0891b2]" />

          <div className="space-y-8 md:space-y-12">
            {educations.map((edu, i) => (
              <div
                key={edu.school}
                id={`edu-${i}`}
                className={`flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className={`w-full md:w-[calc(50%-40px)] ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"}`}>
                  <div
                    className={`group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300 border ${
                      edu.highlight ? "border-sky-200 ring-2 ring-sky-200/50" : "border-slate-100"
                    }`}
                  >
                    {edu.highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-6 bg-gradient-to-r from-[#1e3a5f] to-[#0f6fad] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        ⭐ Perguruan Tinggi
                      </div>
                    )}
                    <div className={`flex items-start gap-3 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-xl flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                        {edu.icon}
                      </div>
                      <div className={i % 2 === 0 ? "md:text-right" : ""}>
                        <h3 className="font-bold text-slate-800 text-base sm:text-lg leading-tight">{edu.school}</h3>
                        <p className="text-[#0f6fad] text-sm font-medium mt-0.5">{edu.level}</p>
                        <div className={`flex items-center gap-2 mt-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                          <span className="bg-sky-100 text-[#1e3a5f] text-xs font-semibold px-3 py-1 rounded-full">
                            {edu.period}
                          </span>
                          {edu.extra && (
                            <span className="bg-gradient-to-r from-[#1e3a5f] to-[#0f6fad] text-white text-xs font-bold px-3 py-1 rounded-full">
                              {edu.extra}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-20 flex-shrink-0 items-center justify-center">
                  <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${edu.color} shadow-lg border-2 border-white ring-2 ring-sky-200`} />
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-[calc(50%-40px)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
