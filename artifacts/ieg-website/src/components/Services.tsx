import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Apple, Fish, ShoppingBag, Truck, AlertTriangle, ClipboardCheck, Shield, Box, BarChart3 } from "lucide-react";

const icons = [Apple, Fish, ShoppingBag, Truck, Truck, AlertTriangle, ClipboardCheck, Shield, Box, BarChart3];

export default function Services() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3 font-heading">Services</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-heading">{t.services.title}</h2>
          <div className="w-12 h-0.5 bg-blue-800 mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.services.items.map((service, i) => {
            const Icon = icons[i] || Box;
            const isHovered = hoveredIndex === i;
            return (
              <div
                key={i}
                className="relative overflow-hidden border border-gray-200 rounded-sm cursor-default group"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-testid={`service-card-${i}`}
                style={{ minHeight: 200 }}
              >
                <div
                  className={`absolute inset-0 bg-blue-900 transition-all duration-300 ease-in-out ${isHovered ? "opacity-100" : "opacity-0"}`}
                />

                <div className="relative z-10 p-6 flex flex-col h-full">
                  <div className={`flex items-center gap-3 mb-3 transition-colors duration-300 ${isHovered ? "text-white" : "text-blue-900"}`}>
                    <Icon size={20} />
                    <h3 className="font-bold font-heading text-base leading-tight">{service.title}</h3>
                  </div>
                  <p className={`text-sm mb-4 transition-colors duration-300 leading-relaxed ${isHovered ? "text-blue-200" : "text-gray-500"}`}>
                    {service.description}
                  </p>
                  <ul
                    className={`mt-auto space-y-1.5 transition-all duration-300 ${isHovered ? "opacity-100 max-h-96" : "opacity-0 max-h-0 overflow-hidden"}`}
                  >
                    {service.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-blue-100">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
