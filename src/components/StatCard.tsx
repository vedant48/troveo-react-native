import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { figmaAssets } from '../assets/figmaAssets';
import { MAY_HACKS_DATA } from '../data/rewardsData';
import { tokens } from '../theme/tokens';

export interface StatCardProps {
  onPressCta?: () => void;
}

export function StatCard({ onPressCta }: StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.stepRing}>
            <Text style={styles.stepText}>{MAY_HACKS_DATA.step}</Text>
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>{MAY_HACKS_DATA.eyebrow}</Text>
            <Text style={styles.title} numberOfLines={1}>
              {MAY_HACKS_DATA.title}
            </Text>
          </View>
        </View>

        <View style={styles.valueBadge}>
          <Text style={styles.valueAmount}>{MAY_HACKS_DATA.value}</Text>
          <Text style={styles.valueLabel}>{MAY_HACKS_DATA.valueLabel}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.description}>{MAY_HACKS_DATA.description}</Text>

        <View style={styles.stepsList}>
          {MAY_HACKS_DATA.steps.map((item) => (
            <View key={item.id} style={styles.stepRow}>
              <Image
                source={item.iconSource}
                style={styles.checkboxIcon}
                contentFit="contain"
              />
              <Text style={styles.stepItemText}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.includedBlock}>
          <Text style={styles.includedLabel}>
            {MAY_HACKS_DATA.includedLabel}
          </Text>
          <View style={styles.includedRow}>
            {MAY_HACKS_DATA.includedBrands.map((brand) => (
              <View
                key={brand.id}
                style={[styles.includedCircle, { backgroundColor: brand.bg }]}
              >
                <Image
                  source={brand.imageSource}
                  style={styles.includedImg}
                  contentFit="cover"
                />
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          onPress={onPressCta}
          activeOpacity={0.85}
          style={styles.ctaButton}
        >
          <Image
            source={figmaAssets.mapPin}
            style={styles.ctaIcon}
            contentFit="contain"
          />
          <Text style={styles.ctaText}>{MAY_HACKS_DATA.ctaLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.pureWhite,
    borderRadius: tokens.radii.r24,
    overflow: 'hidden',
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
    shadowColor: tokens.shadows.offerCardSubtle.color,
    shadowOffset: tokens.shadows.offerCardSubtle.offset,
    shadowRadius: tokens.shadows.offerCardSubtle.radius,
    elevation: tokens.spacing.s4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: tokens.colors.color5,
    minHeight: tokens.sizes.hackHeaderHeight,
    paddingHorizontal: tokens.spacing.s14,
    paddingVertical: tokens.spacing.s12,
    gap: tokens.spacing.s10,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s10,
  },
  stepRing: {
    width: tokens.sizes.progressRing,
    height: tokens.sizes.progressRing,
    borderRadius: tokens.radii.r100,
    borderWidth: tokens.sizes.tabIndicatorHeight,
    borderColor: tokens.colors.troveoGreen,
    backgroundColor: tokens.colors.color5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontFamily: tokens.fontFamilies.roboto,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.black,
    lineHeight: tokens.lineHeights.lh14_12,
    color: tokens.colors.pureWhite,
  },
  titleBlock: {
    flex: 1,
    gap: tokens.spacing.s4,
  },
  eyebrow: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size11,
    fontWeight: tokens.fontWeights.regular,
    color: tokens.colors.troveoYellow,
  },
  title: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.pureWhite,
  },
  valueBadge: {
    backgroundColor: tokens.colors.troveoYellow,
    borderRadius: tokens.radii.r12,
    paddingHorizontal: tokens.spacing.s10,
    paddingVertical: tokens.spacing.s6,
    alignItems: 'center',
  },
  valueAmount: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size18,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.troveoBlack,
  },
  valueLabel: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.regular,
    color: tokens.colors.troveoBlack,
  },
  body: {
    padding: tokens.spacing.s14,
    gap: tokens.spacing.s12,
  },
  description: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.lh13,
    color: tokens.colors.troveoGray,
  },
  stepsList: {
    gap: tokens.spacing.s8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s8,
  },
  checkboxIcon: {
    width: tokens.sizes.iconXs,
    height: tokens.sizes.iconXs,
  },
  stepItemText: {
    flex: 1,
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    lineHeight: tokens.lineHeights.lh13,
    color: tokens.colors.troveoBlack,
  },
  includedBlock: {
    gap: tokens.spacing.s8,
  },
  includedLabel: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.troveoGray,
  },
  includedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s12,
  },
  includedCircle: {
    width: tokens.sizes.popularBadgeSize,
    height: tokens.sizes.popularBadgeSize,
    borderRadius: tokens.radii.r100,
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
    overflow: 'hidden',
    shadowColor: tokens.shadows.frameGlow2.color,
    shadowOffset: tokens.shadows.frameGlow2.offset,
    shadowRadius: tokens.shadows.frameGlow2.radius,
    elevation: tokens.spacing.s4,
  },
  includedImg: {
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.fullPercent,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: tokens.sizes.ctaButtonHeight,
    backgroundColor: tokens.colors.troveoYellow,
    borderRadius: tokens.radii.r12,
    gap: tokens.spacing.s8,
  },
  ctaIcon: {
    width: tokens.sizes.iconMd,
    height: tokens.sizes.iconMd,
  },
  ctaText: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size16,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.troveoBlack,
  },
});
