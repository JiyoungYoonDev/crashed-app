import Typewriter from 'typewriter-effect';

export const CrashScreen = () => {
  return (
    <div className='absolute inset-0 z-10 flex flex-col p-10 bg-blue-900 text-white selection:bg-red-500'>
      <div>
        <Typewriter
          onInit={(typeWriter) => {
            typeWriter
              .changeDelay(10)
              .typeString('Checking file system on C: ...<br/>')
              .pauseFor(300)
              .typeString(
                '<span style="color: #ff555; font-weight: bold;"> CRITICAL ERROR: UserProfile_Yoon failed to load.</span><br/>'
              )
              .typeString('<br/> STATUS: SYSTEM CRASHED<br/>')
              .start();
          }}
        />
      </div>
      <h1 className='text-4xl'> :( </h1>
      <p className='text-xl'>
        Your PC ran into a problem and let's fix it together.
      </p>
      <div className='mt-20 animate-bounce text-yellow-300 font-bold text-xl border-2 border-yellow-300 p-4 w-fit'>
        PRESS [ENTER] TO LAUNCH EMERGENCY DEBUGGER
      </div>
    </div>
  );
};
