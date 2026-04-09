import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Menu, X, Phone } from "lucide-react";
import logoPath from "@assets/IEG_f_logo_wo_bg_1775730010233.png";

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const langs: { code: typeof language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "es", label: "ES" },
    { code: "ru", label: "RU" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-[#E0DBDA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img
              src={logoPath}
              alt="IEG International Expert Group"
              className="h-10 w-auto"
              data-testid="img-logo-nav"
            />
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {[
              { id: "services", label: t.nav.services },
              { id: "about", label: t.nav.about },
              { id: "how-we-help", label: t.nav.howWeHelp },
              { id: "map", label: t.nav.whereWeOperate },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-sm text-[#5A5350] hover:text-[#AF101A] transition-colors font-medium tracking-wide"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center border border-[#E0DBDA] overflow-hidden text-xs font-semibold font-heading" style={{ borderRadius: 2 }}>
              {langs.map(({ code, label }) => (
                <button
                  key={code}
                  onClick={() => setLanguage(code)}
                  className={`px-3 py-1.5 transition-colors ${language === code ? "bg-[#AF101A] text-white" : "text-[#5A5350] hover:bg-[#F6F3F2]"}`}
                  data-testid={`lang-${code}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={onContactClick}
              className="hidden sm:flex items-center gap-2 text-white text-xs px-4 py-2.5 font-bold font-heading tracking-widest uppercase transition-colors"
              style={{ backgroundColor: "#AF101A", borderRadius: 2, boxShadow: "0 4px 12px rgba(175,16,26,0.30)" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#8A0D15")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#AF101A")}
              data-testid="button-contact-nav"
            >
              <Phone size={13} />
              {t.contact.button}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-[#5A5350]"
              data-testid="button-menu-toggle"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#E0DBDA] px-4 py-4 space-y-3">
          {[
            { id: "services", label: t.nav.services },
            { id: "about", label: t.nav.about },
            { id: "how-we-help", label: t.nav.howWeHelp },
            { id: "map", label: t.nav.whereWeOperate },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left text-sm text-[#3D3735] py-2 font-medium"
            >
              {item.label}
            </button>
          ))}
          <div className="flex gap-1 pt-2">
            {langs.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => { setLanguage(code); setMenuOpen(false); }}
                className={`px-3 py-1.5 text-xs font-bold border transition-colors ${language === code ? "text-white border-[#AF101A]" : "text-[#5A5350] border-[#E0DBDA] hover:bg-[#F6F3F2]"}`}
                style={{ backgroundColor: language === code ? "#AF101A" : undefined, borderRadius: 2 }}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            onClick={() => { onContactClick(); setMenuOpen(false); }}
            className="flex items-center gap-2 text-white text-xs px-4 py-2.5 w-full justify-center font-bold font-heading uppercase tracking-widest"
            style={{ backgroundColor: "#AF101A", borderRadius: 2 }}
          >
            <Phone size={13} />
            {t.contact.button}
          </button>
        </div>
      )}
    </header>
  );
}
