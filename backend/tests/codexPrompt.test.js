import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOL_BUILDERS, toPascalCaseIdentifier } from '../src/services/vibeEngine.js';
import { PREMIUM_AI_TOOLS } from '../src/services/userService.js';

const manifest = {
  componentId: 'cube-loader',
  displayName: 'Cube Loader',
  category: 'loader',
  description: 'Glass cube loader with refractive caustics.',
  sourceCode: 'export const CubeLoader = () => <div className="cube" />;',
  animationEngine: 'framer-motion',
  interactionTriggers: ['mount', 'hover'],
  dependencies: { npm: { 'framer-motion': '^11.0.0' } },
  props: [{ name: 'size', type: 'number' }],
  knownGotchas: ['Needs a square parent container.'],
};

test('the backend registers a codex builder', () => {
  assert.equal(typeof TOOL_BUILDERS.codex, 'function');
});

test('codex stays a free tool', () => {
  assert.equal(PREMIUM_AI_TOOLS.includes('codex'), false);
});

test('the codex contract embeds the source and the verification gates', () => {
  const prompt = TOOL_BUILDERS.codex(manifest);
  assert.ok(prompt.startsWith('# CODEX BUILD TASK'));
  assert.ok(prompt.includes(manifest.sourceCode));
  assert.ok(prompt.includes('src/components/ui/CubeLoader.tsx'));
  assert.ok(prompt.includes('npm run lint'));
  assert.ok(prompt.includes('npm run build'));
  assert.ok(prompt.includes('Never overwrite an existing file'));
});

test('codex slugs become valid identifiers', () => {
  assert.equal(toPascalCaseIdentifier('cube-loader'), 'CubeLoader');
  assert.equal(toPascalCaseIdentifier('3d-orbit'), 'UI3dOrbit');
  assert.equal(toPascalCaseIdentifier('---'), 'Component');
});
