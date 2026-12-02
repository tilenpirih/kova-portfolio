import type { ThemeDefinition } from 'vuetify'
import type { ExternalVuetifyOptions } from 'vuetify-nuxt-module'

// Kova's own dark theme (~/Work/self-hosted-git/vuetify.config.ts), so the site and the screenshots on it read as one
// thing. Plus the logo's two colours: Kova blue and the orange of its dot.
// ponytail: dark only, the screenshots and the trailer are dark; add Kova's light theme and a toggle if asked.
const dark: ThemeDefinition = {
  dark: true,
  colors: {
    'background': '#0b0e17',
    'surface': '#10131c',
    'surface-dim': '#10131c',
    'surface-bright': '#363943',
    'surface-container-lowest': '#0b0e17',
    'surface-container-low': '#181b25',
    'surface-container': '#1c1f29',
    'surface-container-high': '#262a34',
    'surface-container-highest': '#31353f',
    'surface-light': '#262a34',
    'on-surface': '#e0e2ef',
    'on-background': '#e0e2ef',
    'outline': '#8c909f',
    'outline-variant': '#424654',
    'primary': '#b0c6ff',
    'on-primary': '#002d6f',
    'primary-container': '#00419c',
    'on-primary-container': '#d9e2ff',
    'secondary': '#c3c3eb',
    'on-secondary': '#2c2e4d',
    'secondary-container': '#434465',
    'on-secondary-container': '#e1e0ff',
    'tertiary': '#cebef7',
    'on-tertiary': '#352857',
    'error': '#ffb4ab',
    'on-error': '#690005',
    'success': '#81c784',
    'on-success': '#000000',
    'warning': '#ffb74d',
    'on-warning': '#000000',
    'info': '#90caf9',
    'on-info': '#000000',
    'brand': '#2f6bdb',
    'on-brand': '#ffffff',
    'ember': '#ff8a3d',
    'on-ember': '#2b1300',
  },
  variables: { 'medium-emphasis-opacity': 0.75 },
}

export default {
  theme: {
    defaultTheme: 'dark',
    themes: { dark },
  },
  icons: {
    defaultSet: 'mdi-svg',
  },
  defaults: {
    VBtn: { rounded: 'lg', class: 'normal-case' },
    VTooltip: { location: 'top' },
  },
} satisfies ExternalVuetifyOptions

export const themeColors = Object.keys(dark.colors!)
