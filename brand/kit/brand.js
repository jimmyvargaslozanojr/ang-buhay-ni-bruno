// {{TITLE}} brand: placeholder. Episode pages import this file for their intro and outro.
// Replace with the series' own logo, intro and outro (see projects/pipz-the-frog/brand/kit/brand.js).
export const BRAND = { name: '{{TITLE}}', tagline: '', disclaimer: '' };
export const INTRO_DURATION = 0;
export const OUTRO_DURATION = 0;

const empty = { duration: 0, frame() {}, hide() {} };
export async function buildIntro(parent, info = {}) { return empty; }
export async function buildOutro(parent, info = {}) { return empty; }
