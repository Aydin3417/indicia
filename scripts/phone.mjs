// W26-N: `npm run phone` — play the development build on a phone (Expo Go) on the same Wi-Fi as this PC.
// Starts the local API (server/dev.ts, 0.0.0.0:8787) and Metro in LAN mode, pinned to this PC's Wi-Fi address so the
// QR code and the app's API address (src/api/base.ts) both point at it. Ctrl+C stops both.
import { spawn, spawnSync } from 'node:child_process';
import os from 'node:os';

const API_PORT = Number(process.env.PORT ?? 8787);

/** The address a phone on the same Wi-Fi can reach: a private IPv4 on a Wi-Fi/Ethernet adapter, not a virtual one. */
function lanAddress() {
  if (process.env.REACT_NATIVE_PACKAGER_HOSTNAME) return process.env.REACT_NATIVE_PACKAGER_HOSTNAME;
  const virtual = /vEthernet|WSL|Hyper-V|VirtualBox|VMware|Docker|Loopback|Bluetooth|Tailscale|ZeroTier|vpn|utun|tun|tap/i;
  const privateIp = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;
  const all = [];
  for (const [name, addrs] of Object.entries(os.networkInterfaces())) {
    for (const a of addrs ?? []) {
      if (a.family !== 'IPv4' || a.internal || !privateIp.test(a.address) || virtual.test(name)) continue;
      all.push({ name, address: a.address, wifi: /wi-?fi|wlan|wireless/i.test(name) });
    }
  }
  all.sort((x, y) => Number(y.wifi) - Number(x.wifi) || Number(y.address.startsWith('192.168.')) - Number(x.address.startsWith('192.168.')));
  return all[0]?.address ?? null;
}

const ip = lanAddress();
if (!ip) {
  console.error('[phone] No Wi-Fi/Ethernet address found. Connect this PC to the same Wi-Fi as the phone and try again.');
  process.exit(1);
}

const env = { ...process.env, REACT_NATIVE_PACKAGER_HOSTNAME: ip };
const children = [];
const win = process.platform === 'win32';

function run(label, cmd, args, stdio) {
  const child = spawn(cmd, args, { env, stdio, shell: win });
  child.on('exit', (code) => {
    if (stopping) return;
    console.error(`[phone] ${label} stopped (code ${code}). Stopping everything.`);
    stop(code ?? 1);
  });
  children.push(child);
  return child;
}

let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const c of children) {
    if (c.exitCode !== null || !c.pid) continue;
    // shell:true on Windows wraps the process in cmd.exe; kill the whole tree
    if (win) spawnSync('taskkill', ['/pid', String(c.pid), '/T', '/F'], { stdio: 'ignore' });
    else c.kill('SIGTERM');
  }
  process.exit(code);
}
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

console.log(`\n[phone] This PC on Wi-Fi: ${ip}`);
console.log(`[phone] API:   http://${ip}:${API_PORT}   (open http://${ip}:${API_PORT}/health on the phone's browser to test)`);
console.log('[phone] Metro: starting… scan the QR code with the camera (iPhone) or Expo Go (Android).');
console.log('[phone] If Windows asks about Node.js and the firewall: tick "Private networks" and press Allow.\n');

/** An Indicia API already answering on this port (another terminal left open) is reused instead of colliding with it. */
async function apiAlreadyUp() {
  try {
    const res = await fetch(`http://127.0.0.1:${API_PORT}/health`, { signal: AbortSignal.timeout(1500) });
    return res.ok;
  } catch {
    return false;
  }
}

if (await apiAlreadyUp()) {
  console.log(`[phone] An API is already running on port ${API_PORT} (another terminal?) — using that one.`);
  console.log('[phone] If the game acts strangely, close the other terminal and run `npm run phone` again.\n');
} else {
  const server = run('API', 'npx', ['tsx', 'server/dev.ts'], ['ignore', 'pipe', 'pipe']);
  server.stdout.on('data', (d) => process.stdout.write(`[api] ${d}`));
  server.stderr.on('data', (d) => {
    const s = String(d);
    process.stderr.write(`[api] ${s}`);
    if (/EADDRINUSE/.test(s)) console.error(`[phone] Port ${API_PORT} is busy with another program. Close it and run again.`);
  });
}

run('Metro', 'npx', ['expo', 'start', '--lan', ...process.argv.slice(2)], 'inherit');
