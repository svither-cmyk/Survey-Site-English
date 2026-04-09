import { useLanguage } from "@/lib/LanguageContext";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const HIGHLIGHTED_COUNTRIES = new Set([
  "MAR", "EGY", "NGA", "MDG", "UGA", "ZAF", "MOZ", "LBY", "DZA", "TUN", "KEN",
  "CHN", "JPN", "KOR", "IND", "PAK", "BGD", "LKA", "THA", "VNM", "IDN", "PHL",
  "MYS", "SGP", "KAZ", "UZB", "TKM", "AZE", "ARM", "GEO", "IRN", "IRQ", "SYR",
  "JOR", "LBN", "ISR", "SAU", "ARE", "QAT", "KWT", "BHR", "TUR", "AFG", "TJK",
  "KGZ", "MNG", "LAO", "KHM", "MMR",
  "GBR", "FRA", "DEU", "ESP", "PRT", "ITA", "NLD", "BEL", "LUX", "CHE", "AUT",
  "POL", "CZE", "SVK", "HUN", "ROU", "BGR", "HRV", "SVN", "SRB", "MNE", "BIH",
  "ALB", "MKD", "GRC", "CYP", "MLT", "DNK", "SWE", "NOR", "FIN", "EST", "LVA",
  "LTU", "BLR", "UKR", "MDA", "RUS",
  "USA", "CAN", "MEX", "BRA", "ARG", "CHL", "COL", "VEN", "ECU", "PER", "BOL",
  "PRY", "URY", "GUY", "SUR", "GTM", "BLZ", "HND", "SLV", "NIC", "CRI", "PAN",
  "CUB", "JAM", "DOM", "HTI", "PRI",
]);

const NOT_HIGHLIGHTED = new Set(["PRK", "NPL", "MMR", "YEM", "OMN", "ISL", "GRL"]);

function isHighlighted(iso3: string): boolean {
  if (NOT_HIGHLIGHTED.has(iso3)) return false;
  return HIGHLIGHTED_COUNTRIES.has(iso3);
}

export default function WorldMap() {
  const { t } = useLanguage();

  return (
    <section id="map" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3 font-heading">Geography</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-heading">{t.map.title}</h2>
          <div className="w-12 h-0.5 bg-blue-800 mt-4" />
        </div>

        <div className="bg-white border border-gray-200 rounded-sm overflow-hidden">
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{ scale: 130, center: [10, 20] }}
            style={{ width: "100%", height: "auto" }}
            viewBox="0 0 800 450"
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const iso = geo.properties.ADM0_A3 || geo.properties.ISO_A3 || geo.id;
                  const highlighted = isHighlighted(iso);
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={highlighted ? "#1e3a8a" : "#d1d5db"}
                      stroke="#f9fafb"
                      strokeWidth={0.4}
                      style={{
                        default: { outline: "none" },
                        hover: { outline: "none", fill: highlighted ? "#1d4ed8" : "#d1d5db" },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
        </div>

        <div className="mt-6 flex items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded-sm bg-blue-900" />
            <span>Active coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded-sm bg-gray-300" />
            <span>Not covered</span>
          </div>
        </div>
      </div>
    </section>
  );
}
