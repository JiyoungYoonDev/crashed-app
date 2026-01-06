export const getTerminalCommands = (onSuccess) => ({
  fix_config: {
    description: 'Repair configuration file',
    fn: () => {
      if (typeof onSuccess === 'function') onSuccess();
      return 'Patching config.js... SUCCESS \nRebooting System...';
    },
  },
  run_setup: {
    description: 'Run Yoon.DevOS system recovery setup',
    usage: 'run_setup',
    fn: () => {
      if (typeof onSuccess === 'function') {
        onSuccess();
      } else {
        console.error('onSuccess is not a function');
      }
      return (
        '--------------------------------------\n' +
        '> Initializing Yoon.DevOS.Core...\n' +
        '> Loading Java.Core.............OK\n' +
        '> Loading SpringBoot.API........OK\n' +
        '> Loading React.UI..............OK\n' +
        '> System recovery complete! ✅\n' +
        '--------------------------------------\n' +
        'Welcome to the desktop environment.'
      );
    },
  },
  echo: {
    description: 'echo a passed string',
    usage: 'echo <string>',
    fn: (...args) => args.join(' '),
  },
});
