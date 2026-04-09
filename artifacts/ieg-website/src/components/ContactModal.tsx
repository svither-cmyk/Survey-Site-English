import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { X, Phone, MessageCircle, Send } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName("");
      setEmail("");
      setMessage("");
      onClose();
    }, 2000);
  };

  const inputStyle = {
    width: "100%",
    border: "0.5px solid #E0DBDA",
    borderRadius: 2,
    padding: "10px 12px",
    fontSize: 14,
    backgroundColor: "#F6F3F2",
    color: "#1C1716",
    outline: "none",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-lg mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        data-testid="contact-modal"
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 2,
          boxShadow: "0 12px 32px rgba(0,0,0,0.16)",
        }}
      >
        <div
          className="px-6 py-5 flex items-center justify-between"
          style={{ backgroundColor: "#AF101A" }}
        >
          <h3
            className="font-bold text-lg font-heading"
            style={{ color: "#FCF9F8", letterSpacing: "-0.02em" }}
          >
            {t.contact.formTitle}
          </h3>
          <button
            onClick={onClose}
            className="transition-opacity opacity-70 hover:opacity-100"
            style={{ color: "#FCF9F8" }}
            data-testid="button-close-modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-4" style={{ borderBottom: "0.5px solid #E0DBDA" }}>
          <div className="flex flex-wrap gap-5">
            <a
              href="tel:+79001234567"
              className="flex items-center gap-2 text-sm transition-colors"
              style={{ color: "#5A5350" }}
              data-testid="link-phone"
            >
              <Phone size={15} style={{ color: "#AF101A" }} />
              <span>{t.contact.phone}</span>
            </a>
            <a
              href="https://wa.me/79001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors"
              style={{ color: "#5A5350" }}
              data-testid="link-whatsapp"
            >
              <MessageCircle size={15} style={{ color: "#22c55e" }} />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://t.me/ieg_survey"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors"
              style={{ color: "#5A5350" }}
              data-testid="link-telegram"
            >
              <Send size={15} style={{ color: "#3b82f6" }} />
              <span>Telegram</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label
              className="block text-xs font-bold uppercase mb-1.5 font-heading"
              style={{ color: "#9C9794", letterSpacing: "0.10em" }}
            >
              {t.contact.name}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#AF101A")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#E0DBDA")}
              data-testid="input-name"
            />
          </div>
          <div>
            <label
              className="block text-xs font-bold uppercase mb-1.5 font-heading"
              style={{ color: "#9C9794", letterSpacing: "0.10em" }}
            >
              {t.contact.email}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#AF101A")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#E0DBDA")}
              data-testid="input-email"
            />
          </div>
          <div>
            <label
              className="block text-xs font-bold uppercase mb-1.5 font-heading"
              style={{ color: "#9C9794", letterSpacing: "0.10em" }}
            >
              {t.contact.message}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              style={{ ...inputStyle, resize: "none" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#AF101A")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#E0DBDA")}
              data-testid="input-message"
            />
          </div>
          <button
            type="submit"
            className="w-full font-bold py-3 text-xs font-heading uppercase transition-colors"
            style={{
              backgroundColor: sent ? "#8A0D15" : "#AF101A",
              color: "#FCF9F8",
              borderRadius: 2,
              boxShadow: "0 4px 12px rgba(175,16,26,0.30)",
              letterSpacing: "0.10em",
            }}
            data-testid="button-send"
          >
            {sent ? "✓ Sent!" : t.contact.send}
          </button>
        </form>
      </div>
    </div>
  );
}
