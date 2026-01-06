'use client';

import { useState } from 'react';
import TypeWriter from 'typewriter-effect';
import { ResumeContent } from '../content/ResumeContent';
import { Window } from './Window';

export const DesktopEnvironment = () => {
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [openWindow, setOpenWindow] = useState(null);

  return (
    <div className='absolute inset-0 bg-[#008080] flex flex-col items-center justify-center text-black'>
      {showPortfolio && (
        <div className='absolute top-10 left-10 grid grid-cols-1 gap-8 animate-fade-in'>
          <DesktopIcon
            label='Projects'
            emoji='📂'
            onClick={() => setOpenWindow('projects')}
          />
          <DesktopIcon
            label='Resume'
            emoji='📄'
            onClick={() =>
              window.open('/Jiyoung_Yoon_Resume_2026.pdf', '_blank')
            }
          />
        </div>
      )}

      {openWindow === 'resume' && (
        <Window
          title='Jiyoung Yoon - Resume'
          onClose={() => setOpenWindow(null)}
          noPadding={true}
        >
          <ResumeContent />
        </Window>
      )}

      {openWindow === 'projects' && (
        <Window title='My Projects' onClose={() => setOpenWindow(null)}>
          <div className='p-10 text-center'>🚧 Projects Coming Soon...</div>
        </Window>
      )}
      {!showPortfolio && (
        <div className='flex flex-col items-center z-50 animate-slide-up'>
          <div className='relative w-40 h-40 mb-4 animate-bounce-slow'>
            <img
              src='https://api.dicebear.com/9.x/pixel-art/svg?seed=YoonDev'
              alt='Pixel Character'
              className='w-full h-full object-contain drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]'
            />
          </div>

          <div className='w-[90vw] max-w-2xl bg-white border-4 border-black p-6 shadow-[8px_8px_0px_rgba(0,0,0,0.5)] relative'>
            <div className='absolute -top-5 left-4 bg-blue-600 text-white px-4 py-1 border-2 border-black font-bold shadow-[2px_2px_0px_rgba(0,0,0,1)]'>
              SOFTWARE ENGINEER YOON
            </div>
            <div>
              <TypeWriter
                onInit={(typewriter) => {
                  typewriter
                    .changeDelay(50)
                    .typeString('Thanks for repairing my system! <br/>')
                    .pauseFor(500)
                    .typeString(
                      'I am the developer of this zone, <span style="color: blue;">Jiyoung Yoon</span>.'
                    )
                    .typeString('<br/>Welcome to my portfolio OS!<br/><br/>')
                    .typeString(
                      'Feel free to explore my projects and resume by clicking the icon below'
                    )
                    .start();
                }}
              />
            </div>

            <button
              onClick={() => setShowPortfolio(true)}
              className='absolute bottom-0 right-4 animate-pulse text-2xl hover:text-blue-600'
            >
              ▼
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const DesktopIcon = ({ label, emoji, onClick }) => (
  <button
    onClick={onClick}
    className='flex flex-col items-center cursor-pointer group focus:outline-none'
  >
    <div className='w-16 h-16 bg-white border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all flex items-center justify-center text-3xl active:bg-gray-200'>
      {emoji}
    </div>
    <span className='mt-2 font-bold text-white bg-blue-900 px-2 border border-transparent group-hover:border-white border-dashed'>
      {label}
    </span>
  </button>
);
