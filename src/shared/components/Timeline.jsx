export function Timeline({ children }) {
  return <div className="flex flex-col gap-3">{children}</div>;
}

export function TimelineItem({ isLast = false, dotColor, children, meta }) {
  return (
    <div className="grid grid-cols-[16px_1fr] gap-3">
      <div className="flex flex-col items-center">
        <span
          className="mt-1 h-2.5 w-2.5 rounded-full bg-accent"
          style={dotColor ? { background: dotColor } : undefined}
        />
        {!isLast && <span className="mt-1 w-px flex-1 bg-line" />}
      </div>
      <div className="pb-1">
        {children}
        {meta && <div className="text-2xs text-slate-400">{meta}</div>}
      </div>
    </div>
  );
}
