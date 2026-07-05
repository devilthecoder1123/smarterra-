import { cn } from '@/shared/utils/cn';

export function Panel({ title, actions, scroll = false, bodyClassName, children }) {
  return (
    <section className="rounded-md border border-line bg-white shadow-panel">
      {(title || actions) && (
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          {title && <h3 className="text-sm font-semibold">{title}</h3>}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={cn('p-4', scroll && 'max-h-80 overflow-auto', bodyClassName)}>{children}</div>
    </section>
  );
}
