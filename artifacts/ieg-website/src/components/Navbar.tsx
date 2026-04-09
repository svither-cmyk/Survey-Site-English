import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Menu, X, Phone } from "lucide-react";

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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 bg-blue-900 rounded">
              <span className="text-white font-bold text-sm font-heading">IEG</span>
            </div>
            <div className="leading-tight">
              <div className="font-bold text-blue-900 text-sm font-heading tracking-wide">IEG</div>
              <div className="text-gray-500 text-[10px] uppercase tracking-wider leading-none">International Expert Group</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollTo("services")} className="text-sm text-gray-600 hover:text-blue-900 transition-colors font-medium">
              {t.nav.services}
            </button>
            <button onClick={() => scrollTo("about")} className="text-sm text-gray-600 hover:text-blue-900 transition-colors font-medium">
              {t.nav.about}
            </button>
            <button onClick={() => scrollTo("how-we-help")} className="text-sm text-gray-600 hover:text-blue-900 transition-colors font-medium">
              {t.nav.howWeHelp}
            </button>
            <button onClick={() => scrollTo("map")} className="text-sm text-gray-600 hover:text-blue-900 transition-colors font-medium">
              {t.nav.whereWeOperate}
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 border border-gray-200 rounded overflow-hidden text-xs font-medium">
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1.5 transition-colors ${language === "en" ? "bg-blue-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}
                data-testid="lang-en"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("es")}
                className={`px-3 py-1.5 transition-colors ${language === "es" ? "bg-blue-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}
                data-testid="lang-es"
              >
                ES
              </button>
            </div>
            <button
              onClick={onContactClick}
              className="hidden sm:flex items-center gap-2 bg-blue-900 text-white text-sm px-4 py-2 rounded hover:bg-blue-800 transition-colors font-medium"
              data-testid="button-contact-nav"
            >
              <Phone size={14} />
              {t.contact.button}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-gray-600"
              data-testid="button-menu-toggle"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <button onClick={() => scrollTo("services")} className="block w-full text-left text-sm text-gray-700 py-2 font-medium">
            {t.nav.services}
          </button>
          <button onClick={() => scrollTo("about")} className="block w-full text-left text-sm text-gray-700 py-2 font-medium">
            {t.nav.about}
          </button>
          <button onClick={() => scrollTo("how-we-help")} className="block w-full text-left text-sm text-gray-700 py-2 font-medium">
            {t.nav.howWeHelp}
          </button>
          <button onClick={() => scrollTo("map")} className="block w-full text-left text-sm text-gray-700 py-2 font-medium">
            {t.nav.whereWeOperate}
          </button>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => { setLanguage("en"); setMenuOpen(false); }}
              className={`px-3 py-1.5 text-xs font-medium border rounded transition-colors ${language === "en" ? "bg-blue-900 text-white border-blue-900" : "text-gray-600 border-gray-200 hover:bg-gray-100"}`}
            >
              EN
            </button>
            <button
              onClick={() => { setLanguage("es"); setMenuOpen(false); }}
              className={`px-3 py-1.5 text-xs font-medium border rounded transition-colors ${language === "es" ? "bg-blue-900 text-white border-blue-900" : "text-gray-600 border-gray-200 hover:bg-gray-100"}`}
            >
              ES
            </button>
          </div>
          <button
            onClick={() => { onContactClick(); setMenuOpen(false); }}
            className="flex items-center gap-2 bg-blue-900 text-white text-sm px-4 py-2 rounded w-full justify-center font-medium"
          >
            <Phone size={14} />
            {t.contact.button}
          </button>
        </div>
      )}
    </header>
  );
}
