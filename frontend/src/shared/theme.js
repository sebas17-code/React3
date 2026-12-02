import { createTheme, responsiveFontSizes } from '@mui/material/styles'

const palette = {
  ocean: '#0C5364',
  deep: '#123642',
  lagoon: '#168C91',
  aqua: '#DCEFED',
  coral: '#E8755D',
  coralDark: '#BE5845',
  ivory: '#F7F5EF',
  sand: '#E8DDCB',
  white: '#FFFFFF',
  ink: '#18343C',
  muted: '#687B7F',
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: palette.ocean, dark: palette.deep, light: palette.lagoon, contrastText: palette.white },
    secondary: { main: palette.coral, dark: palette.coralDark, light: '#F3A08F', contrastText: palette.white },
    background: { default: palette.ivory, paper: palette.white },
    text: { primary: palette.ink, secondary: palette.muted },
    divider: 'rgba(24, 52, 60, 0.12)',
    success: { main: '#397A66' },
    warning: { main: '#B77936' },
    error: { main: '#B94F4F' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 500, letterSpacing: '-0.055em', lineHeight: 0.98 },
    h2: { fontWeight: 500, letterSpacing: '-0.045em', lineHeight: 1.04 },
    h3: { fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1.12 },
    h4: { fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.18 },
    h5: { fontWeight: 600, letterSpacing: '-0.015em' },
    h6: { fontWeight: 600 },
    subtitle1: { lineHeight: 1.65 },
    body1: { lineHeight: 1.72 },
    body2: { lineHeight: 1.65 },
    overline: { fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 700, letterSpacing: '0.01em' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth', scrollPaddingTop: '88px' },
        body: { backgroundColor: palette.ivory },
        '::selection': { background: '#B9DFD9', color: palette.deep },
        'a:focus-visible, button:focus-visible, input:focus-visible, [tabindex]:focus-visible': {
          outline: `3px solid ${palette.coral}`,
          outlineOffset: '3px',
        },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
          '*, *::before, *::after': { scrollBehavior: 'auto !important', transitionDuration: '0.01ms !important', animationDuration: '0.01ms !important', animationIterationCount: '1 !important' },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minHeight: 46, borderRadius: 2, paddingInline: 22, transition: 'background-color .2s ease, transform .2s ease' },
        containedSecondary: { '&:hover': { backgroundColor: palette.coralDark, transform: 'translateY(-1px)' } },
        containedPrimary: { '&:hover': { backgroundColor: palette.deep, transform: 'translateY(-1px)' } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 2, backgroundColor: palette.white },
        notchedOutline: { borderColor: 'rgba(24, 52, 60, 0.2)' },
      },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 2, boxShadow: 'none' } } },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: 2 } } },
    MuiTableCell: { styleOverrides: { head: { color: palette.muted, fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' } } },
  },
})

export default responsiveFontSizes(theme)
