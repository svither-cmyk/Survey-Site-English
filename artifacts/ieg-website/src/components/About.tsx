import { useLanguage } from "@/lib/LanguageContext";
import { CheckCircle } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24" style={{ backgroundColor: "#F6F3F2" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div
              className="text-xs font-bold uppercase font-heading mb-3"
              style={{ color: "#AF101A", letterSpacing: "0.10em" }}
            >
              About Us
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold font-heading leading-snug mb-8"
              style={{ color: "#1C1716", letterSpacing: "-0.02em" }}
            >
              {t.about.title}
            </h2>
            <ul className="space-y-4">
              {t.about.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3" data-testid={`about-feature-${i}`}>
                  <CheckCircle size={17} className="mt-0.5 flex-shrink-0" style={{ color: "#AF101A" }} />
                  <span className="text-sm leading-relaxed" style={{ color: "#5A5350" }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="overflow-hidden h-80 lg:h-full min-h-72"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: 2,
            }}
          />
        </div>
      </div>
    </section>
  );
}
