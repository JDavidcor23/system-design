import { useState, useEffect, useRef } from 'react';
import { STEPS, Step } from './HttpJourney.constants';

export interface HttpJourneyHook {
  tab: number;
  step: number;
  tick: number;
  handleTabChange: (index: number) => void;
  goToStep: (n: number) => void;
  currentStepData: Step;
}

export const useHttpJourney = (): HttpJourneyHook => {
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const [tick, setTick] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let t = 0;
    const loop = () => {
      t++;
      setTick(t);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const goToStep = (n: number) => {
    if (n >= 0 && n < STEPS.length) {
      setStep(n);
    }
  };

  const handleTabChange = (index: number) => {
    setTab(index);
  };

  return {
    tab,
    step,
    tick,
    handleTabChange,
    goToStep,
    currentStepData: STEPS[step] as Step,
  };
};

export interface WhyTCPHook {
  ackStep: number;
  handleNext: (length: number) => void;
  handlePrev: () => void;
}

export const useWhyTCP = (): WhyTCPHook => {
  const [ackStep, setAckStep] = useState(0);
  
  const handleNext = (length: number) => {
    setAckStep(s => Math.min(length - 1, s + 1));
  };

  const handlePrev = () => {
    setAckStep(s => Math.max(0, s - 1));
  };

  return {
    ackStep,
    handleNext,
    handlePrev,
  };
};
