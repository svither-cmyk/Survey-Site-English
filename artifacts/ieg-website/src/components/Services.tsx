import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Apple, Fish, ShoppingBag, Truck, AlertTriangle, ClipboardCheck, Shield, Box, BarChart3 } from "lucide-react";

const icons = [Apple, Fish, ShoppingBag, Truck, Truck, AlertTriangle, ClipboardCheck, Shield, BarChart3];

export default function Services() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="py-24" style={{ backgroundColor: "#FCF9F8" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <div
            className="text-xs font-bold uppercase font-heading mb-3"
            style={{ color: "#AF101A", letterSpacing: "0.10em" }}
          >
            Services
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold font-heading"
            style={{ color: "#1C1716", letterSpacing: "-0.02em" }}
          >
            {t.services.title}
          </h2>
          <div className="w-12 h-1 mt-4" style={{ backgroundColor: "#AF101A" }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.services.items.map((service, i) => {
            const Icon = icons[i] || Box;
            const isHovered = hoveredIndex === i;
            return (
              <div
                key={i}
                className="relative overflow-hidden cursor-default"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-testid={`service-card-${i}`}
                style={{
                  minHeight: 200,
                  borderRadius: 2,
                  border: "0.5px solid #E0DBDA",
                  borderLeft: `4px solid #AF101A`,
                  backgroundColor: isHovered ? "#AF101A" : "#FFFFFF",
                  boxShadow: isHovered ? "0 4px 12px rgba(175,16,26,0.20)" : "0 1px 3px rgba(0,0,0,0.08)",
                  transition: "background-color 0.28s ease, box-shadow 0.28s ease",
                }}
              >
                <div className="relative z-10 p-6 flex flex-col h-full">
                  <div
                    className="flex items-center gap-3 mb-3"
                    style={{
                      color: isHovered ? "#FCF9F8" : "#AF101A",
                      transition: "color 0.28s ease",
                    }}
                  >
                    <Icon size={18} />
                    <h3 className="font-bold font-heading text-sm leading-tight tracking-tight">{service.title}</h3>
                  </div>
                  <p
                    className="text-sm mb-4 leading-relaxed"
                    style={{
                      color: isHovered ? "rgba(252,249,248,0.75)" : "#5A5350",
                      transition: "color 0.28s ease",
                    }}
                  >
                    {service.description}
                  </p>
                  <ul
                    className="mt-auto space-y-1.5"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      maxHeight: isHovered ? 400 : 0,
                      overflow: "hidden",
                      transition: "opacity 0.25s ease, max-height 0.35s ease",
                    }}
                  >
                    {service.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "rgba(252,249,248,0.90)" }}>
                        <span
                          className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: "#E4BEBA" }}
                        />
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
