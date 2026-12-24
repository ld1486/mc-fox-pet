'use strict';

/* The three appearances the desk and the pet overlays can wear. `light` is
 * pure white, `dark` is built from the red fox's own coat colours, and
 * `night` is a separate low-glare midnight palette. */
const THEMES = ['light', 'dark', 'night'];

const THEME_BG = {
  light: '#ffffff',
  dark: '#a3481f',
  night: '#0b1120',
};

function normalizeTheme(value) {
  return THEMES.includes(value) ? value : 'light';
}

module.exports = { THEMES, THEME_BG, normalizeTheme };
