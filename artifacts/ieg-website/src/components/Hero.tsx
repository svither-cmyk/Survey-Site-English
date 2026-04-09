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
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(61,55,53,0.72) 0%, rgba(61,55,53,0.80) 100%), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center py-32 pt-40" style={{ color: "#FCF9F8" }}>
        <div
          className="inline-flex items-center gap-2 text-xs uppercase font-bold font-heading mb-8 px-4 py-1.5 border"
          style={{
            color: "#E4BEBA",
            borderColor: "rgba(228,190,186,0.30)",
            letterSpacing: "0.10em",
            borderRadius: 2,
          }}
        >
          IEG International Expert Group
        </div>
        <h1
          className="font-extrabold font-heading leading-none mb-6"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 3.75rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            color: "#FCF9F8",
          }}
        >
          {t.hero.tagline}
        </h1>
        <div className="w-12 h-0.5 mx-auto mb-7" style={{ backgroundColor: "#AF101A" }} />
        <p
          className="max-w-2xl mx-auto font-light leading-relaxed"
          style={{ fontSize: 18, color: "rgba(252,249,248,0.80)" }}
        >
          {t.hero.subtitle}
        </p>
      </div>

      <button
        onClick={scrollToServices}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50 hover:opacity-100 transition-opacity"
        style={{ color: "#FCF9F8" }}
        data-testid="button-scroll-down"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
