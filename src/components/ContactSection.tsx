"use client";

const contacts = [
  {
    id: "contact-email",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "hendriehendrie59@gmail.com",
    href: "mailto:hendriehendrie59@gmail.com",
    color: "from-[#1e3a5f] to-[#0f6fad]",
    bg: "bg-sky-50",
    border: "border-sky-100",
    btnColor: "bg-[#1e3a5f] hover:bg-[#162d4a]",
    btnLabel: "Kirim Email",
  },
  {
    id: "contact-whatsapp",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.558 4.118 1.532 5.85L.06 23.51a.75.75 0 00.918.968l5.898-1.538A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.935 0-3.755-.523-5.319-1.434l-.376-.221-3.899 1.017 1.018-3.778-.242-.387A9.726 9.726 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
      </svg>
    ),
    label: "WhatsApp",
    value: "0889 8523 9802",
    href: "https://wa.me/6288985239802",
    color: "from-emerald-600 to-green-500",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    btnColor: "bg-emerald-600 hover:bg-emerald-700",
    btnLabel: "Chat WhatsApp",
  },
  {
    id: "contact-instagram",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    label: "Instagram",
    value: "@hen_drie105",
    href: "https://instagram.com/hen_drie105",
    color: "from-rose-500 to-pink-500",
    bg: "bg-rose-50",
    border: "border-rose-100",
    btnColor: "bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600",
    btnLabel: "Lihat Instagram",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-5">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#0891b2] rounded-full mx-auto mb-4" />
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            Tertarik untuk bekerja sama? Jangan ragu untuk menghubungi saya melalui salah satu channel berikut!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {contacts.map((contact) => (
            <a
              key={contact.id}
              id={contact.id}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative ${contact.bg} border ${contact.border} rounded-2xl p-6 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center`}
            >
              {/* Icon Circle */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${contact.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                {contact.icon}
              </div>

              {/* Label */}
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
                {contact.label}
              </p>

              {/* Value */}
              <p className="text-slate-800 font-bold text-sm mb-5 break-all">{contact.value}</p>

              {/* CTA Button */}
              <span className={`${contact.btnColor} text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-md group-hover:shadow-lg w-full text-center block`}>
                {contact.btnLabel}
              </span>

              {/* Decorative corner */}
              <div className={`absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl ${contact.color} opacity-5 rounded-tl-3xl rounded-br-2xl`} />
            </a>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-slate-400 text-sm mt-12">
          Biasanya saya membalas dalam waktu{" "}
          <span className="text-[#0f6fad] font-medium">24 jam</span> ⚡
        </p>
      </div>
    </section>
  );
}
