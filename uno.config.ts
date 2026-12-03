import presetWind4 from '@unocss/preset-wind4'
import { defineConfig } from 'unocss'
import { createThemeVariants } from 'unocss-preset-vuetify'
import { themeColors } from './vuetify.config'

// Same setup as Kova and TIM: UnoCSS writes the utilities (Vuetify's are off in settings.scss), in their own CSS layers.
export default defineConfig({
  presets: [
    presetWind4({
      preflights: { reset: false },
      dark: { dark: '.v-theme--dark', light: '.v-theme--light' },
    }),
  ],
  outputToCssLayers: {
    cssLayerName: layer => layer === 'properties' ? null : `uno-${layer}`,
  },
  variants: createThemeVariants(['dark']),
  theme: {
    // Vuetify 4's defaults (Material 3's window classes), so sm: and md: mean the same in both.
    breakpoint: { sm: '600px', md: '840px', lg: '1145px', xl: '1545px' },
    // Every Vuetify theme colour as a UnoCSS one; plain rgb() so the /50 opacity modifier works through color-mix().
    colors: Object.fromEntries(themeColors.map(c => [c, `rgb(var(--v-theme-${c}))`])),
    font: {
      heading: 'var(--v-font-heading)',
      body: 'var(--v-font-body)',
      code: 'var(--v-font-code)',
    },
  },
  safelist: [
    ...['', '-lg', '-xl', '-pill', '-circle'].map(suffix => `rounded${suffix}`),
    ...['primary', 'brand', 'ember', 'success', 'warning', 'info'].flatMap(c => [`bg-${c}`, `text-${c}`]),
  ],
  shortcuts: {
    'wrap': 'w-full max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8',
    'eyebrow': 'font-body text-[.75rem] font-[700] tracking-[.14em] uppercase text-ember',
    // The trailer's type: Inter, heavy and tight.
    'text-hero': 'font-heading text-[2.6rem] sm:text-[3.6rem] lg:text-[4.6rem] font-[800] leading-[1.02] tracking-[-.035em]',
    'text-section': 'font-heading text-[1.75rem] sm:text-[2.25rem] font-[700] leading-[1.15] tracking-[-.02em]',
    'text-display-small': 'font-heading text-[2.25rem] font-[800] leading-[1.1] tracking-[-.02em]',
    'text-headline-small': 'font-heading text-[1.5rem] font-[700] leading-[1.3] tracking-[-.01em]',
    'text-title-large': 'font-heading text-[1.25rem] font-[700] leading-[1.3] tracking-[-.005em]',
    'text-title-medium': 'font-body text-[1rem] font-[600] leading-[1.5]',
    'text-title-small': 'font-body text-[.875rem] font-[600] leading-[1.43]',
    'text-body-large': 'font-body text-[1.0625rem] font-[400] leading-[1.6]',
    'text-body-medium': 'font-body text-[.9375rem] font-[400] leading-[1.55]',
    'text-body-small': 'font-body text-[.8125rem] font-[400] leading-[1.45]',
    'text-label-large': 'font-body text-[.875rem] font-[500] leading-[1.43]',
    'text-label-small': 'font-body text-[.6875rem] font-[500] leading-[1.45] tracking-[.03em]',
    'text-medium-emphasis': '[color:rgba(var(--v-theme-on-background),var(--v-medium-emphasis-opacity))]',
    'lead': 'text-body-large text-medium-emphasis max-w-[42rem]',
  },
})
