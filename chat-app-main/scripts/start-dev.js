import { spawn } from 'child_process';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const run = (name, workspace, args) => {
  const child = spawn(npmCommand, ['--workspace', workspace, ...args], {
    stdio: 'inherit',
    shell: false,
  });

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`${name} stopped with exit code ${code}`);
    }
  });

  return child;
};

const backend = run('Backend', 'backend', ['run', 'dev']);
const frontend = run('Frontend', 'frontend', ['run', 'dev', '--', '--host', '127.0.0.1']);

const stopAll = () => {
  backend.kill();
  frontend.kill();
};

process.on('SIGINT', () => {
  stopAll();
  process.exit(0);
});

process.on('SIGTERM', () => {
  stopAll();
  process.exit(0);
});
