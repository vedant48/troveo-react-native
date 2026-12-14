import { ImageSource } from 'expo-image';
import { figmaAssets } from '../assets/figmaAssets';
import { colors } from '../theme/tokens';

export type HeaderTab = 'Rewards' | 'Nearby' | 'Favorites';

export interface ActivatedOffer {
  id: string;
  brand: string;
  subtitle: string;
  description: string;
  category: string;
  hashtags: string;
  daysLeft: string;
  headerBg: string;
  headerTextColor: string;
  logoBg: string;
  logoSource: ImageSource;
  cardSource: ImageSource;
  activated: boolean;
  channels: readonly string[];
}

export interface PopularRewardItem {
  id: string;
  brand: string;
  badgeSource?: ImageSource;
  wordmarkSource?: ImageSource;
  logoLabel: string;
  rewardText: string;
  topBg: string;
  logoTextColor: string;
}

export interface BrandGridItem {
  id: string;
  name: string;
  daysLeft: string;
  bg: string;
  imageSource?: ImageSource;
  label: string;
  labelColor: string;
  shape: 'circle' | 'square';
  urgent?: boolean;
}

export interface NearbyOfferItem {
  id: string;
  brand: string;
  symbolSource?: ImageSource;
  logoSource: ImageSource;
  description: string;
  distance: string;
  daysLeft: string;
  bottomBg: string;
  pillBg: string;
  pillTextColor: string;
}

export interface TreasureItem {
  id: string;
  brand: string;
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  headerBg: string;
  headerLogoSource: ImageSource;
  cardSource: ImageSource;
  fullBleedHeader?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  iconSource: ImageSource;
  active?: boolean;
}

export const HEADER_TABS: readonly { id: HeaderTab; iconSource: ImageSource }[] = [
  { id: 'Rewards', iconSource: figmaAssets.tabRewards },
  { id: 'Nearby', iconSource: figmaAssets.tabNearby },
  { id: 'Favorites', iconSource: figmaAssets.tabFavorites },
];

export const ACTIVATED_OFFERS: readonly ActivatedOffer[] = [
  {
    id: 'mcdonalds-activated',
    brand: 'McDonald’s',
    subtitle: 'Mobile Order & Pay',
    description:
      'Spend $15 or more using your eligible card and earn $5 back, up to 3 times (total of $15).',
    category: 'Fast Food Chains',
    hashtags: '#Fries #HappyMeal #McFlurry',
    daysLeft: '30 days left',
    headerBg: colors.mcDonaldsYellow,
    headerTextColor: colors.troveoBlack,
    logoBg: colors.red,
    logoSource: figmaAssets.mcdonaldsM,
    cardSource: figmaAssets.amexCard,
    activated: true,
    channels: ['Online', 'In-Store'],
  },
  {
    id: 'nintendo-activated',
    brand: 'Nintendo',
    subtitle: 'Digital Gift Card',
    description: 'Get 7% off on your Nintendo eShop digital gift card purchase!',
    category: 'Electronics & Home Goods Stores',
    hashtags: '#Switch #Gaming #eShop',
    daysLeft: '30 days left',
    headerBg: colors.indigo,
    headerTextColor: colors.pureWhite,
    logoBg: colors.nintendoRed,
    logoSource: figmaAssets.nintendoLogo,
    cardSource: figmaAssets.amexCard,
    activated: true,
    channels: ['Online'],
  },
];

export const EXPIRING_BANNER = {
  title: '4 favorites\nexpiring soon',
  subtitle: 'Sephora, Adidas, GAP, Wendy’s, use rewards now',
  back1Source: figmaAssets.bannerBack1,
  back2Source: figmaAssets.bannerBack2,
  imageSource: figmaAssets.bannerFront,
} as const;

export const POPULAR_REWARDS: readonly PopularRewardItem[] = [
  {
    id: 'alo',
    brand: 'alo',
    badgeSource: figmaAssets.aloBadge,
    wordmarkSource: figmaAssets.aloWordmark,
    logoLabel: 'alo',
    rewardText: '10% Cashback',
    topBg: colors.paleYellow,
    logoTextColor: colors.troveoBlack,
  },
  {
    id: 'lululemon',
    brand: 'lululemon',
    badgeSource: figmaAssets.lululemonBadge,
    wordmarkSource: figmaAssets.lululemonWordmark,
    logoLabel: 'lululemon',
    rewardText: '3x points',
    topBg: colors.black,
    logoTextColor: colors.red,
  },
  {
    id: 'marc-jacobs',
    brand: 'MARC JACOBS',
    badgeSource: figmaAssets.marcjacobsBadge,
    logoLabel: 'MARC JACOBS',
    rewardText: '3x points',
    topBg: colors.tanGold,
    logoTextColor: colors.troveoBlack,
  },
];

export const FAVORITE_BRANDS: readonly BrandGridItem[] = [
  { id: 'sephora', name: 'Sephora', daysLeft: '20 days left', bg: colors.pureWhite, imageSource: figmaAssets.favSephora, label: 'S', labelColor: colors.black, shape: 'circle' },
  { id: 'walmart', name: 'Walmart', daysLeft: '3 days left', bg: colors.royalBlue, imageSource: figmaAssets.favWalmart, label: '*', labelColor: colors.mcDonaldsYellow, shape: 'circle', urgent: true },
  { id: 'adidas', name: 'Adidas', daysLeft: '3 days left', bg: colors.black, imageSource: figmaAssets.favAdidas, label: 'adidas', labelColor: colors.pureWhite, shape: 'circle', urgent: true },
  { id: 'gap', name: 'GAP', daysLeft: '2 days left', bg: colors.navyDeep, imageSource: figmaAssets.favGap, label: 'GAP', labelColor: colors.pureWhite, shape: 'circle', urgent: true },
  { id: 'macys', name: 'Macy’s', daysLeft: '10 days left', bg: colors.pureWhite, imageSource: figmaAssets.favMacys, label: '★', labelColor: colors.red, shape: 'circle' },
  { id: 'nordstrom', name: 'Nordstrom', daysLeft: '1 day left', bg: colors.pureWhite, imageSource: figmaAssets.favNordstrom, label: 'N', labelColor: colors.black, shape: 'circle', urgent: true },
  { id: 'wendys', name: "Wendy's®", daysLeft: '3 days left', bg: colors.pureWhite, imageSource: figmaAssets.favWendys, label: 'W', labelColor: colors.red, shape: 'circle', urgent: true },
  { id: 'subway', name: 'Subway', daysLeft: '3 days left', bg: colors.starbucksGreen, imageSource: figmaAssets.favSubway, label: 'S', labelColor: colors.mcDonaldsYellow, shape: 'circle', urgent: true },
];

export const MAY_HACKS_DATA = {
  eyebrow: 'THIS MONTH’S HACK',
  title: 'Amex Gold Dining Combo',
  step: '2',
  value: '$350',
  valueLabel: 'est. value',
  description:
    'Use Amex Gold at restaurants, cafes & bars all April. Stack 4x pts on every meal + activate Starbucks & Panera offers.',
  steps: [
    { id: '1', text: 'Amex Gold set as default for dining', done: true, iconSource: figmaAssets.checkbox1 },
    { id: '2', text: 'Activate Starbucks offer · 4x pts', done: true, iconSource: figmaAssets.checkbox1 },
    { id: '3', text: 'Dine out 8+ times this month', done: false, iconSource: figmaAssets.checkboxPending },
  ],
  includedLabel: 'INCLUDED BRANDS',
  includedBrands: [
    { id: 'w', imageSource: figmaAssets.favWalmart, bg: colors.royalBlue },
    { id: 's', imageSource: figmaAssets.favSephora, bg: colors.pureWhite },
    { id: 'g', imageSource: figmaAssets.favGap, bg: colors.navyDeep },
    { id: 'h', imageSource: figmaAssets.hackHm, bg: colors.pureWhite },
  ],
  ctaLabel: 'Find dining spots nearby',
} as const;

export const NEARBY_OFFERS: readonly NearbyOfferItem[] = [
  {
    id: 'nearby-mcd',
    brand: 'McDonald’s',
    symbolSource: figmaAssets.nearbyMcdonaldsM,
    logoSource: figmaAssets.nearbyMcdonalds,
    description:
      'Spend $15 or more using your eligible card and earn $5 back, up to 3 times (total of $15).',
    distance: '2.4 mi',
    daysLeft: '30 days left',
    bottomBg: colors.red,
    pillBg: colors.mcDonaldsYellow,
    pillTextColor: colors.navyDark,
  },
  {
    id: 'nearby-cumberland',
    brand: 'Cumberland Farms',
    logoSource: figmaAssets.nearbyCumberland,
    description: 'Earn 4% back on purchases, up to a total of $20.',
    distance: '2.4 mi',
    daysLeft: '30 days left',
    bottomBg: colors.navyMedium,
    pillBg: colors.pureWhite,
    pillTextColor: colors.navyDark,
  },
  {
    id: 'nearby-starbucks',
    brand: 'Starbucks',
    symbolSource: figmaAssets.nearbyStarbucks,
    logoSource: figmaAssets.nearbyStarbucksWordmark,
    description:
      'Spend $15 or more, earn $5 back, up to 3 times (total of $15)',
    distance: '2.4 mi',
    daysLeft: '30 days left',
    bottomBg: colors.starbucksGreen,
    pillBg: colors.mintGreen,
    pillTextColor: colors.starbucksGreen,
  },
  {
    id: 'nearby-nintendo',
    brand: 'Nintendo',
    logoSource: figmaAssets.nearbyNintendo,
    description: 'Get 7% off on your Nintendo eShop digital gift card purchase!',
    distance: '2.4 mi',
    daysLeft: '30 days left',
    bottomBg: colors.indigo,
    pillBg: colors.nintendoRed,
    pillTextColor: colors.pureWhite,
  },
];

export const EXPIRING_SOON_BRANDS: readonly BrandGridItem[] = [
  { id: 'nb', name: 'New balance', daysLeft: '20 days left', bg: colors.red, imageSource: figmaAssets.expNewBalance, label: 'NB', labelColor: colors.pureWhite, shape: 'square' },
  { id: 'dicks', name: 'Dick’s', daysLeft: '20 days left', bg: colors.starbucksGreen, imageSource: figmaAssets.expDicks, label: "DICK'S", labelColor: colors.pureWhite, shape: 'square' },
  { id: 'sams', name: "Sam's Club", daysLeft: '20 days left', bg: colors.royalBlue, imageSource: figmaAssets.expSamsClub, label: '<>', labelColor: colors.pureWhite, shape: 'square' },
  { id: 'bootbarn', name: 'Boot Barn', daysLeft: '20 days left', bg: colors.pureWhite, imageSource: figmaAssets.expBootBarn, label: 'BB', labelColor: colors.red, shape: 'square' },
  { id: 'fivebelow', name: 'Five Below', daysLeft: '20 days left', bg: colors.royalBlue, label: '5°', labelColor: colors.pureWhite, shape: 'square' },
  { id: 'loreal', name: 'Loreal', daysLeft: '20 days left', bg: colors.black, label: "L'ORÉAL", labelColor: colors.pureWhite, shape: 'square' },
  { id: 'freepeople', name: 'Free People', daysLeft: '20 days left', bg: colors.pureWhite, label: 'fp', labelColor: colors.black, shape: 'square' },
  { id: 'cerave', name: 'CeraVe', daysLeft: '20 days left', bg: colors.pureWhite, label: 'CeraVe', labelColor: colors.navyMedium, shape: 'square' },
];

export const TREASURE_TROVE_ITEMS: readonly TreasureItem[] = [
  {
    id: 'resy',
    brand: 'RESY',
    category: 'DINING',
    categoryColor: colors.starbucksGreen,
    title: '$100 Resy Credit',
    description: '$50 semi-annually at U.S. Resy restaurants',
    headerBg: colors.pureWhite,
    headerLogoSource: figmaAssets.treasureResyLogo,
    cardSource: figmaAssets.treasureAmexGold,
    fullBleedHeader: true,
  },
  {
    id: 'clear',
    brand: 'CLEAR+',
    category: 'TRAVEL',
    categoryColor: colors.navyMedium,
    title: '$209 CLEAR+ Credit',
    description: 'Skip security lines at 55+ airports using face verification.',
    headerBg: colors.navyDeep,
    headerLogoSource: figmaAssets.treasureClearLogo,
    cardSource: figmaAssets.treasureAmexGreen,
    fullBleedHeader: false,
  },
  {
    id: 'uber',
    brand: 'Uber',
    category: 'DINING',
    categoryColor: colors.starbucksGreen,
    title: '$100 Resy Credit',
    description: '$50 semi-annually at U.S. Resy restaurants',
    headerBg: colors.pureWhite,
    headerLogoSource: figmaAssets.treasureUberLogo,
    cardSource: figmaAssets.treasureAmexGoldUber,
    fullBleedHeader: true,
  },
  {
    id: 'disney',
    brand: 'Disney+',
    category: 'STREAMING',
    categoryColor: colors.navyMedium,
    title: '$120 Disney Streaming Credit',
    description: '$10/mo on Disney+, Hulu & ESPN',
    headerBg: colors.pureWhite,
    headerLogoSource: figmaAssets.treasureDisneyLogo,
    cardSource: figmaAssets.treasureAmexBlue,
    fullBleedHeader: false,
  },
];

export const RECOMMENDED_REWARDS: readonly PopularRewardItem[] = [
  {
    id: 'rec-sephora',
    brand: 'SEPHORA',
    badgeSource: figmaAssets.favSephora,
    logoLabel: 'SEPHORA',
    rewardText: '10% Cashback',
    topBg: colors.charcoal,
    logoTextColor: colors.pureWhite,
  },
  {
    id: 'rec-walmart',
    brand: 'Walmart',
    badgeSource: figmaAssets.favWalmart,
    logoLabel: 'Walmart',
    rewardText: '3x points',
    topBg: colors.royalBlue,
    logoTextColor: colors.royalBlue,
  },
  {
    id: 'rec-gap',
    brand: 'GAP',
    badgeSource: figmaAssets.favGap,
    logoLabel: 'GAP',
    rewardText: '3x points',
    topBg: colors.darkGray,
    logoTextColor: colors.pureWhite,
  },
];

export const FOOTER_NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'home', iconSource: figmaAssets.navHome },
  { id: 'wallet', label: 'wallet', iconSource: figmaAssets.navWallet },
  { id: 'annabeth', label: 'annabeth', iconSource: figmaAssets.annabethWallet },
  { id: 'travel', label: 'travel', iconSource: figmaAssets.navTravel },
  { id: 'rewards', label: 'rewards', iconSource: figmaAssets.navRewards, active: true },
];
