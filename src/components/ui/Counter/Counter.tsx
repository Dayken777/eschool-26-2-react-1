import { Minus, Plus } from 'lucide-react';
import s from './Counter.module.css';

export interface CounterProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

export default function Counter({ value, onChange, min }: CounterProps) {
  return (
    <div
      className={s.counter}
      role="group"
    >
      <button
        type="button"
        disabled={value === min}
        aria-label="Уменьшить количество"
        onClick={() => onChange(value - 1)}
      >
        <Minus
          size={16}
          aria-hidden="true"
        />
      </button>

      <span
        className={s.quantity}
        aria-live="polite"
      >
        {value}
      </span>

      <button
        type="button"
        aria-label="Увеличить количество"
        onClick={() => onChange(value + 1)}
      >
        <Plus
          size={16}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
