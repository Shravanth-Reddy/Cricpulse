import { spawn } from 'node:child_process';

const commands = [
  ['npm', ['run', 'dev:client']],
  ['npm', ['run', 'server']],
];

const children = commands.map(([command, args]) => {
  const child = spawn(command, args, {
    shell: true,
    stdio: 'inherit',
  });

  child.on('exit', code => {
    if (code && code !== 0) {
      children.forEach(other => {
        if (other !== child) other.kill();
      });
      process.exit(code);
    }
  });

  return child;
});

process.on('SIGINT', () => {
  children.forEach(child => child.kill());
  process.exit(0);
});
