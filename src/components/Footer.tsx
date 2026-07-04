export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-[#1e3a5f] to-slate-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="text-xl font-bold gradient-text">
            Hendri
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm text-slate-400">
            {["#hero", "#about", "#education", "#experience", "#gallery", "#contact"].map((href) => (
              <a
                key={href}
                href={href}
                className="hover:text-sky-300 transition-colors capitalize"
              >
                {href.replace("#", "")}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-slate-500 text-sm">
            © {currentYear} <span className="text-sky-400 font-medium">Hendri</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
