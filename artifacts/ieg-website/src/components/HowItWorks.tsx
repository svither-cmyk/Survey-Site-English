import { useLanguage } from "@/lib/LanguageContext";
import { ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 font-heading">How We Work</div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading leading-snug">
            {t.howItWorks.title}
          </h2>
          <div className="w-12 h-0.5 bg-blue-500 mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {t.howItWorks.steps.map((step, i) => (
            <div key={i} className="relative" data-testid={`step-${i}`}>
              {i < t.howItWorks.steps.length - 1 && (
                <div className="hidden xl:block absolute top-6 right-0 transform translate-x-1/2 z-10 text-blue-600">
                  <ArrowRight size={16} />
                </div>
              )}
              <div className="border border-blue-800 rounded-sm p-5 h-full bg-blue-900/30">
                <div className="text-3xl font-bold text-blue-700 font-heading mb-3 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm text-blue-100 leading-relaxed">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
