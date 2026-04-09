import { useLanguage } from "@/lib/LanguageContext";
import { Phone, MessageCircle, Send } from "lucide-react";
import logoPath from "@assets/IEG_f_logo_wo_bg_1775730010233.png";

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="py-16" style={{ backgroundColor: "#3D3735" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <img
              src={logoPath}
              alt="IEG International Expert Group"
              className="h-12 w-auto mb-5"
              style={{ filter: "brightness(0) invert(1)" }}
              data-testid="img-logo-footer"
            />
            <p className="text-sm leading-relaxed" style={{ color: "rgba(252,249,248,0.65)" }}>
              {t.hero.subtitle}
            </p>
          </div>

          <div>
            <h4
              className="text-xs font-bold uppercase font-heading mb-4"
              style={{ color: "#E4BEBA", letterSpacing: "0.10em" }}
            >
              Navigation
            </h4>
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
                    className="text-sm transition-colors"
                    style={{ color: "rgba(252,249,248,0.60)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FCF9F8")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(252,249,248,0.60)")}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-xs font-bold uppercase font-heading mb-4"
              style={{ color: "#E4BEBA", letterSpacing: "0.10em" }}
            >
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+79001234567"
                className="flex items-center gap-3 text-sm transition-colors"
                style={{ color: "rgba(252,249,248,0.60)" }}
                data-testid="footer-link-phone"
              >
                <Phone size={14} style={{ color: "#AF101A" }} />
                {t.contact.phone}
              </a>
              <a
                href="https://wa.me/79001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-colors"
                style={{ color: "rgba(252,249,248,0.60)" }}
                data-testid="footer-link-whatsapp"
              >
                <MessageCircle size={14} style={{ color: "#22c55e" }} />
                WhatsApp
              </a>
              <a
                href="https://t.me/ieg_survey"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-colors"
                style={{ color: "rgba(252,249,248,0.60)" }}
                data-testid="footer-link-telegram"
              >
                <Send size={14} style={{ color: "#3b82f6" }} />
                Telegram
              </a>
            </div>
            <button
              onClick={onContactClick}
              className="mt-5 text-xs font-bold font-heading uppercase px-5 py-2.5 transition-colors"
              style={{
                backgroundColor: "#AF101A",
                color: "#FCF9F8",
                borderRadius: 2,
                boxShadow: "0 4px 12px rgba(175,16,26,0.30)",
                letterSpacing: "0.10em",
              }}
              data-testid="button-contact-footer"
            >
              {t.contact.button}
            </button>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: "0.5px solid rgba(252,249,248,0.12)", color: "rgba(252,249,248,0.35)" }}
        >
          <div>© {new Date().getFullYear()} IEG International Expert Group. {t.footer.rights}</div>
        </div>
      </div>
    </footer>
  );
}
