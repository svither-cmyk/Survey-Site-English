import { useLanguage } from "@/lib/LanguageContext";
import { Phone, MessageCircle, Send } from "lucide-react";

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-blue-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-9 h-9 bg-white rounded">
                <span className="text-blue-900 font-bold text-sm font-heading">IEG</span>
              </div>
              <div>
                <div className="font-bold text-sm font-heading">IEG</div>
                <div className="text-blue-400 text-[10px] uppercase tracking-wider">International Expert Group</div>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-blue-400 mb-4 font-heading">Navigation</h4>
            <ul className="space-y-2">
              {[
                { key: "services", label: t.nav.services },
                { key: "about", label: t.nav.about },
                { key: "how-we-help", label: t.nav.howWeHelp },
                { key: "map", label: t.nav.whereWeOperate },
              ].map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(item.key);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-blue-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-blue-400 mb-4 font-heading">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:+79001234567"
                className="flex items-center gap-3 text-sm text-blue-300 hover:text-white transition-colors"
                data-testid="footer-link-phone"
              >
                <Phone size={15} />
                {t.contact.phone}
              </a>
              <a
                href="https://wa.me/79001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-blue-300 hover:text-white transition-colors"
                data-testid="footer-link-whatsapp"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
              <a
                href="https://t.me/ieg_survey"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-blue-300 hover:text-white transition-colors"
                data-testid="footer-link-telegram"
              >
                <Send size={15} />
                Telegram
              </a>
            </div>
            <button
              onClick={onContactClick}
              className="mt-5 bg-blue-700 hover:bg-blue-600 text-white text-sm px-5 py-2.5 rounded transition-colors font-medium"
              data-testid="button-contact-footer"
            >
              {t.contact.button}
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-blue-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-500">
          <div>© {new Date().getFullYear()} IEG International Expert Group. {t.footer.rights}</div>
        </div>
      </div>
    </footer>
  );
}
