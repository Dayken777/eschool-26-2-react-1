import s from './Switcher.module.css';

export interface SwitcherProps<T extends string> {
  label?: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}

export default function Switcher<T extends string>({
  label,
  options,
  value,
  onChange,
}: SwitcherProps<T>) {
  return (
    <fieldset className={s.field}>
      {label && <legend className={s.label}>{label}</legend>}

      <div className={s.switcher}>
        {(Object.keys(options) as T[]).map((key) => (
          <button
            key={key}
            type="button"
            disabled={value === key}
            aria-pressed={value === key}
            onClick={() => onChange(key)}
          >
            {options[key]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
