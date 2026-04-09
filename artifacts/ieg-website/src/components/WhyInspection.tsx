import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { ChevronDown } from "lucide-react";

type TabKey = "consignee" | "shipper" | "carrier" | "insurer";

export default function WhyInspection() {
  const { t } = useLanguage();
  const [openTab, setOpenTab] = useState<TabKey | null>(null);

  const tabs: TabKey[] = ["consignee", "shipper", "carrier", "insurer"];

  return (
    <section id="how-we-help" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3 font-heading">Benefits</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-heading leading-snug">
            {t.whyWe.title}
          </h2>
          <div className="w-12 h-0.5 bg-blue-800 mt-4" />
        </div>

        <div className="space-y-3">
          {tabs.map((tab) => {
            const section = t.whyWe[tab];
            const isOpen = openTab === tab;
            return (
              <div
                key={tab}
                className="border border-gray-200 rounded-sm overflow-hidden"
                data-testid={`accordion-${tab}`}
              >
                <button
                  onClick={() => setOpenTab(isOpen ? null : tab)}
                  className={`w-full flex items-center justify-between px-6 py-5 text-left transition-colors ${isOpen ? "bg-blue-900 text-white" : "bg-white text-gray-900 hover:bg-gray-50"}`}
                >
                  <span className="font-semibold font-heading text-base">{section.title}</span>
                  <ChevronDown
                    size={18}
                    className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-blue-300" : "text-gray-400"}`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-screen" : "max-h-0"}`}
                >
                  <ul className="px-6 py-5 space-y-3 bg-blue-50">
                    {section.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-gray-700">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-700 flex-shrink-0" />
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
