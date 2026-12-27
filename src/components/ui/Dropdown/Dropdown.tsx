import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentPropsWithoutRef, KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import s from './Dropdown.module.css';

export interface DropdownProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'onClick' | 'onKeyDown'
> {
  label?: string;
  options: { value: string; label: string; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function Dropdown({
  label, options, value, onChange, placeholder = 'Выберите вариант',
  className, disabled, name, id, ...props
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const buttonId = id ?? generatedId;
  const listId = `${generatedId}-list`;
  const selected = options.find((option) => option.value === value);
  const expanded = open && !disabled;

  useEffect(() => {
    if (!expanded) return;

    const selectedOption = listRef.current?.querySelector<HTMLButtonElement>(
      '[aria-selected="true"]:not(:disabled)',
    );
    const firstOption = listRef.current?.querySelector<HTMLButtonElement>('button:not(:disabled)');
    (selectedOption ?? firstOption)?.focus();

    const closeOutside = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [expanded]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (!expanded) {
      setOpen(true);
      return;
    }
    const items = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [],
    );
    if (!items.length) return;
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
      : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className={s.wrapper}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      {label && <label className={s.label} htmlFor={buttonId}>{label}</label>}
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
      <button
        {...props}
        ref={buttonRef}
        id={buttonId}
        type="button"
        className={[s.trigger, className].filter(Boolean).join(' ')}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        onClick={() => setOpen(!open)}
      >
        <span className={!selected ? s.placeholder : undefined}>{selected?.label ?? placeholder}</span>
        <ChevronDown size={18} className={expanded ? s.rotated : undefined} aria-hidden="true" />
      </button>
      {expanded && (
        <div ref={listRef} id={listId} role="listbox" aria-label={label ?? placeholder} className={s.list}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              disabled={option.disabled}
              tabIndex={-1}
              className={s.option}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
                buttonRef.current?.focus();
              }}
            >
              <span>{option.label}</span>
              {option.value === value && <Check size={18} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
