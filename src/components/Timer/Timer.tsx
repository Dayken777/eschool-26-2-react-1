import { useEffect, useState } from 'react';
import Panel from '../ui/Panel/Panel';
import Section from '../ui/Section/Section';
import Container from '../ui/Container/Container';
import Heading from '../ui/Heading/Heading';
import s from './Timer.module.css';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = window.setInterval(() => {
      setSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const handleToggle = () => {
    setIsRunning((running) => !running);
  };

  const handleBack = () => {
    setSeconds((seconds) => Math.max(0, seconds - 10));
  };

  const handleForward = () => {
    setSeconds((seconds) => seconds + 10);
  };

  const handleReset = () => {
    setSeconds(0);
    setIsRunning(false);
  };
  return (
    <Section>
      <Container>
        <Heading className={s.heading}>Таймер</Heading>
        <Panel className={s.timer}>
          <TimerDisplay seconds={seconds} />
          <TimerControls
            isRunning={isRunning}
            onToggle={handleToggle}
            onBack={handleBack}
            onForward={handleForward}
            onReset={handleReset}
          />
        </Panel>
      </Container>
    </Section>
  );
}
