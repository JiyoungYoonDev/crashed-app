'use client';

import dynamic from 'next/dynamic';
import { getTerminalCommands } from '@/constants/terminal-command';

// [중요] Next.js에서 이 라이브러리를 쓰려면 반드시 dynamic import를 해야 합니다.
const Terminal = dynamic(() => import('react-console-emulator'), {
  ssr: false,
});

export const RecoveryTerminal = ({ onSuccess }) => {
  // Typewriter가 없어졌으므로 'SCANNING' 상태 관리가 필요 없습니다.
  // 바로 명령어를 가져와서 터미널에 주입합니다.
  const commands = getTerminalCommands(onSuccess);

  return (
    <div className='absolute inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4'>
      <div className='w-full max-w-3xl rounded-lg border border-green-500 bg-black shadow-[0_0_30px_rgba(0,255,0,0.3)] overflow-hidden flex flex-col'>
        
        <div className='flex items-center justify-between bg-green-900/20 px-4 py-2 border-b border-green-500/50'>
          <span className='text-sm font-bold text-green-400'>
            Emergency Shell v1.2
          </span>
          <div className='flex gap-2'>
            <div className='h-3 w-3 rounded-full bg-red-500/50'></div>
            <div className='h-3 w-3 rounded-full bg-yellow-500/50'></div>
            <div className='h-3 w-3 rounded-full bg-green-500/50'></div>
          </div>
        </div>

        <Terminal
          commands={commands}
          welcomeMessage={[
            '> Connecting to debug server... OK',
            "> Hint: try 'run_setup' to recover the system.",
            '',
          ]}
          promptLabel={'yoon@dev:~$'}
          autoFocus={true}
          style={{
            backgroundColor: 'transparent',
            color: '#00ff41',
            boxShadow: 'none',
            minHeight: '380px',
          }}
          contentStyle={{ padding: '0' }}
          inputStyle={{ color: '#00ff41', fontWeight: 'bold' }}
        />
      </div>
    </div>
  );
};