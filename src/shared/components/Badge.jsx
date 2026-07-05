import { cn } from '@/shared/utils/cn';

const INTENTS = {
  neutral: 'bg-slate-100 text-slate-600',
  info: 'bg-teal-100 text-teal-700',
  warning: 'bg-amber-100 text-amber-700',
  success: 'bg-emerald-100 text-emerald-700',
  danger: 'bg-red-100 text-red-700',
};

export function Badge({ intent = 'neutral', children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs font-semibold',
        INTENTS[intent],
      )}
    >
      {children}
    </span>
  );
}
