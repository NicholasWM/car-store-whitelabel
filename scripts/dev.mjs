// Sobe API e Web em paralelo (dev). Use: pnpm dev
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const agent = process.env.npm_config_user_agent || 'npm';
const pm = agent.includes('pnpm') ? 'pnpm' : 'npm';
const filter = (name) => (pm === 'pnpm' ? ['--filter', name, 'run'] : ['--workspace', name, 'run']);

function run(name, args, color) {
  const child = spawn(pm, args, { cwd: root });
  const paint = (line) => '\x1b[' + color + 'm[' + name + ']\x1b[0m ' + line;
  child.stdout.on('data', (d) => d.toString().split('\n').filter(Boolean).forEach((l) => console.log(paint(l))));
  child.stderr.on('data', (d) => d.toString().split('\n').filter(Boolean).forEach((l) => console.error(paint(l))));
  child.on('exit', (code) => { console.log(paint('saiu com código ' + (code ?? 0))); process.exit(code ?? 0); });
  return child;
}

const children = [
  run('api', [...filter('@cs/api'), 'dev'], '36'),
  run('web', [...filter('@cs/web'), 'dev'], '35'),
];
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => { children.forEach((c) => c.kill('SIGTERM')); process.exit(0); });
}
