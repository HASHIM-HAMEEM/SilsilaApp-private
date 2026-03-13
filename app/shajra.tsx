import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import {
  SILSILA_CHAIN,
  SHAJRA_INTRO,
  FATIHA_INSTRUCTIONS,
  DAROOD_GHAWTHIYYA,
  PANCH_GANJ,
  FATIHA_METHOD,
  ZARURI_HIDAYAT,
  SHAJRA_POEM,
  URS_DATES,
} from '@/lib/shajra-content';

type TabKey = 'silsila' | 'fatiha' | 'poem' | 'urs' | 'method';

const TABS: { key: TabKey; labelAr: string; labelEn: string }[] = [
  { key: 'silsila', labelAr: 'سلسلہ', labelEn: 'Silsila' },
  { key: 'fatiha', labelAr: 'فاتحہ', labelEn: 'Fatiha' },
  { key: 'poem', labelAr: 'قصیدہ', labelEn: 'Poem' },
  { key: 'urs', labelAr: 'عرس', labelEn: 'Urs Dates' },
  { key: 'method', labelAr: 'طریقہ', labelEn: 'Method' },
];

// ─── Chain Link Component ─────────────────────────────────────────────────────
function ChainLink({
  link,
  isFirst,
  isLast,
  colors,
  fs,
}: {
  link: (typeof SILSILA_CHAIN)[0];
  isFirst: boolean;
  isLast: boolean;
  colors: ReturnType<typeof useColors>;
  fs: (n: number) => number;
}) {
  const isRasul = link.id === 1;
  const isSheikh = link.id === SILSILA_CHAIN.length;
  const isGhawth = link.id === 12; // Ghawth al-Azam

  const nodeColor = isRasul
    ? colors.accent
    : isSheikh
    ? colors.primary
    : isGhawth
    ? '#8B5CF6'
    : colors.border;

  const nodeBg = isRasul
    ? colors.accent + '18'
    : isSheikh
    ? colors.primary + '15'
    : isGhawth
    ? '#8B5CF615'
    : colors.surface;

  return (
    <View style={{ alignItems: 'center' }}>
      {/* Connector line above */}
      {!isFirst && (
        <View
          style={{
            width: 2,
            height: 20,
            backgroundColor: colors.border,
          }}
        />
      )}

      {/* Node */}
      <View
        style={{
          width: '100%',
          backgroundColor: nodeBg,
          borderRadius: 12,
          borderWidth: 1.5,
          borderColor: nodeColor,
          padding: 14,
          marginVertical: 0,
        }}
      >
        {/* Number badge */}
        <View
          style={{
            position: 'absolute',
            top: 10,
            left: 12,
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: nodeColor,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: fs(10), color: '#FFFFFF', fontWeight: '700' }}>{/* White on colored circle - correct */}
            {link.id}
          </Text>
        </View>

        {/* Arabic name */}
        <Text
          style={{
            fontSize: isRasul ? fs(18) : isSheikh ? fs(17) : fs(15),
            fontWeight: isRasul || isSheikh ? '700' : '600',
            color: colors.foreground,
            textAlign: 'right',
            lineHeight: fs(28),
            writingDirection: 'rtl',
            marginRight: 4,
          }}
        >
          {link.arabicName}
        </Text>

        {/* Radi / Salawat */}
        {link.radi ? (
          <Text
            style={{
              fontSize: fs(11),
              color: nodeColor,
              textAlign: 'right',
              marginTop: 2,
              writingDirection: 'rtl',
            }}
          >
            {link.radi}
          </Text>
        ) : null}

        {/* English name */}
        <Text
          style={{
            fontSize: fs(12),
            color: colors.muted,
            marginTop: 4,
          }}
        >
          {link.englishName}
          {link.title ? ` — ${link.title}` : ''}
        </Text>
      </View>

      {/* Connector line below */}
      {!isLast && (
        <View
          style={{
            width: 2,
            height: 20,
            backgroundColor: colors.border,
          }}
        />
      )}
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ShajraScreen() {
  const colors = useColors();
  const { fs, hPad, isTablet } = useResponsive();
  const [activeTab, setActiveTab] = useState<TabKey>('silsila');

  const maxWidth = isTablet ? 680 : undefined;

  const s = StyleSheet.create({
    header: {
      paddingHorizontal: hPad,
      paddingTop: 20,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: fs(22),
      fontWeight: '700',
      color: colors.foreground,
      letterSpacing: -0.5,
    },
    headerSub: {
      fontSize: fs(13),
      color: colors.muted,
      marginTop: 2,
    },
    tabBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
    tabsScroll: { paddingHorizontal: hPad, paddingVertical: 10 },
    tab: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
      marginRight: 8,
    },
    tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    tabLabel: { fontSize: fs(12), color: colors.muted, fontWeight: '500' },
    tabLabelActive: { color: '#FFFFFF' }, // White on primary bg - correct
    inner: {
      paddingHorizontal: hPad,
      paddingTop: 20,
      paddingBottom: 60,
      alignSelf: 'center',
      width: '100%',
      maxWidth,
    },
    sectionTitle: {
      fontSize: fs(18),
      fontWeight: '700',
      color: colors.foreground,
      marginBottom: 4,
      textAlign: 'right',
      writingDirection: 'rtl',
    },
    sectionTitleEn: {
      fontSize: fs(13),
      fontWeight: '600',
      color: colors.muted,
      marginBottom: 16,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      marginBottom: 16,
    },
    arabic: {
      fontSize: fs(18),
      color: colors.foreground,
      textAlign: 'right',
      lineHeight: fs(32),
      fontWeight: '600',
      writingDirection: 'rtl',
    },
    urdu: {
      fontSize: fs(14),
      color: colors.foreground,
      textAlign: 'right',
      lineHeight: fs(26),
      writingDirection: 'rtl',
    },
    english: {
      fontSize: fs(13),
      color: colors.muted,
      lineHeight: fs(20),
    },
    divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
    infoBox: {
      backgroundColor: colors.primary + '10',
      borderRadius: 10,
      padding: 12,
      marginBottom: 16,
      borderLeftWidth: 3,
      borderLeftColor: colors.primary,
    },
    infoText: { fontSize: fs(13), color: colors.foreground, lineHeight: fs(20) },
    goldBox: {
      backgroundColor: colors.accent + '18',
      borderRadius: 10,
      padding: 12,
      marginBottom: 16,
      borderLeftWidth: 3,
      borderLeftColor: colors.accent,
    },
    goldText: { fontSize: fs(13), color: colors.foreground, lineHeight: fs(20) },
    verseRow: {
      paddingBottom: 10,
      marginBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    verseUrdu: {
      fontSize: fs(15),
      color: colors.foreground,
      textAlign: 'right',
      lineHeight: fs(28),
      writingDirection: 'rtl',
    },
    verseEn: { fontSize: fs(12), color: colors.muted, lineHeight: fs(18), marginTop: 2 },
    ursCard: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 14,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    ursMonth: {
      width: 52,
      height: 52,
      borderRadius: 10,
      backgroundColor: colors.primary + '15',
      alignItems: 'center',
      justifyContent: 'center',
    },
    ursMonthText: { fontSize: fs(11), color: colors.primary, fontWeight: '700', textAlign: 'center' },
    ursName: { fontSize: fs(14), fontWeight: '600', color: colors.foreground },
    ursDate: { fontSize: fs(12), color: colors.muted, marginTop: 2 },
    ursArabic: { fontSize: fs(13), color: colors.foreground, textAlign: 'right', writingDirection: 'rtl' },
    stepRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
    stepNum: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    stepNumText: { fontSize: fs(12), color: '#FFFFFF', fontWeight: '700' }, // White on primary bg - correct
    stepContent: { flex: 1 },
    stepUrdu: {
      fontSize: fs(14),
      color: colors.foreground,
      textAlign: 'right',
      lineHeight: fs(24),
      writingDirection: 'rtl',
    },
    stepEn: { fontSize: fs(12), color: colors.muted, marginTop: 4, lineHeight: fs(18) },
    stepArabic: {
      fontSize: fs(16),
      color: colors.foreground,
      textAlign: 'right',
      lineHeight: fs(28),
      marginTop: 6,
      writingDirection: 'rtl',
    },
    legendRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 16,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    legendDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
    },
    legendText: { fontSize: fs(11), color: colors.muted },
  });

  // ─── Tab Renderers ─────────────────────────────────────────────────────────

  const renderSilsila = () => (
    <FlatList
      data={SILSILA_CHAIN}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={s.inner}
      ListHeaderComponent={() => (
        <>
          <Text style={s.sectionTitle}>{SHAJRA_INTRO.title}</Text>
          <Text style={s.sectionTitleEn}>{SHAJRA_INTRO.titleEn}</Text>
          <View style={s.infoBox}>
            <Text style={s.infoText}>{SHAJRA_INTRO.description}</Text>
          </View>
          {/* Legend */}
          <View style={s.legendRow}>
            <View style={s.legendItem}>
              <View style={[s.legendDot, { backgroundColor: colors.accent }]} />
              <Text style={s.legendText}>Prophet ﷺ</Text>
            </View>
            <View style={s.legendItem}>
              <View style={[s.legendDot, { backgroundColor: '#8B5CF6' }]} />
              <Text style={s.legendText}>Ghawth al-Azam</Text>
            </View>
            <View style={s.legendItem}>
              <View style={[s.legendDot, { backgroundColor: colors.primary }]} />
              <Text style={s.legendText}>Sheikh Dawood</Text>
            </View>
          </View>
        </>
      )}
      renderItem={({ item, index }) => (
        <ChainLink
          link={item}
          isFirst={index === 0}
          isLast={index === SILSILA_CHAIN.length - 1}
          colors={colors}
          fs={fs}
        />
      )}
    />
  );

  const renderFatiha = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>فاتحۂ سلسلہ</Text>
      <Text style={s.sectionTitleEn}>Fatiha of the Silsila — Instructions</Text>
      <View style={s.goldBox}>
        <Text style={s.goldText}>{FATIHA_INSTRUCTIONS}</Text>
      </View>

      <Text style={[s.sectionTitleEn, { marginTop: 8 }]}>Darood Ghawthiyya — درود غوثیہ</Text>
      <View style={s.card}>
        <Text style={s.arabic}>{DAROOD_GHAWTHIYYA.arabic}</Text>
        <View style={s.divider} />
        <Text style={{ fontSize: fs(13), color: colors.primary, fontStyle: 'italic', lineHeight: fs(20) }}>
          {DAROOD_GHAWTHIYYA.transliteration}
        </Text>
        <Text style={[s.urdu, { marginTop: 8 }]}>{DAROOD_GHAWTHIYYA.urdu}</Text>
        <Text style={[s.english, { marginTop: 6 }]}>{DAROOD_GHAWTHIYYA.english}</Text>
        <View style={s.infoBox}>
          <Text style={s.infoText}>{DAROOD_GHAWTHIYYA.instruction}</Text>
        </View>
      </View>

      <Text style={[s.sectionTitleEn, { marginTop: 8 }]}>Panch Ganj — پنج گنج</Text>
      <View style={s.infoBox}>
        <Text style={s.infoText}>{PANCH_GANJ.intro}</Text>
      </View>
      {PANCH_GANJ.items.map((item, i) => (
        <View key={i} style={s.card}>
          <Text style={s.arabic}>{item.arabic}</Text>
          <Text style={{ fontSize: fs(13), color: colors.primary, fontStyle: 'italic', marginTop: 6 }}>
            {item.transliteration}
          </Text>
          <Text style={[s.urdu, { marginTop: 6 }]}>{item.urdu}</Text>
          <Text style={[s.english, { marginTop: 4 }]}>{item.english}</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            <View style={{ backgroundColor: colors.primary + '18', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
              <Text style={{ fontSize: fs(12), color: colors.primary, fontWeight: '600' }}>{item.count}</Text>
            </View>
            <View style={{ backgroundColor: colors.warning + '18', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
              <Text style={{ fontSize: fs(11), color: colors.warning, fontWeight: '500' }}>{item.time}</Text>
            </View>
          </View>
        </View>
      ))}
      <View style={s.infoBox}>
        <Text style={s.infoText}>{PANCH_GANJ.closing}</Text>
      </View>
    </ScrollView>
  );

  const renderPoem = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{SHAJRA_POEM.title}</Text>
      <Text style={s.sectionTitleEn}>{SHAJRA_POEM.subtitle}</Text>
      <View style={s.card}>
        {SHAJRA_POEM.verses.map((verse, i) => (
          <View
            key={i}
            style={[
              s.verseRow,
              i === SHAJRA_POEM.verses.length - 1 && { borderBottomWidth: 0, marginBottom: 0, paddingBottom: 0 },
            ]}
          >
            <Text style={s.verseUrdu}>{verse}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderUrs = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>عرس مبارک</Text>
      <Text style={s.sectionTitleEn}>Annual Urs Dates — Dates of Remembrance</Text>
      <View style={s.infoBox}>
        <Text style={s.infoText}>
          These are the annual Urs (death anniversaries) of the Mashaikh of the Silsila. Recite Fatiha and send Darood on these blessed days.
        </Text>
      </View>
      {URS_DATES.map((urs, i) => (
        <View key={i} style={s.ursCard}>
          <View style={s.ursMonth}>
            <Text style={s.ursMonthText}>{urs.date.split(' ').slice(0, 2).join('\n')}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.ursName}>{urs.name}</Text>
            <Text style={s.ursDate}>{urs.date}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderMethod = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{FATIHA_METHOD.title}</Text>
      <Text style={s.sectionTitleEn}>Daily Wird — یومیہ معمول</Text>
      <View style={s.infoBox}>
        <Text style={s.infoText}>{FATIHA_METHOD.description}</Text>
      </View>
      {FATIHA_METHOD.steps.map((step, i) => (
        <View key={i} style={s.stepRow}>
          <View style={s.stepNum}><Text style={s.stepNumText}>{i + 1}</Text></View>
          <View style={s.stepContent}>
            <Text style={s.stepUrdu}>{step}</Text>
          </View>
        </View>
      ))}

      <View style={{ height: 24 }} />
      <Text style={s.sectionTitle}>{ZARURI_HIDAYAT.title}</Text>
      <Text style={s.sectionTitleEn}>{ZARURI_HIDAYAT.titleEn}</Text>
      {ZARURI_HIDAYAT.points.map((point) => (
        <View key={point.number} style={s.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary + '20', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: fs(11), color: colors.primary, fontWeight: '700' }}>{point.number}</Text>
            </View>
            <Text style={{ fontSize: fs(14), fontWeight: '700', color: colors.foreground, flex: 1 }}>{point.title}</Text>
          </View>
          <Text style={s.urdu}>{point.urdu}</Text>
          <View style={s.divider} />
          <Text style={s.english}>{point.english}</Text>
        </View>
      ))}
    </ScrollView>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'silsila': return renderSilsila();
      case 'fatiha': return renderFatiha();
      case 'poem': return renderPoem();
      case 'urs': return renderUrs();
      case 'method': return renderMethod();
    }
  };

  return (
    <ScreenContainer edges={['top', 'left', 'right']}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Shajra Tayyiba</Text>
        <Text style={s.headerSub}>شجرۂ طیبہ — Silsila Aliyya Qadiriyya</Text>
      </View>

      <View style={s.tabBorder}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.tabsScroll}
        >
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[s.tab, activeTab === tab.key && s.tabActive]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.7}
            >
              <Text style={[s.tabLabel, activeTab === tab.key && s.tabLabelActive]}>
                {tab.labelAr}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {renderContent()}
    </ScreenContainer>
  );
}
