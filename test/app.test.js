import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateWellnessScore, chooseFocus, createPlan, habitProgress, HABITS } from '../src/app.js';

test('calculateWellnessScore keeps scores within 0-100 and rewards healthy inputs', () => {
  assert.equal(calculateWellnessScore({ energy: 5, sleep: 'high', stress: 'low' }), 100);
  assert.equal(calculateWellnessScore({ energy: 1, sleep: 'low', stress: 'high' }), 28);
});

test('chooseFocus prioritizes severe sleep and stress signals before selected goal', () => {
  assert.equal(chooseFocus({ energy: 5, sleep: 'low', stress: 'low', goal: 'movement' }), 'sleep');
  assert.equal(chooseFocus({ energy: 5, sleep: 'high', stress: 'high', goal: 'movement' }), 'stress');
});

test('createPlan returns personalized plan metadata and actions', () => {
  const plan = createPlan({ name: '지우', energy: 2, sleep: 'medium', stress: 'medium', goal: 'movement' });
  assert.equal(plan.name, '지우');
  assert.equal(plan.focus, 'movement');
  assert.ok(plan.actions.length >= 3);
});

test('habitProgress calculates completion percentage from habit map', () => {
  assert.equal(habitProgress({ [HABITS[0]]: true, [HABITS[1]]: true }), 50);
  assert.equal(habitProgress({}), 0);
});
