import { forwardRef } from 'react';

const CONTROL =
  'w-full rounded-md border border-line-strong bg-white px-3 py-2 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft';

const FieldShell = ({ label, error, hint, suffix, children }) => (
  <label className="flex flex-col gap-1">
    {label && <span className="text-xs font-semibold text-slate-500">{label}</span>}
    {suffix ? (
      <span className="flex items-center gap-2">
        {children}
        <span className="text-xs text-slate-400">{suffix}</span>
      </span>
    ) : (
      children
    )}
    {error ? (
      <span className="text-xs text-red-600">{error}</span>
    ) : (
      hint && <span className="text-xs text-slate-400">{hint}</span>
    )}
  </label>
);

export const TextField = forwardRef(function TextField(
  { label, error, hint, suffix, ...rest },
  ref,
) {
  return (
    <FieldShell label={label} error={error} hint={hint} suffix={suffix}>
      <input ref={ref} className={CONTROL} {...rest} />
    </FieldShell>
  );
});

export const TextAreaField = forwardRef(function TextAreaField(
  { label, error, hint, ...rest },
  ref,
) {
  return (
    <FieldShell label={label} error={error} hint={hint}>
      <textarea ref={ref} rows={3} className={`${CONTROL} resize-y`} {...rest} />
    </FieldShell>
  );
});

export const SelectField = forwardRef(function SelectField(
  { label, error, hint, options = [], placeholder, ...rest },
  ref,
) {
  return (
    <FieldShell label={label} error={error} hint={hint}>
      <select ref={ref} className={CONTROL} {...rest}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
});
