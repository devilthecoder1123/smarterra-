const NODE_LEGEND = [
  { label: 'Junction', color: '#2563eb' },
  { label: 'Reservoir', color: '#0891b2' },
  { label: 'Tank', color: '#059669' },
  { label: 'Valve', color: '#d97706' },
];

const Swatch = ({ label, color }) => (
  <span className="flex items-center gap-1">
    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
    {label}
  </span>
);

export function MapLegend({ showProposed }) {
  return (
    <div className="absolute bottom-4 left-4 z-[500] flex flex-wrap gap-3 rounded-md border border-line bg-white/95 px-3 py-2 text-xs shadow-panel">
      {NODE_LEGEND.map((item) => (
        <Swatch key={item.label} label={item.label} color={item.color} />
      ))}
      {showProposed && (
        <>
          <Swatch label="Added" color="#16a34a" />
          <Swatch label="Modified" color="#d97706" />
        </>
      )}
    </div>
  );
}
