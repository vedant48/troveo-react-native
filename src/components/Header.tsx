import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { figmaAssets } from '../assets/figmaAssets';
import { HEADER_TABS, HeaderTab } from '../data/rewardsData';
import { tokens } from '../theme/tokens';

export interface HeaderProps {
  activeTab: HeaderTab;
  onSelectTab: (tab: HeaderTab) => void;
  searchQuery: string;
  onChangeSearch: (text: string) => void;
}

export function Header({
  activeTab,
  onSelectTab,
  searchQuery,
  onChangeSearch,
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <Image
            source={figmaAssets.annabethWallet}
            style={styles.searchIcon}
            contentFit="contain"
          />
          <TextInput
            value={searchQuery}
            onChangeText={onChangeSearch}
            placeholder="search or ask annabeth"
            placeholderTextColor={tokens.colors.troveoGray}
            style={styles.searchInput}
          />
        </View>
      </View>

      <View style={styles.tabBar}>
        {HEADER_TABS.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onSelectTab(tab.id)}
              activeOpacity={0.8}
              style={styles.tabItem}
            >
              <Image
                source={tab.iconSource}
                style={styles.tabIcon}
                contentFit="contain"
              />
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.id}
              </Text>
              {isActive && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.troveoWhite,
    paddingTop: tokens.spacing.s12,
    borderBottomWidth: tokens.sizes.borderHairline,
    borderBottomColor: tokens.colors.borderGray,
  },
  searchWrapper: {
    paddingHorizontal: tokens.spacing.s14,
    paddingBottom: tokens.spacing.s10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: tokens.sizes.searchBarHeight,
    backgroundColor: tokens.colors.troveoWhite,
    borderRadius: tokens.radii.r30,
    paddingHorizontal: tokens.spacing.s14,
    gap: tokens.spacing.s10,
    boxShadow: tokens.shadows.searchBar.boxShadow,
    shadowColor: tokens.shadows.searchBar.color,
    shadowOffset: tokens.shadows.searchBar.offset,
    shadowRadius: tokens.shadows.searchBar.radius,
    elevation: tokens.spacing.s6,
  },
  searchIcon: {
    width: tokens.sizes.iconLg,
    height: tokens.sizes.iconLg,
  },
  searchInput: {
    flex: 1,
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size16,
    lineHeight: tokens.lineHeights.lh24,
    letterSpacing: tokens.letterSpacings.ls0_5,
    color: tokens.colors.troveoBlack,
    paddingVertical: tokens.spacing.s0,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: tokens.sizes.tabBarHeight,
  },
  tabItem: {
    flex: 1,
    height: tokens.sizes.tabBarHeight,
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacing.s4,
    position: 'relative',
  },
  tabIcon: {
    width: tokens.sizes.iconLg,
    height: tokens.sizes.iconLg,
  },
  tabLabel: {
    fontFamily: tokens.fontFamilies.poppins,
    fontSize: tokens.fontSizes.size14,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.lh20,
    letterSpacing: tokens.letterSpacings.ls0_1,
    color: tokens.colors.troveoGray,
  },
  tabLabelActive: {
    color: tokens.colors.troveoBlack,
    fontWeight: tokens.fontWeights.semiBold,
  },
  tabIndicator: {
    position: 'absolute',
    bottom: tokens.spacing.s0,
    width: tokens.sizes.brandCircle,
    height: tokens.sizes.tabIndicatorHeight,
    backgroundColor: tokens.colors.troveoBlack,
    borderRadius: tokens.radii.r100,
  },
});
