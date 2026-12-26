import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const api = readFileSync('app/api/squad/route.ts', 'utf8');
const auth = readFileSync('app/api/squad-auth/route.ts', 'utf8');

test('billed squad API checks the login before anything else', () => {
  const check = api.indexOf('if (!isSquadToken(');
  assert.ok(check > 0 && check < api.indexOf('req.json()') && check < api.indexOf('api.anthropic.com'));
  assert.match(api, /status: 401/);
});

test('squad login cookie is not readable by scripts or other sites', () => {
  assert.match(auth, /httpOnly: true/);
  assert.match(auth, /sameSite: 'strict'/);
});

test('squad chat sends a user message first and reads text blocks by type', () => {
  assert.match(api, /messages: turns\.slice\(firstUser\)/);
  assert.match(api, /block\.type === 'text'/);
  assert.doesNotMatch(api, /content\[0\]|temperature|budget_tokens/);
});
