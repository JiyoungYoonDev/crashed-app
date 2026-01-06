'use client';

import { useState, useEffect } from 'react';

export const useDevOS = () => {
  const [systemStep, setSystemStep] = useState('BOOTING');

  useEffect(() => {
    if (systemStep === 'BOOTING') {
      const timer = setTimeout(() => setSystemStep('CRASHED'), 1000);
      return () => clearTimeout(timer);
    }
  }, [systemStep]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (systemStep === 'CRASHED' && e.key === 'Enter') {
        setSystemStep('RECOVERY');
      }
    };

    if (systemStep === 'CRASHED') {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [systemStep]);

  const handleCommandSuccess = () => {
    setTimeout(() => {
      setSystemStep('REBOOTING');
      setTimeout(() => {
        setSystemStep('DESKTOP');
      }, 2000);
    }, 1500);
  };

  return { systemStep, handleCommandSuccess };
};
