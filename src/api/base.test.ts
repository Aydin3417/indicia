// W26-N: a phone on the same Wi-Fi must reach the dev API through the PC's LAN address, not its own localhost.
import test from 'node:test';
import assert from 'node:assert/strict';
import { metroHost, resolveApiBase } from './base';

test('EXPO_PUBLIC_API_URL always wins and loses its trailing slash', () => {
  assert.equal(resolveApiBase({ envUrl: 'https://x.supabase.co/functions/v1/api/', dev: true, hostUri: '10.0.0.2:8081' }),
    'https://x.supabase.co/functions/v1/api');
  assert.equal(resolveApiBase({ envUrl: 'https://api.example.com', dev: false }), 'https://api.example.com');
});

test('development on a phone: the Metro LAN host with the API port', () => {
  assert.equal(resolveApiBase({ dev: true, hostUri: '192.168.1.107:8081' }), 'http://192.168.1.107:8787');
  assert.equal(resolveApiBase({ dev: true, hostUri: 'exp://192.168.1.107:8081/--/' }), 'http://192.168.1.107:8787');
  assert.equal(resolveApiBase({ dev: true, hostUri: '[fe80::1]:8081' }), 'http://[fe80::1]:8787');
});

test('development without a usable Metro host falls back to localhost', () => {
  assert.equal(resolveApiBase({ dev: true }), 'http://localhost:8787');
  assert.equal(resolveApiBase({ dev: true, hostUri: '' }), 'http://localhost:8787');
  assert.equal(resolveApiBase({ dev: true, hostUri: 'abc-anonymous-8081.exp.direct' }), 'http://localhost:8787');
  assert.equal(resolveApiBase({ dev: true, envUrl: '  ' }), 'http://localhost:8787');
});

test('a release build without an API address gets none', () => {
  assert.equal(resolveApiBase({ dev: false, hostUri: '192.168.1.107:8081' }), '');
});

test('metroHost', () => {
  assert.equal(metroHost('localhost:8081'), 'localhost');
  assert.equal(metroHost(null), null);
});
