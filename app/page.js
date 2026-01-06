'use client';

import { BootScreen } from '@/components/os/BootScreen';
import { CrashScreen } from '@/components/os/CrashScreen';
import { RecoveryTerminal } from '@/components/os/RecoveryTerminal';
import { useDevOS } from '@/hooks/useDevOS';
import TypeWriter from 'typewriter-effect';
import dynamic from 'next/dynamic';
import { DesktopEnvironment } from '@/components/os/DesktopEnvironment';

const Terminal = dynamic(() => import('react-console-emulator'), {
  ssr: false,
  loading: () => (
    <p className='font-mono text-green-400'>Booting terminal...</p>
  ),
});

export default function Home() {
  const { systemStep, handleCommandSuccess } = useDevOS();

  console.log('Current system step:', systemStep);
  return (
    <div className='flex min-h-screen w-full flex-col items-center justify-center bg-black font-mono text-green-500 overflow-hidden relative'>
      {systemStep === 'BOOTING' && <BootScreen />}
      {systemStep === 'CRASHED' && <CrashScreen />}
      {systemStep === 'RECOVERY' && (
        <RecoveryTerminal onSuccess={handleCommandSuccess} />
      )}

      {systemStep === 'REBOOTING' && (
        <div className='absolute inset-0 z-[100] bg-black flex items-center justify-center'>
          <TypeWriter
            options={{ delay: 50 }}
            onInit={(typewriter) => {
              typewriter.typeString('System Rebooting...').start();
            }}
          />
        </div>
      )}
      {systemStep === 'DESKTOP' && <DesktopEnvironment />}
    </div>
  );
}
