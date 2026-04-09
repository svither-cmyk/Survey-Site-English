import { useLanguage } from "@/lib/LanguageContext";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const { t } = useLanguage();

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-blue-950"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10,25,60,0.78) 0%, rgba(10,25,60,0.82) 100%), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center text-white py-32 pt-40">
        <div className="inline-flex items-center gap-2 text-blue-300 text-xs uppercase tracking-widest mb-6 border border-blue-700 rounded px-3 py-1">
          IEG International Expert Group
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading leading-tight mb-6 tracking-tight">
          {t.hero.tagline}
        </h1>
        <div className="w-16 h-0.5 bg-blue-400 mx-auto mb-6" />
        <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
          {t.hero.subtitle}
        </p>
      </div>

      <button
        onClick={scrollToServices}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white opacity-60 hover:opacity-100 transition-opacity"
        data-testid="button-scroll-down"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
