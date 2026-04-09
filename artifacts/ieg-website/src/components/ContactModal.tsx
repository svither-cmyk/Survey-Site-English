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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative bg-white rounded-sm shadow-xl w-full max-w-lg mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        data-testid="contact-modal"
      >
        <div className="bg-blue-900 px-6 py-5 flex items-center justify-between">
          <h3 className="text-white font-bold text-lg font-heading">{t.contact.formTitle}</h3>
          <button onClick={onClose} className="text-blue-300 hover:text-white transition-colors" data-testid="button-close-modal">
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+79001234567"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-900 transition-colors"
              data-testid="link-phone"
            >
              <Phone size={16} className="text-blue-800" />
              <span>{t.contact.phone}</span>
            </a>
            <a
              href="https://wa.me/79001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-green-700 transition-colors"
              data-testid="link-whatsapp"
            >
              <MessageCircle size={16} className="text-green-600" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://t.me/ieg_survey"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-500 transition-colors"
              data-testid="link-telegram"
            >
              <Send size={16} className="text-blue-500" />
              <span>Telegram</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
              {t.contact.name}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition-colors"
              data-testid="input-name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
              {t.contact.email}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition-colors"
              data-testid="input-email"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
              {t.contact.message}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 transition-colors resize-none"
              data-testid="input-message"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-900 text-white font-semibold py-3 rounded text-sm hover:bg-blue-800 transition-colors font-heading"
            data-testid="button-send"
          >
            {sent ? "✓ Sent!" : t.contact.send}
          </button>
        </form>
      </div>
    </div>
  );
}
