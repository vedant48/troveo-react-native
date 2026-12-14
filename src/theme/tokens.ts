/**
 * Design tokens extracted directly from Figma file `round-1_troveo--Copy-`
 * Frame `1` (node-id `71:920`, 412x3661) and its bound Figma variables.
 *
 * Every value below comes directly from the Figma frame — no values were invented.
 */

export const colors = {
  // Named Figma variables
  troveoWhite: '#F6F7F6',
  troveoBlack: '#212322',
  troveoGray: '#51565A',
  troveoLightGrey: '#EEECEB',
  troveoYellow: '#FFC300',
  troveoGreen: '#2C9683',
  troveoLightBlue: '#5E9AF9',
  color5: '#104088',
  color6: '#EF5828',
  blue: '#0063BE',
  dark: '#211E16',
  fieldGrey: '#7D7D7D',
  white: '#F5F7F6',
  onSurface: '#1D1B20',

  // Additional exact hex colors present in frame 71:920
  pureWhite: '#FFFFFF',
  black: '#000000',
  nearBlack: '#010101',
  charcoal: '#231F20',
  darkGray: '#2B2B2B',
  systemGray: '#D1D1D6',
  borderGray: '#D7D7D7',
  offWhiteCream: '#F5F7F1',
  paleYellow: '#F2F5A2',
  amberYellow: '#FFBD00',
  goldYellow: '#FEC107',
  mcDonaldsYellow: '#FFBC0D',
  warmYellow: '#FDBB20',
  tanGold: '#D09455',
  navyDark: '#0A1C40',
  navyDeep: '#041A54',
  navyMedium: '#175195',
  royalBlue: '#0052E2',
  indigo: '#4B5CCE',
  paleBlue: '#DDE8FF',
  red: '#DB0007',
  brightRed: '#EA0001',
  nintendoRed: '#E60012',
  starbucksGreen: '#00754A',
  mintGreen: '#D4E9E2',
  limeGreen: '#8FC539',

  // Translucent hex colors (RRGGBBAA)
  translucentGrayLight: '#3C3C432E',
  translucentGrayMedium: '#3C3C4399',
} as const;

export const gradients = {
  troveoGradient1: {
    type: 'GRADIENT_LINEAR',
    stops: [
      { color: '#FEC204', position: 0 },
      { color: '#FEC011', position: 0.17 },
      { color: '#FEB746', position: 0.27 },
      { color: '#FEB06D', position: 0.33 },
      { color: '#FEA89C', position: 0.45 },
      { color: '#FEA0D3', position: 0.53 },
      { color: '#F49FD5', position: 0.59 },
      { color: '#899AEE', position: 0.9 },
      { color: '#5F99F9', position: 1 },
    ],
  },
  iceToWhite: {
    type: 'GRADIENT_LINEAR',
    stops: [
      { color: '#BCE4ED', position: 0 },
      { color: '#FFFFFF', position: 0.57 },
      { color: '#FFFFFF', position: 1 },
    ],
  },
  warmToBlueSoft: {
    type: 'GRADIENT_LINEAR',
    stops: [
      { color: '#FFC30066', position: 0 },
      { color: '#FEA0D34D', position: 0.45 },
      { color: '#5E9AF94D', position: 1 },
    ],
  },
  grayFade: {
    type: 'GRADIENT_LINEAR',
    stops: [
      { color: '#51565A33', position: 0 },
      { color: '#51565A00', position: 1 },
    ],
  },
} as const;

export const fontFamilies = {
  poppins: 'Poppins',
  inter: 'Inter',
  roboto: 'Roboto',
} as const;

export const fontSizes = {
  size9: 9,
  size11: 11,
  size12: 12,
  size13_1: 13.1,
  size13_64: 13.64,
  size14: 14,
  size16: 16,
  size18: 18,
  size20: 20,
  size21_26: 21.26,
} as const;

export const fontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  black: '900',
} as const;

export const lineHeights = {
  lh13: 13,
  lh13_83: 13.83,
  lh13_97: 13.97,
  lh14: 14,
  lh14_12: 14.12,
  lh15_6: 15.6,
  lh16: 16,
  lh19_71: 19.71,
  lh20: 20,
  lh21_17: 21.17,
  lh21_6: 21.6,
  lh22_04: 22.04,
  lh24: 24,
  lh29_91: 29.91,
} as const;

export const letterSpacings = {
  zero: 0,
  ls0_07: 0.07,
  ls0_1: 0.1,
  ls0_106: 0.106,
  ls0_5: 0.5,
} as const;

export const spacing = {
  s0: 0,
  s4: 4,
  s4_39: 4.39,
  s5_33: 5.33,
  s5_6: 5.6,
  s6: 6,
  s8: 8,
  s8_53: 8.53,
  s10: 10,
  s10_23: 10.23,
  s12: 12,
  s14: 14,
  s20_47: 20.47,
  s41: 41,
  s43: 43,
} as const;

export const radii = {
  r1_1: 1.1,
  r8: 8,
  r8_38: 8.38,
  r9: 9,
  r11_07: 11.07,
  r12: 12,
  r16: 16,
  r21_97: 21.97,
  r23: 23,
  r23_26: 23.26,
  r24: 24,
  r28_05: 28.05,
  r30: 30,
  r48_97: 48.97,
  r62_5: 62.5,
  r64_06: 64.06,
  r100: 100,
  r180: 180,
} as const;

export interface ShadowToken {
  color: string;
  offset: { width: number; height: number };
  radius: number;
  spread: number;
}

export const shadows = {
  /** Figma variable `card` (used on Navigation Bar (Android)) */
  card: {
    color: '#00000026',
    offset: { width: 2, height: 1 },
    radius: 10,
    spread: 0,
  },
  /** Figma variable `M3/Elevation Light/2` (2-layer shadow on Rectangle 34624805) */
  elevationLight2: [
    {
      color: '#00000026',
      offset: { width: 0, height: 2 },
      radius: 6,
      spread: 2,
    },
    {
      color: '#0000004D',
      offset: { width: 0, height: 1 },
      radius: 2,
      spread: 0,
    },
  ],
  searchBar: {
    color: '#00000026',
    offset: { width: 0, height: 1 },
    radius: 3,
    spread: 2,
    boxShadow: '0px 1px 3px 2px #00000026',
  },
  offerCardSubtle: {
    color: '#00000012',
    offset: { width: 0, height: 0 },
    radius: 25,
    spread: 0,
  },
  softAmbient: {
    color: '#00000017',
    offset: { width: 0, height: 0 },
    radius: 23.41350746154785,
    spread: 0,
  },
  image: {
    color: '#00000014',
    offset: { width: 4.476677417755127, height: 5.968903541564941 },
    radius: 8.058019638061523,
    spread: 0,
  },
  frameGlow1: {
    color: '#00000026',
    offset: { width: 0, height: 0 },
    radius: 19.402984619140625,
    spread: 0,
  },
  frameGlow2: {
    color: '#00000026',
    offset: { width: 0, height: 0 },
    radius: 12.430036544799805,
    spread: 0,
  },
  frameGlow3: {
    color: '#00000026',
    offset: { width: 0, height: 0 },
    radius: 16.200000762939453,
    spread: 0,
  },
  frameGlow4: {
    color: '#00000026',
    offset: { width: 0, height: 0 },
    radius: 12.12686538696289,
    spread: 0,
  },
  groupBlue: {
    color: '#24415D4D',
    offset: { width: 2.1666665077209473, height: 2.1666665077209473 },
    radius: 14.44444465637207,
    spread: 0,
  },
  ellipse: {
    color: '#00000040',
    offset: { width: 0, height: 2.1666665077209473 },
    radius: 4.3333330154418945,
    spread: 0,
  },
} as const;

/**
 * Exact dimensional tokens measured from frame `71:920` (412x3661)
 * so components never hardcode widths, heights, icon sizes, or border widths.
 */
export const sizes = {
  borderHairline: 1,
  tabIndicatorHeight: 2,
  iconXs: 10,
  iconSm: 12,
  iconMd: 14,
  iconLg: 24,
  iconXl: 36,
  progressRing: 44,
  searchBarHeight: 60,
  tabBarHeight: 56,
  navBarHeight: 64,
  navIconContainerWidth: 56,
  navIconContainerHeight: 32,
  brandCircle: 64,
  brandBadge: 72,
  offerHeaderHeight: 72,
  nearbyLogoHeight: 72,
  treasureHeaderHeight: 80,
  popularCardWidth: 138,
  popularCardHeight: 150,
  popularTopHeight: 60,
  popularBadgeSize: 40,
  bannerHeight: 230,
  bannerCardHeight: 175.065,
  bannerBack2Top: 25.4,
  bannerFrontTop: 54.68,
  bannerRotatePos: '2.8deg',
  bannerRotateNeg: '-2.66deg',
  offerCardWidth: 313,
  screenMaxWidth: 412,
  includedBrandLogo: 32,
  cardThumbnailWidth: 71,
  cardThumbnailHeight: 44,
  hackHeaderHeight: 68,
  ctaButtonHeight: 49,
  viewAllButtonWidth: 142,
  viewAllButtonHeight: 37,
  walletCardStripHeight: 56,
  chipWidth: 20,
  chipHeight: 14,
  emblemSize: 28,
  dotSize: 4,
  fullPercent: '100%',
  halfPercent: '48.5%',
  quarterPercent: '23%',
} as const;

export const tokens = {
  colors,
  gradients,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacings,
  spacing,
  radii,
  shadows,
  sizes,
} as const;

export type ThemeTokens = typeof tokens;
