import test from 'node:test';
import assert from 'node:assert/strict';
import { currentProfile, requiresSignIn, addProfile, headerAccount } from './src/account.js';
import { settings } from './src/faculty.js';
import { learningPreferences } from './src/learning.js';
import { balance } from './src/credits.js';

const local = { clientId: null, user: null };
const signedOut = { clientId: 'configured', user: null };
const google = { ...signedOut, user: { id: '123', name: 'Learner' } };
const other = { ...signedOut, user: { id: '456', name: 'Learner' } };
test('public sign-in is available even with a preview learner, while internal profiles stay accessible', () => {
  const learner = { name: 'Demo' };
  assert.equal(headerAccount(local, learner, true), 'account');
  assert.equal(headerAccount(local, learner, false), 'profile');
  assert.equal(headerAccount(google, learner, true), 'profile');
  assert.equal(headerAccount(google, null, true), 'account');
  assert.equal(headerAccount(signedOut, null, true), 'account');
  assert.equal(headerAccount(local, null, false, true), 'hidden');
  assert.equal(headerAccount(local, null, false, false, true), 'profile');
});
const draft = {
  name: 'Learner',
  catalog: { level: 'al', syllabus: 'local', medium: 'si' },
  classroom: { name: 'Lee', teacher: 3, difficulty: 'Hard', focus: 'examples', fontSize: 11 },
};

function fixture() {
  const guest = { name: 'Guest', solved: [0], best: { 0: 2 }, boards: [{ subject: 'physics' }] };
  balance(guest);
  guest.wallet.free = 220;
  return { profiles: [guest], active: 0 };
}

test('All classroom entry paths require a completed learner, including deep links', () => {
  for (const session of [local, signedOut, google, { unavailable: true }]) {
    for (const path of [
      'lesson',
      'lesson/chemistry',
      'setup/chemistry',
      'personalize',
      'edit-profile',
    ]) {
      assert.ok(requiresSignIn(path, session, null));
      assert.equal(requiresSignIn(path, session, draft), false);
    }
    for (const path of ['teacher', 'game', 'game/physics', 'pricing', 'products'])
      assert.equal(requiresSignIn(path, session, null), false);
    assert.equal(
      requiresSignIn('create', session, null),
      !session.user && session.clientId !== null,
    );
  }
});

test('A returning local profile skips setup and can never count as Google sign-in', () => {
  const data = fixture();
  assert.equal(currentProfile(data, local), null);
  addProfile(data, local, draft, false);
  const restored = JSON.parse(JSON.stringify(data));
  const learner = currentProfile(restored, local);
  assert.deepEqual(settings(learner), { name: 'Lee', teacher: 3, difficulty: 'Hard' });
  assert.deepEqual(learningPreferences(learner), { focus: 'examples', fontSize: 11 });
  assert.equal(balance(learner).credits, 300);
  assert.equal(balance(data.profiles[0]).credits, 220);
  for (const session of [signedOut, google, { unavailable: true }])
    assert.equal(currentProfile(restored, session), null);
  restored.active = 0;
  assert.equal(currentProfile(restored, local), null);
});

test('Google learners with the same name stay separate from one another and local profiles', () => {
  const data = fixture();
  addProfile(data, google, draft, true);
  const linked = currentProfile(data, google);
  assert.equal(balance(linked).credits, 220);
  assert.equal(linked.boards[0].subject, 'physics');
  assert.equal(balance(data.profiles[0]).credits, 300);
  assert.equal(data.profiles[0].boards, undefined);
  for (const session of [signedOut, other, local])
    assert.equal(currentProfile(data, session), null);
  addProfile(data, other, draft, false);
  assert.equal(data.profiles.length, 1);
  const reloaded = JSON.parse(JSON.stringify(data));
  assert.equal(balance(currentProfile(reloaded, other)).credits, 300);
  assert.deepEqual(currentProfile(reloaded, google), linked);
  assert.equal(currentProfile(reloaded, signedOut), null);
});
