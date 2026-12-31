import type { DiagramId } from "@/lib/tools/types";

const box = "M40 60h180v90H40z";

const diagrams: Record<DiagramId, { title: string; caption: string; paths: string[]; labels: [number, number, string][] }> = {
  slab: { title: "Slab measurements", caption: "Volume needs length, width and depth (thickness).", paths: ["M40 70l60-35h160l-60 35z", "M40 70h160v30H40z", "M200 70l60-35v30l-60 35z"], labels: [[120, 120, "Length"], [245, 98, "Width"], [8, 90, "Depth"]] },
  room: { title: "Room measurements", caption: "Measure each wall at floor level; height from floor to ceiling.", paths: [box, "M70 150v-55h30v55", "M140 85h50v30h-50z"], labels: [[110, 172, "Length"], [228, 110, "Height"], [105, 50, "Door and window openings"]] },
  roof: { title: "Roof pitch", caption: "Pitch is the vertical rise for each 12 units of horizontal run.", paths: ["M30 150L150 60l120 90", "M30 150h120V60"], labels: [[75, 170, "Run (12)"], [158, 120, "Rise"], [60, 80, "Slope"]] },
  tile: { title: "Tile and joint", caption: "Each tile covers its face plus one grout joint in each direction.", paths: ["M60 40h80v80H60z", "M150 40h80v80h-80z", "M60 130h80v40H60z", "M150 130h80v40h-80z"], labels: [[75, 28, "Tile length"], [6, 85, "Width"], [236, 130, "Joint"]] },
  pool: { title: "Water depth and size", caption: "Average depth is halfway between the shallow and deep water depths.", paths: ["M40 60h200v40L150 150H40z", "M40 70h200"], labels: [[120, 48, "Length or diameter"], [4, 110, "Shallow"], [150, 170, "Deep"]] },
  fence: { title: "Fence sections", caption: "Post spacing is measured center to center. Gates come off the run.", paths: ["M30 40v120", "M110 40v120", "M190 40v120", "M270 40v120", "M30 70h160", "M30 130h160", "M200 70h60v70h-60z"], labels: [[42, 180, "Spacing"], [215, 180, "Gate"]] },
  wall: { title: "Wall measurements", caption: "Deduct openings from the wall length times height.", paths: [box, "M40 90h180", "M40 120h180", "M90 60v30", "M160 90v30", "M110 120v30"], labels: [[110, 172, "Length"], [228, 110, "Height"]] },
  bed: { title: "Area and depth", caption: "Volume is the plan area multiplied by the material depth.", paths: ["M40 80l50-30h160l-50 30z", "M40 80h160v45H40z", "M200 80l50-30v45l-50 30z"], labels: [[105, 148, "Length"], [232, 122, "Width"], [6, 108, "Depth"]] },
  deck: { title: "Deck boards and joists", caption: "Boards run across the joists with a small gap between rows.", paths: ["M40 50h220v24H40z", "M40 80h220v24H40z", "M40 110h220v24H40z", "M70 40v120", "M150 40v120", "M230 40v120"], labels: [[110, 30, "Deck length"], [76, 175, "Joist spacing"], [2, 100, "Width"]] },
};

export function MeasurementDiagram({ id }: { id: DiagramId }) {
  const diagram = diagrams[id];
  return (
    <figure className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm print:hidden">
      <svg viewBox="0 0 300 190" role="img" aria-label={diagram.title} className="h-auto w-full max-w-xs">
        {diagram.paths.map((path) => (
          <path key={path} d={path} fill="#1a73e8" fillOpacity="0.07" stroke="#1765cc" strokeWidth="2" strokeLinejoin="round" />
        ))}
        {diagram.labels.map(([x, y, label]) => (
          <text key={label} x={x} y={y} fontSize="12" fill="#1f2937">
            {label}
          </text>
        ))}
      </svg>
      <figcaption className="min-w-48 flex-1 text-sm leading-relaxed text-muted">
        <strong className="block font-semibold text-fg">{diagram.title}</strong>
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
