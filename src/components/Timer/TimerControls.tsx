import { Pause, Play, RotateCcw } from 'lucide-react';
import Button from '../ui/Button/Button';
import s from './TimerControls.module.css';

interface TimerControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onBack: () => void;
  onForward: () => void;
  onReset: () => void;
}

export default function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }: TimerControlsProps) {
  const Icon = isRunning ? Pause : Play;

  return (
    <div className={s.controls}>
      <Button className={s.secondary} aria-label="Уменьшить на 10 секунд" onClick={onBack}>
        −10 сек
      </Button>
      <Button className={s.start} onClick={onToggle}>
        <Icon size={28} aria-hidden="true" />
        {isRunning ? 'Стоп' : 'Старт'}
      </Button>
      <Button className={s.secondary} aria-label="Увеличить на 10 секунд" onClick={onForward}>
        +10 сек
      </Button>
      <Button className={`${s.secondary} ${s.reset}`} onClick={onReset}>
        <RotateCcw size={24} aria-hidden="true" />
        Сброс
      </Button>
    </div>
  );
}
