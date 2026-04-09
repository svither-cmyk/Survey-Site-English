import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { ChevronDown } from "lucide-react";

type TabKey = "consignee" | "shipper" | "carrier" | "insurer";

export default function WhyInspection() {
  const { t } = useLanguage();
  const [openTab, setOpenTab] = useState<TabKey | null>(null);

  const tabs: TabKey[] = ["consignee", "shipper", "carrier", "insurer"];

  return (
    <section id="how-we-help" className="py-24" style={{ backgroundColor: "#FCF9F8" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <div
            className="text-xs font-bold uppercase font-heading mb-3"
            style={{ color: "#AF101A", letterSpacing: "0.10em" }}
          >
            Benefits
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold font-heading leading-snug"
            style={{ color: "#1C1716", letterSpacing: "-0.02em" }}
          >
            {t.whyWe.title}
          </h2>
          <div className="w-12 h-1 mt-4" style={{ backgroundColor: "#AF101A" }} />
        </div>

        <div className="space-y-2">
          {tabs.map((tab) => {
            const section = t.whyWe[tab];
            const isOpen = openTab === tab;
            return (
              <div
                key={tab}
                className="overflow-hidden"
                data-testid={`accordion-${tab}`}
                style={{ borderRadius: 2, border: "0.5px solid #E0DBDA" }}
              >
                <button
                  onClick={() => setOpenTab(isOpen ? null : tab)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors"
                  style={{
                    backgroundColor: isOpen ? "#AF101A" : "#FFFFFF",
                    color: isOpen ? "#FCF9F8" : "#1C1716",
                  }}
                  onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.backgroundColor = "#F6F3F2"; }}
                  onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.backgroundColor = "#FFFFFF"; }}
                >
                  <span className="font-bold font-heading text-base tracking-tight">{section.title}</span>
                  <ChevronDown
                    size={16}
                    className="flex-shrink-0 transition-transform duration-300"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      color: isOpen ? "#E4BEBA" : "#9C9794",
                    }}
                  />
                </button>
                <div
                  style={{
                    overflow: "hidden",
                    maxHeight: isOpen ? 600 : 0,
                    transition: "max-height 0.35s ease",
                  }}
                >
                  <ul className="px-6 py-5 space-y-3" style={{ backgroundColor: "#F6F3F2" }}>
                    {section.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm" style={{ color: "#3D3735" }}>
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: "#AF101A" }}
                        />
                        <span className="leading-relaxed">{item}</span>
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
