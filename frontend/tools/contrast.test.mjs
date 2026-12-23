import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const css = readFileSync(new URL('../src/styles.scss', import.meta.url), 'utf8');
const [lightCss, darkCss] = css.split('@media (prefers-color-scheme: dark)');

const readColors = (text) =>
  Object.fromEntries(
    [...text.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map((match) => [match[1], match[2]]),
  );

const light = readColors(lightCss);
const themes = { light, dark: { ...light, ...readColors(darkCss) } };

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const TEXT = 4.5;
const NON_TEXT = 3;
const pairs = [
  ['text', 'page', TEXT],
  ['text', 'surface', TEXT],
  ['text-muted', 'page', TEXT],
  ['text-muted', 'surface', TEXT],
  ['action', 'page', TEXT],
  ['action', 'surface', TEXT],
  ['on-action', 'action', TEXT],
  ['status-available', 'surface', TEXT],
  ['status-limited', 'surface', TEXT],
  ['status-full', 'surface', TEXT],
  ['control', 'page', NON_TEXT],
  ['control', 'surface', NON_TEXT],
];

for (const [name, colors] of Object.entries(themes)) {
  describe(`${name} theme contrast`, () => {
    for (const [front, back, minimum] of pairs) {
      it(`${front} on ${back} is at least ${minimum}:1`, () => {
        const ratio = contrast(colors[front], colors[back]);
        assert.ok(ratio >= minimum, `${ratio.toFixed(2)}:1`);
      });
    }
  });
}

it('defines every colour separately for the dark theme', () => {
  assert.deepEqual(Object.keys(readColors(darkCss)).sort(), Object.keys(light).sort());
});
