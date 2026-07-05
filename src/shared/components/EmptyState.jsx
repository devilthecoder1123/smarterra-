export function EmptyState({ title, hint, children }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-slate-500">
      {title && <strong>{title}</strong>}
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
      {children}
    </div>
  );
}
