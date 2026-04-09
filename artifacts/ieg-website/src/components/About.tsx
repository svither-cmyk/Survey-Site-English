import { useLanguage } from "@/lib/LanguageContext";
import { CheckCircle } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3 font-heading">About Us</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-heading leading-snug mb-8">
              {t.about.title}
            </h2>
            <ul className="space-y-4">
              {t.about.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3" data-testid={`about-feature-${i}`}>
                  <CheckCircle className="text-blue-800 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-sm overflow-hidden h-80 lg:h-full min-h-72"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
      </div>
    </section>
  );
}
