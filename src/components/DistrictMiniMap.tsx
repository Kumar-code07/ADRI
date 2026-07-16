import { BIHAR_MAP_VIEWBOX, BIHAR_DISTRICT_PATHS } from "@/lib/biharMapPaths";

/**
 * Static (non-interactive) Bihar map that highlights a single district.
 * Server-rendered — used on district detail pages to locate the district.
 */
export function DistrictMiniMap({ activeId }: { activeId: string }) {
  return (
    <svg
      viewBox={BIHAR_MAP_VIEWBOX}
      className="h-auto w-full"
      role="img"
      aria-label={`Location of the selected district within Bihar`}
    >
      {BIHAR_DISTRICT_PATHS.map((d) => {
        const active = d.id === activeId;
        return (
          <path
            key={d.id}
            d={d.d}
            className={active ? "fill-forest" : "fill-[#dfe7f0]"}
            style={{
              stroke: "#0b2a4a",
              strokeWidth: 0.9,
              strokeOpacity: 0.35,
              vectorEffect: "non-scaling-stroke",
              filter: active ? "drop-shadow(0 2px 6px rgba(11,42,74,0.35))" : undefined,
            }}
          />
        );
      })}
    </svg>
  );
}
