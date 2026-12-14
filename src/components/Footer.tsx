import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { figmaAssets } from '../assets/figmaAssets';
import { FOOTER_NAV_ITEMS } from '../data/rewardsData';
import { tokens } from '../theme/tokens';

export interface FooterActionsProps {
  onPressViewAll?: () => void;
}

export function ExploreFooter({ onPressViewAll }: FooterActionsProps) {
  return (
    <View style={styles.exploreContainer}>
      <Image
        source={figmaAssets.annabethWallet}
        style={styles.exploreWalletIcon}
        contentFit="contain"
      />

      <Text style={styles.exploreTitle}>There’s more to explore</Text>
      <Text style={styles.exploreSubtitle}>offer for 140 brands and more</Text>

      <TouchableOpacity
        onPress={onPressViewAll}
        activeOpacity={0.85}
        style={styles.viewAllButton}
      >
        <Text style={styles.viewAllText}>View All Offers</Text>
      </TouchableOpacity>
    </View>
  );
}

export function NavigationBar({
  onSelectNav,
}: {
  onSelectNav?: (id: string) => void;
}) {
  return (
    <View style={styles.navBar}>
      {FOOTER_NAV_ITEMS.map((item) => {
        const isActive = Boolean(item.active);
        return (
          <TouchableOpacity
            key={item.id}
            onPress={() => onSelectNav?.(item.id)}
            activeOpacity={0.8}
            style={styles.navItem}
          >
            <View style={styles.navIconContainer}>
              <Image
                source={item.iconSource}
                style={styles.navIcon}
                contentFit="contain"
              />
            </View>
            <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  exploreContainer: {
    backgroundColor: tokens.colors.offWhiteCream,
    alignItems: 'center',
    paddingVertical: tokens.spacing.s20_47,
    paddingHorizontal: tokens.spacing.s14,
    gap: tokens.spacing.s8,
  },
  exploreWalletIcon: {
    width: tokens.sizes.iconXl,
    height: tokens.sizes.iconXl,
  },
  exploreTitle: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size20,
    fontWeight: tokens.fontWeights.semiBold,
    color: tokens.colors.troveoBlack,
    textAlign: 'center',
  },
  exploreSubtitle: {
    fontFamily: tokens.fontFamilies.inter,
    fontSize: tokens.fontSizes.size14,
    color: tokens.colors.troveoGray,
    textAlign: 'center',
  },
  viewAllButton: {
    width: tokens.sizes.viewAllButtonWidth,
    height: tokens.sizes.viewAllButtonHeight,
    backgroundColor: tokens.colors.amberYellow,
    borderRadius: tokens.radii.r100,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: tokens.spacing.s4,
  },
  viewAllText: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size13_64,
    fontWeight: tokens.fontWeights.bold,
    color: tokens.colors.troveoBlack,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: tokens.sizes.navBarHeight,
    backgroundColor: tokens.colors.troveoWhite,
    borderTopWidth: tokens.sizes.borderHairline,
    borderTopColor: tokens.colors.borderGray,
    shadowColor: tokens.shadows.card.color,
    shadowOffset: tokens.shadows.card.offset,
    shadowRadius: tokens.shadows.card.radius,
    elevation: tokens.spacing.s6,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacing.s4,
  },
  navIconContainer: {
    width: tokens.sizes.navIconContainerWidth,
    height: tokens.sizes.navIconContainerHeight,
    borderRadius: tokens.radii.r16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    width: tokens.sizes.iconLg,
    height: tokens.sizes.iconLg,
  },
  navLabel: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size12,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.lh16,
    color: tokens.colors.troveoGray,
  },
  navLabelActive: {
    color: tokens.colors.troveoBlack,
    fontWeight: tokens.fontWeights.semiBold,
  },
});
