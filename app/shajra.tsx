import React, { useState } from 'react';
import { useResponsive } from '@/hooks/use-responsive';
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';

import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import {
  SILSILA_CHAIN,
  SHAJRA_INTRO,
  DAROOD_GHAWTHIYYA,
  PANCH_GANJ,
  FATIHA_METHOD,
  ZARURI_HIDAYAT,
} from '@/lib/shajra-content';

type Tab = 'silsila' | 'darood' | 'awrad' | 'guidance';

const TABS: { key: Tab; label: string; arabic: string }[] = [
  { key: 'silsila', label: 'Silsila', arabic: 'سلسلہ' },
  { key: 'darood', label: 'Darood', arabic: 'درود' },
  { key: 'awrad', label: 'Awrad', arabic: 'اوراد' },
  { key: 'guidance', label: 'Guidance', arabic: 'ہدایات' },
];

// ─── Chain Link Row ───────────────────────────────────────────────────────────
function ChainLinkRow({
  link,
  isFirst,
  isLast,
}: {
  link: (typeof SILSILA_CHAIN)[0];
  isFirst: boolean;
  isLast: boolean;
}) {
  const colors = useColors();
  const isSpecial = link.id === 1 || link.id === 12 || link.id === 29;
  const isCurrentSheikh = link.id === 29;

  return (
    <View style={styles.chainLinkWrapper}>
      {/* Vertical line above (except first) */}
      {!isFirst && (
        <View style={[styles.chainLine, { backgroundColor: colors.primary }]} />
      )}

      {/* Node */}
      <View style={styles.chainNodeRow}>
        <View
          style={[
            styles.chainNode,
            {
              backgroundColor: isCurrentSheikh
                ? colors.primary
                : isSpecial
                ? colors.primaryMuted
                : colors.surface,
              borderColor: isSpecial ? colors.primary : colors.border,
              borderWidth: isSpecial ? 1.5 : StyleSheet.hairlineWidth,
            },
          ]}
        >
          <Text
            style={[
              styles.chainNodeNumber,
              { color: isCurrentSheikh ? '#FFFFFF' : colors.muted },
            ]}
          >
            {link.id}
          </Text>
        </View>

        <View style={styles.chainLinkContent}>
          {link.title && (
            <Text
              style={[
                styles.chainLinkBadge,
                {
                  color: isCurrentSheikh ? colors.primary : colors.accent,
                  backgroundColor: isCurrentSheikh ? colors.primaryMuted : `${colors.accent}18`,
                },
              ]}
            >
              {link.title}
            </Text>
          )}
          <Text
            style={[
              styles.chainLinkArabic,
              {
                color: isCurrentSheikh ? colors.primary : colors.foreground,
                fontWeight: isSpecial ? '700' : '500',
              },
            ]}
          >
            {link.arabicName}
          </Text>
          <Text style={[styles.chainLinkEnglish, { color: colors.muted }]}>
            {link.englishName}
          </Text>
          {link.radi && (
            <Text style={[styles.chainLinkRadi, { color: colors.primary }]}>
              {link.radi}
            </Text>
          )}
        </View>
      </View>

      {/* Vertical line below (except last) */}
      {!isLast && (
        <View style={[styles.chainLine, { backgroundColor: colors.primary }]} />
      )}
    </View>
  );
}

// ─── Shajra Screen ────────────────────────────────────────────────────────────
export default function ShajraScreen() {
  const router = useRouter();
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<Tab>('silsila');
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  return (
    <ScreenContainer>
      <View style={{ width: innerWidth, alignSelf: isTablet ? 'center' : undefined, flex: 1 }}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border, paddingHorizontal: hPad }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backText, { color: colors.primary, fontSize: fs(16) }]}>‹ Back</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground, fontSize: fs(16) }]}>
            Shajra Tayyiba
          </Text>
          <Text style={[styles.headerArabic, { color: colors.primary, fontSize: fs(13) }]}>
            شجرۂ طیّبہ
          </Text>
        </View>
        <View style={{ width: 60 }} />
      </View>

      {/* Tab Bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.tabRow, { paddingHorizontal: hPad }]}
        style={[styles.tabBar, { borderBottomColor: colors.border }]}
      >
        {TABS.map((tab) => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tab,
              {
                borderBottomColor: activeTab === tab.key ? colors.primary : 'transparent',
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                { color: activeTab === tab.key ? colors.primary : colors.muted, fontSize: fs(13) },
              ]}
            >
              {tab.label}
            </Text>
            <Text
              style={[
                styles.tabArabic,
                { color: activeTab === tab.key ? colors.primary : colors.muted, fontSize: fs(10) },
              ]}
            >
              {tab.arabic}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* ── Silsila Chain Tab ── */}
      {activeTab === 'silsila' && (
        <FlatList
          data={SILSILA_CHAIN}
          keyExtractor={(item) => String(item.id)}
          ListHeaderComponent={
            <View style={styles.chainHeader}>
          <Text style={[styles.chainHeaderTitle, { color: colors.foreground }]}>
            {SHAJRA_INTRO.title}
          </Text>
          <Text style={[styles.chainHeaderSub, { color: colors.primary }]}>
            {SHAJRA_INTRO.subtitle}
          </Text>
          <Text style={[styles.chainHeaderDesc, { color: colors.muted }]}>
            {SHAJRA_INTRO.description}
          </Text>
              <View style={[styles.chainHeaderDivider, { backgroundColor: colors.border }]} />
              <Text style={[styles.chainHeaderNote, { color: colors.muted }]}>
                The chain below traces the blessed spiritual lineage from the Prophet ﷺ to Sheikh Dawood Qadiri (دامت برکاتہم العالیہ) — 29 links of the golden chain.
              </Text>
            </View>
          }
          renderItem={({ item, index }) => (
            <ChainLinkRow
              link={item}
              isFirst={index === 0}
              isLast={index === SILSILA_CHAIN.length - 1}
            />
          )}
          contentContainerStyle={[styles.chainList, { paddingHorizontal: hPad }]}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* ── Darood Tab ── */}
      {activeTab === 'darood' && (
        <ScrollView contentContainerStyle={[styles.contentPad, { paddingHorizontal: hPad }]} showsVerticalScrollIndicator={false}>
          <View style={[styles.contentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.contentCardTitle, { color: colors.foreground }]}>
              درود غوثیہ
            </Text>
            <Text style={[styles.contentCardSub, { color: colors.primary }]}>
              {DAROOD_GHAWTHIYYA.instruction}
            </Text>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[styles.arabicBlock, { color: colors.foreground }]}>
              {DAROOD_GHAWTHIYYA.arabic}
            </Text>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[styles.urduBlock, { color: colors.foreground }]}>
              {DAROOD_GHAWTHIYYA.urdu}
            </Text>
          </View>

          <View style={[styles.contentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.contentCardTitle, { color: colors.foreground }]}>
            {PANCH_GANJ.title}
          </Text>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          {PANCH_GANJ.items.map((item: { arabic: string; urdu: string; count: string; time: string }, i: number) => (
              <View key={i} style={styles.panchGanjItem}>
                <Text style={[styles.panchGanjArabic, { color: colors.foreground }]}>
                  {item.arabic}
                </Text>
                <Text style={[styles.panchGanjUrdu, { color: colors.muted }]}>
                  {item.urdu}
                </Text>
                {i < PANCH_GANJ.items.length - 1 && (
                  <View style={[styles.divider, { backgroundColor: colors.border }]} />
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      )}

      {/* ── Awrad Tab ── */}
      {activeTab === 'awrad' && (
        <ScrollView contentContainerStyle={[styles.contentPad, { paddingHorizontal: hPad }]} showsVerticalScrollIndicator={false}>
          <View style={[styles.infoBanner, { backgroundColor: colors.primaryMuted, borderColor: colors.primary }]}>
            <Text style={[styles.infoBannerText, { color: colors.primary }]}>
              {FATIHA_METHOD.description}
            </Text>
          </View>
          <View style={[styles.contentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.contentCardTitle, { color: colors.foreground }]}>
              {FATIHA_METHOD.title}
            </Text>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            {FATIHA_METHOD.steps.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={[styles.stepDot, { backgroundColor: colors.primary }]} />
                <Text style={[styles.stepText, { color: colors.foreground }]}>{step}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}

      {/* ── Guidance Tab ── */}
      {activeTab === 'guidance' && (
        <ScrollView contentContainerStyle={[styles.contentPad, { paddingHorizontal: hPad }]} showsVerticalScrollIndicator={false}>
          <View style={[styles.contentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.contentCardTitle, { color: colors.foreground }]}>
              {ZARURI_HIDAYAT.title}
            </Text>
            <Text style={[styles.contentCardSub, { color: colors.muted }]}>
              Important Guidance
            </Text>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            {ZARURI_HIDAYAT.points.map((point) => (
              <View key={point.number} style={styles.guidancePoint}>
                <View style={[styles.guidanceNumber, { backgroundColor: colors.primaryMuted }]}>
                  <Text style={[styles.guidanceNumberText, { color: colors.primary }]}>
                    {point.number}
                  </Text>
                </View>
                <Text style={[styles.guidanceText, { color: colors.foreground }]}>
                  {point.urdu}
                </Text>
                {point.number < ZARURI_HIDAYAT.points.length && (
                  <View style={[styles.divider, { backgroundColor: colors.border, marginTop: 12 }]} />
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backBtn: { width: 60 },
  backText: { fontSize: 16, fontWeight: '500' },
  headerCenter: { alignItems: 'center', gap: 2 },
  headerTitle: { fontSize: 16, fontWeight: '700', letterSpacing: -0.2 },
  headerArabic: { fontSize: 13, fontWeight: '500' },
  tabBar: { borderBottomWidth: StyleSheet.hairlineWidth, flexGrow: 0 },
  tabRow: { paddingHorizontal: 16, gap: 4 },
  tab: { paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center', gap: 1 },
  tabLabel: { fontSize: 13, fontWeight: '600' },
  tabArabic: { fontSize: 10, fontWeight: '400' },
  chainList: { paddingBottom: 40 },
  chainHeader: { paddingTop: 20, paddingBottom: 16, gap: 6 },
  chainHeaderTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center', letterSpacing: -0.3 },
  chainHeaderSub: { fontSize: 14, fontWeight: '500', textAlign: 'center' },
  chainHeaderDesc: { fontSize: 13, lineHeight: 20, textAlign: 'center' },
  chainHeaderDivider: { height: StyleSheet.hairlineWidth, marginVertical: 12 },
  chainHeaderNote: { fontSize: 12, lineHeight: 18, textAlign: 'center', fontStyle: 'italic' },
  chainLinkWrapper: { alignItems: 'center' },
  chainLine: { width: 2, height: 20 },
  chainNodeRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, width: '100%' },
  chainNode: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 4,
  },
  chainNodeNumber: { fontSize: 11, fontWeight: '700' },
  chainLinkContent: { flex: 1, gap: 3, paddingBottom: 4 },
  chainLinkBadge: {
    alignSelf: 'flex-start',
    fontSize: 10,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  chainLinkArabic: { fontSize: 16, lineHeight: 26, textAlign: 'right' },
  chainLinkEnglish: { fontSize: 12, lineHeight: 17 },
  chainLinkRadi: { fontSize: 11, lineHeight: 16, textAlign: 'right', fontStyle: 'italic' },
  contentPad: { paddingVertical: 16, gap: 12, paddingBottom: 40 },
  contentCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    padding: 16,
    gap: 10,
  },
  contentCardTitle: { fontSize: 16, fontWeight: '700', letterSpacing: -0.2, textAlign: 'right' },
  contentCardSub: { fontSize: 12, textAlign: 'right' },
  divider: { height: StyleSheet.hairlineWidth },
  arabicBlock: { fontSize: 17, lineHeight: 30, textAlign: 'right', fontWeight: '500' },
  urduBlock: { fontSize: 14, lineHeight: 24, textAlign: 'right' },
  panchGanjItem: { gap: 6 },
  panchGanjArabic: { fontSize: 15, lineHeight: 26, textAlign: 'right', fontWeight: '500' },
  panchGanjUrdu: { fontSize: 13, lineHeight: 20, textAlign: 'right' },
  infoBanner: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
  },
  infoBannerText: { fontSize: 13, lineHeight: 20, textAlign: 'right' },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  stepDot: { width: 6, height: 6, borderRadius: 3, marginTop: 7, flexShrink: 0 },
  stepText: { flex: 1, fontSize: 13, lineHeight: 20 },
  guidancePoint: { gap: 8 },
  guidanceNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  guidanceNumberText: { fontSize: 12, fontWeight: '700' },
  guidanceText: { fontSize: 14, lineHeight: 24, textAlign: 'right' },
});
