import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { figmaAssets } from '../assets/figmaAssets';
import {
  ActivatedOffer,
  EXPIRING_BANNER,
  NearbyOfferItem,
  PopularRewardItem,
  TreasureItem,
} from '../data/rewardsData';
import { tokens } from '../theme/tokens';

export function ActivatedOfferCard({ offer }: { offer: ActivatedOffer }) {
  return (
    <View style={styles.offerCard}>
      <View style={[styles.offerHeader, { backgroundColor: offer.headerBg }]}>
        <View style={styles.offerHeaderMeta}>
          <Text
            style={[styles.offerCategoryText, { color: offer.headerTextColor }]}
            numberOfLines={1}
          >
            {offer.category}
          </Text>
          <Text
            style={[styles.offerHashtags, { color: offer.headerTextColor }]}
            numberOfLines={1}
          >
            {offer.hashtags}
          </Text>
        </View>
      </View>

      <View style={styles.offerTopContent}>
        <View style={styles.offerLogoWrap}>
          <View style={[styles.offerLogoBox, { backgroundColor: offer.logoBg }]}>
            <Image
              source={offer.logoSource}
              style={styles.offerLogoImg}
              contentFit="contain"
            />
          </View>
          <View style={styles.heartBadge}>
            <Image
              source={figmaAssets.activatedCheck}
              style={styles.miniIcon}
              contentFit="contain"
            />
          </View>
        </View>

        <View style={styles.activatedBlock}>
          <Image
            source={offer.cardSource}
            style={styles.cardThumbImg}
            contentFit="cover"
          />
          {offer.activated && (
            <View style={styles.activatedRow}>
              <Image
                source={figmaAssets.activatedCheck}
                style={styles.miniIcon}
                contentFit="contain"
              />
              <Text style={styles.activatedText}>Activated</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.offerBody}>
        <View style={styles.offerMainContent}>
          <View style={styles.channelsRow}>
            {offer.channels.map((ch) => (
              <View key={ch} style={styles.channelTag}>
                <Image
                  source={
                    ch === 'Online'
                      ? figmaAssets.onlineInstore
                      : figmaAssets.instoreIcon
                  }
                  style={styles.miniIcon}
                  contentFit="contain"
                />
                <Text style={styles.channelText}>{ch}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.offerBrand}>{offer.brand}</Text>
          <Text style={styles.offerSubtitle}>{offer.subtitle}</Text>
          <Text style={styles.offerDescription}>{offer.description}</Text>
        </View>

        <View style={styles.offerFooter}>
          <Text style={styles.termsText}>Terms Apply</Text>
          <View style={styles.daysLeftRow}>
            <Image
              source={figmaAssets.timeLeft}
              style={styles.miniIcon}
              contentFit="contain"
            />
            <Text style={styles.daysLeftText}>{offer.daysLeft}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export function ExpiringBannerCard() {
  return (
    <View style={styles.bannerStack}>
      <View style={[styles.bannerLayerCard, styles.bannerBack1]}>
        <Image
          source={EXPIRING_BANNER.back1Source}
          style={styles.bannerBgImage}
          contentFit="cover"
        />
      </View>

      <View style={[styles.bannerLayerCard, styles.bannerBack2]}>
        <Image
          source={EXPIRING_BANNER.back2Source}
          style={styles.bannerBgImage}
          contentFit="cover"
        />
      </View>

      <View style={[styles.bannerLayerCard, styles.bannerFront]}>
        <Image
          source={EXPIRING_BANNER.imageSource}
          style={styles.bannerBgImage}
          contentFit="cover"
        />
        <LinearGradient
          colors={[tokens.gradients.grayFade.stops[1].color, tokens.colors.black]}
          start={{ x: tokens.spacing.s0, y: tokens.spacing.s0 }}
          end={{ x: tokens.spacing.s0, y: tokens.sizes.borderHairline }}
          style={styles.bannerOverlay}
        >
          <Text style={styles.bannerTitle}>{EXPIRING_BANNER.title}</Text>
          <Text style={styles.bannerSubtitle}>{EXPIRING_BANNER.subtitle}</Text>
        </LinearGradient>
      </View>
    </View>
  );
}

export function PopularRewardCard({ item }: { item: PopularRewardItem }) {
  return (
    <View style={styles.popularCard}>
      <View style={[styles.popularTop, { backgroundColor: item.topBg }]}>
        {item.badgeSource ? (
          <Image
            source={item.badgeSource}
            style={styles.popularBadgeImg}
            contentFit="cover"
          />
        ) : (
          <View style={styles.popularLogoPill}>
            <Text
              style={[styles.popularLogoText, { color: item.logoTextColor }]}
              numberOfLines={1}
            >
              {item.logoLabel}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.popularBottom}>
        {item.wordmarkSource ? (
          <Image
            source={item.wordmarkSource}
            style={styles.popularWordmarkImg}
            contentFit="contain"
            contentPosition="left"
          />
        ) : (
          <Text style={styles.popularBrand} numberOfLines={1}>
            {item.brand}
          </Text>
        )}
        <Text style={styles.popularReward} numberOfLines={1}>
          {item.rewardText}
        </Text>
      </View>
    </View>
  );
}

export function NearbyOfferCard({ item }: { item: NearbyOfferItem }) {
  return (
    <View style={styles.nearbyCard}>
      <View style={styles.nearbyTop}>
        {item.symbolSource && (
          <Image
            source={item.symbolSource}
            style={styles.nearbySymbolImg}
            contentFit="contain"
          />
        )}
        <Image
          source={item.logoSource}
          style={
            item.symbolSource
              ? styles.nearbyWordmarkImg
              : styles.nearbyLogoImg
          }
          contentFit="contain"
        />
      </View>
      <View style={[styles.nearbyBottom, { backgroundColor: item.bottomBg }]}>
        <Text style={styles.nearbyDescription} numberOfLines={3}>
          {item.description}
        </Text>
        <View style={styles.nearbyFooter}>
          <View style={styles.nearbyDistanceRow}>
            <Image
              source={figmaAssets.mapPin}
              style={styles.miniIcon}
              contentFit="contain"
            />
            <Text style={styles.nearbyDistanceText}>{item.distance}</Text>
          </View>
          <View style={[styles.nearbyPill, { backgroundColor: item.pillBg }]}>
            <Image
              source={figmaAssets.timeLeft}
              style={styles.miniIcon}
              tintColor={item.pillTextColor}
              contentFit="contain"
            />
            <Text
              style={[styles.nearbyPillText, { color: item.pillTextColor }]}
              numberOfLines={1}
            >
              {item.daysLeft}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export function TreasureCard({ item }: { item: TreasureItem }) {
  return (
    <View style={styles.treasureCard}>
      <View
        style={[
          styles.treasureTop,
          { backgroundColor: item.headerBg },
          !item.fullBleedHeader && styles.treasureTopPadded,
        ]}
      >
        <Image
          source={item.headerLogoSource}
          style={styles.treasureHeaderImg}
          contentFit={item.fullBleedHeader ? 'cover' : 'contain'}
        />
      </View>

      <View style={styles.treasureBody}>
        <Text
          style={[styles.treasureCategory, { color: item.categoryColor }]}
        >
          {item.category}
        </Text>
        <Text style={styles.treasureTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.treasureDesc} numberOfLines={2}>
          {item.description}
        </Text>
      </View>

      <View style={styles.treasureCardFooter}>
        <Image
          source={item.cardSource}
          style={styles.treasureCardImg}
          contentFit="cover"
          contentPosition="top"
        />
      </View>
    </View>
  );
}

export function WalletBenefitsCard({ onPress }: { onPress?: () => void }) {
  return (
    <View style={styles.walletBenefitsCard}>
      <Text style={styles.walletBenefitsText}>
        Explore all the benefits from the wallet
      </Text>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={styles.walletBenefitsBtn}
      >
        <Text style={styles.walletBenefitsBtnText}>View all benefits</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  miniIcon: {
    width: tokens.sizes.iconXs,
    height: tokens.sizes.iconXs,
  },
  offerCard: {
    width: tokens.sizes.offerCardWidth,
    backgroundColor: tokens.colors.troveoLightGrey,
    borderRadius: tokens.radii.r24,
    overflow: 'hidden',
    shadowColor: tokens.shadows.offerCardSubtle.color,
    shadowOffset: tokens.shadows.offerCardSubtle.offset,
    shadowRadius: tokens.shadows.offerCardSubtle.radius,
    elevation: tokens.spacing.s4,
  },
  offerHeader: {
    height: tokens.sizes.offerHeaderHeight,
    paddingHorizontal: tokens.spacing.s14,
    paddingTop: tokens.spacing.s10,
    alignItems: 'flex-end',
  },
  offerHeaderMeta: {
    alignItems: 'flex-end',
    gap: tokens.spacing.s4,
  },
  offerCategoryText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.pureWhite,
  },
  offerHashtags: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.pureWhite,
  },
  offerTopContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: tokens.spacing.s14,
    marginTop: -tokens.spacing.s20_47,
  },
  offerLogoWrap: {
    position: 'relative',
  },
  offerLogoBox: {
    width: tokens.sizes.brandBadge,
    height: tokens.sizes.brandBadge,
    borderRadius: tokens.radii.r48_97,
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: tokens.spacing.s8,
  },
  heartBadge: {
    position: 'absolute',
    right: tokens.spacing.s0,
    bottom: tokens.spacing.s0,
    width: tokens.sizes.iconLg,
    height: tokens.sizes.iconLg,
    borderRadius: tokens.radii.r100,
    backgroundColor: tokens.colors.paleBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offerLogoImg: {
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.fullPercent,
  },
  activatedBlock: {
    alignItems: 'flex-end',
    gap: tokens.spacing.s4,
  },
  cardThumbImg: {
    width: tokens.sizes.cardThumbnailWidth,
    height: tokens.sizes.cardThumbnailHeight,
    borderRadius: tokens.radii.r8,
  },
  activatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s4,
  },
  activatedText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.blue,
  },
  offerBody: {
    flex: 1,
    padding: tokens.spacing.s14,
    justifyContent: 'space-between',
    gap: tokens.spacing.s12,
  },
  offerMainContent: {
    gap: tokens.spacing.s6,
  },
  channelsRow: {
    flexDirection: 'row',
    gap: tokens.spacing.s10,
  },
  channelTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s4,
  },
  channelText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    lineHeight: tokens.lineHeights.lh13_97,
    letterSpacing: tokens.letterSpacings.ls0_07,
    color: tokens.colors.troveoGray,
  },
  offerBrand: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size20,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.dark,
  },
  offerSubtitle: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size16,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.troveoGray,
  },
  offerDescription: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.dark,
  },
  offerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: tokens.spacing.s6,
  },
  termsText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.blue,
  },
  daysLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s4,
  },
  daysLeftText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    color: tokens.colors.navyDark,
  },
  bannerStack: {
    height: tokens.sizes.bannerHeight,
    position: 'relative',
    marginHorizontal: tokens.spacing.s8,
  },
  bannerLayerCard: {
    position: 'absolute',
    left: tokens.spacing.s0,
    right: tokens.spacing.s0,
    height: tokens.sizes.bannerCardHeight,
    borderRadius: tokens.radii.r28_05,
    overflow: 'hidden',
    shadowColor: tokens.shadows.softAmbient.color,
    shadowOffset: tokens.shadows.softAmbient.offset,
    shadowRadius: tokens.shadows.softAmbient.radius,
    elevation: tokens.spacing.s4,
  },
  bannerBack1: {
    top: tokens.spacing.s0,
    transform: [{ rotate: tokens.sizes.bannerRotatePos }],
  },
  bannerBack2: {
    top: tokens.sizes.bannerBack2Top,
    transform: [{ rotate: tokens.sizes.bannerRotateNeg }],
  },
  bannerFront: {
    top: tokens.sizes.bannerFrontTop,
  },
  bannerBgImage: {
    position: 'absolute',
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.fullPercent,
  },
  bannerOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: tokens.spacing.s20_47,
    gap: tokens.spacing.s6,
  },
  bannerTitle: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size21_26,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.lh22_04,
    color: tokens.colors.pureWhite,
  },
  bannerSubtitle: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size13_1,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.lh15_6,
    color: tokens.colors.white,
  },
  popularCard: {
    width: tokens.sizes.popularCardWidth,
    height: tokens.sizes.popularCardHeight,
    backgroundColor: tokens.colors.troveoLightGrey,
    borderRadius: tokens.radii.r12,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  popularTop: {
    height: tokens.sizes.popularTopHeight,
    justifyContent: 'flex-end',
    paddingHorizontal: tokens.spacing.s10,
  },
  popularBadgeImg: {
    width: tokens.sizes.popularBadgeSize,
    height: tokens.sizes.popularBadgeSize,
    borderRadius: tokens.radii.r8,
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.pureWhite,
    marginBottom: -tokens.spacing.s14,
  },
  popularLogoPill: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.colors.pureWhite,
    borderRadius: tokens.radii.r8,
    paddingHorizontal: tokens.spacing.s8,
    paddingVertical: tokens.spacing.s4,
  },
  popularLogoText: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.bold,
  },
  popularBottom: {
    padding: tokens.spacing.s10,
    gap: tokens.spacing.s4,
  },
  popularWordmarkImg: {
    width: tokens.sizes.brandBadge,
    height: tokens.sizes.iconMd,
    alignSelf: 'flex-start',
  },
  popularBrand: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.troveoBlack,
  },
  popularReward: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size16,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.lh21_6,
    color: tokens.colors.starbucksGreen,
  },
  nearbyCard: {
    width: tokens.sizes.halfPercent,
    borderRadius: tokens.radii.r16,
    overflow: 'hidden',
    backgroundColor: tokens.colors.pureWhite,
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
  },
  nearbyTop: {
    height: tokens.sizes.nearbyLogoHeight,
    backgroundColor: tokens.colors.pureWhite,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing.s10,
    paddingVertical: tokens.spacing.s10,
    gap: tokens.spacing.s6,
  },
  nearbySymbolImg: {
    width: tokens.sizes.popularBadgeSize,
    height: tokens.sizes.popularBadgeSize,
  },
  nearbyWordmarkImg: {
    flex: 1,
    height: tokens.sizes.iconLg,
  },
  nearbyLogoImg: {
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.fullPercent,
  },
  nearbyBottom: {
    padding: tokens.spacing.s10,
    gap: tokens.spacing.s10,
    justifyContent: 'space-between',
    flex: 1,
  },
  nearbyDescription: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    fontWeight: tokens.fontWeights.bold,
    color: tokens.colors.pureWhite,
  },
  nearbyFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacing.s4,
  },
  nearbyDistanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s4,
  },
  nearbyDistanceText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.lh19_71,
    color: tokens.colors.pureWhite,
  },
  nearbyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s4,
    borderRadius: tokens.radii.r100,
    paddingHorizontal: tokens.spacing.s6,
    paddingVertical: tokens.spacing.s4,
  },
  nearbyPillText: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size9,
    fontWeight: tokens.fontWeights.medium,
  },
  treasureCard: {
    width: tokens.sizes.halfPercent,
    backgroundColor: tokens.colors.troveoLightGrey,
    borderRadius: tokens.radii.r16,
    overflow: 'hidden',
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
    justifyContent: 'space-between',
  },
  treasureTop: {
    height: tokens.sizes.treasureHeaderHeight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  treasureTopPadded: {
    paddingHorizontal: tokens.spacing.s14,
    paddingVertical: tokens.spacing.s12,
  },
  treasureHeaderImg: {
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.fullPercent,
  },
  treasureBody: {
    padding: tokens.spacing.s10,
    gap: tokens.spacing.s4,
  },
  treasureCategory: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    fontWeight: tokens.fontWeights.semiBold,
  },
  treasureTitle: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.troveoBlack,
  },
  treasureDesc: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    lineHeight: tokens.lineHeights.lh13_83,
    color: tokens.colors.troveoGray,
  },
  treasureCardFooter: {
    paddingHorizontal: tokens.spacing.s6,
  },
  treasureCardImg: {
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.walletCardStripHeight,
    borderTopLeftRadius: tokens.radii.r8,
    borderTopRightRadius: tokens.radii.r8,
  },
  walletBenefitsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: tokens.colors.pureWhite,
    borderRadius: tokens.radii.r16,
    padding: tokens.spacing.s12,
    gap: tokens.spacing.s10,
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
  },
  walletBenefitsText: {
    flex: 1,
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.lh20,
    color: tokens.colors.troveoBlack,
  },
  walletBenefitsBtn: {
    backgroundColor: tokens.colors.troveoYellow,
    borderRadius: tokens.radii.r8,
    paddingHorizontal: tokens.spacing.s12,
    paddingVertical: tokens.spacing.s8,
  },
  walletBenefitsBtnText: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.troveoBlack,
  },
});
