import { useLanguage } from "@/lib/LanguageContext";
import { ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="py-24" style={{ backgroundColor: "#3D3735" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <div
            className="text-xs font-bold uppercase font-heading mb-3"
            style={{ color: "#E4BEBA", letterSpacing: "0.10em" }}
          >
            How We Work
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold font-heading leading-snug"
            style={{ color: "#FCF9F8", letterSpacing: "-0.02em" }}
          >
            {t.howItWorks.title}
          </h2>
          <div className="w-12 h-1 mt-4" style={{ backgroundColor: "#AF101A" }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {t.howItWorks.steps.map((step, i) => (
            <div key={i} className="relative" data-testid={`step-${i}`}>
              {i < t.howItWorks.steps.length - 1 && (
                <div
                  className="hidden xl:block absolute top-6 right-0 transform translate-x-1/2 z-10"
                  style={{ color: "#9C9794" }}
                >
                  <ArrowRight size={14} />
                </div>
              )}
              <div
                className="p-5 h-full"
                style={{
                  border: "0.5px solid rgba(228,190,186,0.20)",
                  borderRadius: 2,
                  backgroundColor: "rgba(252,249,248,0.06)",
                }}
              >
                <div
                  className="text-3xl font-extrabold font-heading mb-3 leading-none"
                  style={{ color: "#AF101A" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(252,249,248,0.80)" }}>
                  {step}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
