import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  ActivatedOfferCard,
  ExpiringBannerCard,
  NearbyOfferCard,
  PopularRewardCard,
  TreasureCard,
  WalletBenefitsCard,
} from '../components/Card';
import { ExploreFooter, NavigationBar } from '../components/Footer';
import { Header } from '../components/Header';
import {
  BrandGrid,
  HorizontalList,
  SectionHeader,
  TwoColumnGrid,
} from '../components/List';
import { StatCard } from '../components/StatCard';
import {
  ACTIVATED_OFFERS,
  EXPIRING_SOON_BRANDS,
  FAVORITE_BRANDS,
  HeaderTab,
  NEARBY_OFFERS,
  POPULAR_REWARDS,
  RECOMMENDED_REWARDS,
  TREASURE_TROVE_ITEMS,
} from '../data/rewardsData';
import { tokens } from '../theme/tokens';

export function RewardsScreen() {
  const [activeTab, setActiveTab] = useState<HeaderTab>('Rewards');
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();

  const filteredActivated = useMemo(
    () =>
      query
        ? ACTIVATED_OFFERS.filter(
            (o) =>
              o.brand.toLowerCase().includes(query) ||
              o.description.toLowerCase().includes(query) ||
              o.category.toLowerCase().includes(query),
          )
        : ACTIVATED_OFFERS,
    [query],
  );

  const filteredPopular = useMemo(
    () =>
      query
        ? POPULAR_REWARDS.filter((p) => p.brand.toLowerCase().includes(query))
        : POPULAR_REWARDS,
    [query],
  );

  const filteredFavorites = useMemo(
    () =>
      query
        ? FAVORITE_BRANDS.filter((f) => f.name.toLowerCase().includes(query))
        : FAVORITE_BRANDS,
    [query],
  );

  const filteredNearby = useMemo(
    () =>
      query
        ? NEARBY_OFFERS.filter(
            (n) =>
              n.brand.toLowerCase().includes(query) ||
              n.description.toLowerCase().includes(query),
          )
        : NEARBY_OFFERS,
    [query],
  );

  const filteredExpiring = useMemo(
    () =>
      query
        ? EXPIRING_SOON_BRANDS.filter((e) =>
            e.name.toLowerCase().includes(query),
          )
        : EXPIRING_SOON_BRANDS,
    [query],
  );

  const filteredTreasure = useMemo(
    () =>
      query
        ? TREASURE_TROVE_ITEMS.filter(
            (t) =>
              t.brand.toLowerCase().includes(query) ||
              t.title.toLowerCase().includes(query) ||
              t.category.toLowerCase().includes(query),
          )
        : TREASURE_TROVE_ITEMS,
    [query],
  );

  const filteredRecommended = useMemo(
    () =>
      query
        ? RECOMMENDED_REWARDS.filter((r) =>
            r.brand.toLowerCase().includes(query),
          )
        : RECOMMENDED_REWARDS,
    [query],
  );

  const showAll = activeTab === 'Rewards';
  const showNearby = activeTab === 'Rewards' || activeTab === 'Nearby';
  const showFavorites = activeTab === 'Rewards' || activeTab === 'Favorites';

  return (
    <View style={styles.root}>
      <View style={styles.shell}>
        <Header
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
        />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {showAll && filteredActivated.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Brand New Rewards"
                subtitle="Be first to unlock the latest rewards."
              />
              <HorizontalList>
                {filteredActivated.map((offer) => (
                  <ActivatedOfferCard key={offer.id} offer={offer} />
                ))}
              </HorizontalList>
            </View>
          )}

          {showFavorites && !query && (
            <View style={styles.section}>
              <ExpiringBannerCard />
            </View>
          )}

          {showAll && filteredPopular.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Popular Rewards"
                subtitle="The most popular rewards right now."
              />
              <HorizontalList>
                {filteredPopular.map((item) => (
                  <PopularRewardCard key={item.id} item={item} />
                ))}
              </HorizontalList>
            </View>
          )}

          {showFavorites && filteredFavorites.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Your Favorites"
                subtitle="Everything you bookmarked, right here."
              />
              <BrandGrid items={filteredFavorites} />
            </View>
          )}

          {showAll && !query && (
            <View style={styles.section}>
              <SectionHeader
                title="May Hacks"
                subtitle="Discover this month’s reward shortcuts"
                rightText="Resets June 1"
              />
              <StatCard />
            </View>
          )}

          {showNearby && filteredNearby.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Rewards Nearby"
                subtitle="Discover rewards around you."
                rightText="Tracy, CA"
                rightIcon="location-outline"
              />
              <TwoColumnGrid>
                {filteredNearby.map((item) => (
                  <NearbyOfferCard key={item.id} item={item} />
                ))}
              </TwoColumnGrid>
            </View>
          )}

          {showAll && filteredExpiring.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Expiring soon"
                subtitle="Claim them before they’re gone."
              />
              <BrandGrid items={filteredExpiring} />
            </View>
          )}

          {showAll && filteredTreasure.length > 0 && (
            <View style={styles.section}>
              <SectionHeader title="Treasure Trove" showInfo={false} />
              <TwoColumnGrid>
                {filteredTreasure.map((item) => (
                  <TreasureCard key={item.id} item={item} />
                ))}
              </TwoColumnGrid>
              <WalletBenefitsCard />
            </View>
          )}

          {showAll && filteredRecommended.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Recommended for you"
                subtitle="Handpicked rewards you might love."
              />
              <HorizontalList>
                {filteredRecommended.map((item) => (
                  <PopularRewardCard key={item.id} item={item} />
                ))}
              </HorizontalList>
            </View>
          )}

          <ExploreFooter />
        </ScrollView>

        <NavigationBar />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: tokens.colors.troveoWhite,
    alignItems: 'center',
  },
  shell: {
    flex: 1,
    width: tokens.sizes.fullPercent,
    maxWidth: tokens.sizes.screenMaxWidth,
    backgroundColor: tokens.colors.troveoWhite,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: tokens.spacing.s14,
    paddingBottom: tokens.spacing.s20_47,
    gap: tokens.spacing.s20_47,
  },
  section: {
    paddingHorizontal: tokens.spacing.s14,
    gap: tokens.spacing.s12,
  },
});
