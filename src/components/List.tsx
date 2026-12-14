import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { BrandGridItem } from '../data/rewardsData';
import { tokens } from '../theme/tokens';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  showInfo?: boolean;
  rightText?: string;
  rightIcon?: keyof typeof Ionicons.glyphMap;
}

export function SectionHeader({
  title,
  subtitle,
  showInfo = true,
  rightText,
  rightIcon,
}: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        <View style={styles.sectionTitleLeft}>
          <Text style={styles.sectionTitle}>{title}</Text>
          {showInfo && (
            <Ionicons
              name="chevron-forward-circle"
              size={tokens.sizes.iconMd}
              color={tokens.colors.troveoGray}
            />
          )}
        </View>
        {rightText && (
          <View style={styles.sectionRight}>
            {rightIcon && (
              <Ionicons
                name={rightIcon}
                size={tokens.sizes.iconSm}
                color={tokens.colors.troveoGray}
              />
            )}
            <Text style={styles.sectionRightText}>{rightText}</Text>
          </View>
        )}
      </View>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );
}

export function HorizontalList({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.horizontalContent}
    >
      {children}
    </ScrollView>
  );
}

export function BrandGrid({ items }: { items: readonly BrandGridItem[] }) {
  return (
    <View style={styles.brandGrid}>
      {items.map((item) => (
        <View key={item.id} style={styles.brandGridItem}>
          <View
            style={[
              styles.brandBadge,
              {
                backgroundColor: item.bg,
                borderRadius:
                  item.shape === 'circle'
                    ? tokens.radii.r100
                    : tokens.radii.r12,
              },
            ]}
          >
            {item.imageSource ? (
              <Image
                source={item.imageSource}
                style={styles.brandBadgeImage}
                contentFit="cover"
              />
            ) : (
              <Text
                style={[styles.brandBadgeLabel, { color: item.labelColor }]}
                numberOfLines={1}
              >
                {item.label}
              </Text>
            )}
          </View>
          <Text style={styles.brandName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text
            style={[styles.brandDays, item.urgent && styles.brandDaysUrgent]}
            numberOfLines={1}
          >
            {item.daysLeft}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function TwoColumnGrid({ children }: { children: React.ReactNode }) {
  return <View style={styles.twoColumnGrid}>{children}</View>;
}

const styles = StyleSheet.create({
  sectionHeader: {
    gap: tokens.spacing.s4,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacing.s8,
  },
  sectionTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s6,
    flex: 1,
  },
  sectionTitle: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size16,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.lh24,
    color: tokens.colors.troveoBlack,
  },
  sectionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.s4,
  },
  sectionRightText: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.troveoGray,
  },
  sectionSubtitle: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.lh20,
    color: tokens.colors.troveoGray,
  },
  horizontalContent: {
    gap: tokens.spacing.s10,
    paddingRight: tokens.spacing.s14,
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: tokens.spacing.s14,
  },
  brandGridItem: {
    width: tokens.sizes.quarterPercent,
    alignItems: 'center',
    gap: tokens.spacing.s4,
  },
  brandBadge: {
    width: tokens.sizes.brandCircle,
    height: tokens.sizes.brandCircle,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: tokens.sizes.borderHairline,
    borderColor: tokens.colors.borderGray,
    overflow: 'hidden',
  },
  brandBadgeImage: {
    width: tokens.sizes.fullPercent,
    height: tokens.sizes.fullPercent,
  },
  brandBadgeLabel: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.bold,
  },
  brandName: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    color: tokens.colors.troveoBlack,
    textAlign: 'center',
  },
  brandDays: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size11,
    color: tokens.colors.troveoGray,
    textAlign: 'center',
  },
  brandDaysUrgent: {
    color: tokens.colors.red,
  },
  twoColumnGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: tokens.spacing.s10,
  },
});
