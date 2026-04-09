import { useLanguage } from "@/lib/LanguageContext";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const HIGHLIGHTED_COUNTRIES = new Set([
  "MAR", "EGY", "NGA", "MDG", "UGA", "ZAF", "MOZ", "LBY", "DZA", "TUN", "KEN",
  "CHN", "JPN", "KOR", "IND", "PAK", "BGD", "LKA", "THA", "VNM", "IDN", "PHL",
  "MYS", "SGP", "KAZ", "UZB", "TKM", "AZE", "ARM", "GEO", "IRN", "IRQ", "SYR",
  "JOR", "LBN", "ISR", "SAU", "ARE", "QAT", "KWT", "BHR", "TUR", "AFG", "TJK",
  "KGZ", "MNG", "LAO", "KHM",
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
    <section id="map" className="py-24" style={{ backgroundColor: "#F6F3F2" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div
            className="text-xs font-bold uppercase font-heading mb-3"
            style={{ color: "#AF101A", letterSpacing: "0.10em" }}
          >
            Geography
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold font-heading"
            style={{ color: "#1C1716", letterSpacing: "-0.02em" }}
          >
            {t.map.title}
          </h2>
          <div className="w-12 h-1 mt-4" style={{ backgroundColor: "#AF101A" }} />
        </div>

        <div
          className="overflow-hidden"
          style={{
            backgroundColor: "#FFFFFF",
            border: "0.5px solid #E0DBDA",
            borderRadius: 2,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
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
                      fill={highlighted ? "#AF101A" : "#E0DBDA"}
                      stroke="#FCF9F8"
                      strokeWidth={0.4}
                      style={{
                        default: { outline: "none" },
                        hover: { outline: "none", fill: highlighted ? "#8A0D15" : "#E0DBDA" },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
        </div>

        <div className="mt-5 flex items-center gap-6 text-sm" style={{ color: "#5A5350" }}>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3" style={{ backgroundColor: "#AF101A", borderRadius: 1 }} />
            <span>Active coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3" style={{ backgroundColor: "#E0DBDA", borderRadius: 1 }} />
            <span>Not covered</span>
          </div>
        </div>
      </div>
    </section>
  );
}
