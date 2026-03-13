import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import {
  DAROOD_GHAWTHIYYA,
  PANCH_GANJ,
  ZIKR_NAFIYYA_ITHBAT,
  TARKIB_ZIKR_JAHAR,
  WAZIFA_HAJAT,
  WAZIFA_HISAAR,
  SHAB_WAZIFA,
  SURAH_SCHEDULE,
  TASAWWUR_SHEIKH,
  MUNAJAT,
  YAAD_DAHANI,
  FAZILAT_DAROOD,
  ZARURI_HIDAYAT,
} from '@/lib/shajra-content';

type TabKey =
  | 'darood'
  | 'panch_ganj'
  | 'zikr'
  | 'wazaif'
  | 'hisaar'
  | 'shab'
  | 'surahs'
  | 'tasawwur'
  | 'munajat'
  | 'hidayat';

const TABS: { key: TabKey; labelAr: string; labelEn: string }[] = [
  { key: 'darood', labelAr: 'درود', labelEn: 'Darood' },
  { key: 'panch_ganj', labelAr: 'پنج گنج', labelEn: 'Panch Ganj' },
  { key: 'zikr', labelAr: 'ذکر', labelEn: 'Zikr' },
  { key: 'wazaif', labelAr: 'وظائف', labelEn: 'Wazaif' },
  { key: 'hisaar', labelAr: 'حصار', labelEn: 'Hisaar' },
  { key: 'shab', labelAr: 'شب', labelEn: 'Night' },
  { key: 'surahs', labelAr: 'سورتیں', labelEn: 'Surahs' },
  { key: 'tasawwur', labelAr: 'تصوّر', labelEn: 'Tasawwur' },
  { key: 'munajat', labelAr: 'مناجات', labelEn: 'Munajat' },
  { key: 'hidayat', labelAr: 'ہدایات', labelEn: 'Hidayat' },
];

export default function DuasScreen() {
  const colors = useColors();
  const { fs, hPad, isTablet } = useResponsive();
  const [activeTab, setActiveTab] = useState<TabKey>('darood');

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
    tabsScroll: {
      paddingHorizontal: hPad,
      paddingVertical: 10,
    },
    tab: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
      marginRight: 8,
    },
    tabActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    tabLabel: { fontSize: fs(12), color: colors.muted, fontWeight: '500' },
    tabLabelActive: { color: '#FFFFFF' }, // White on primary bg - correct
    tabBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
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
      fontSize: fs(20),
      color: colors.foreground,
      textAlign: 'right',
      lineHeight: fs(36),
      fontWeight: '600',
      writingDirection: 'rtl',
    },
    translit: {
      fontSize: fs(13),
      color: colors.primary,
      marginTop: 8,
      fontStyle: 'italic',
      lineHeight: fs(20),
    },
    urdu: {
      fontSize: fs(14),
      color: colors.foreground,
      marginTop: 8,
      textAlign: 'right',
      lineHeight: fs(26),
      writingDirection: 'rtl',
    },
    english: {
      fontSize: fs(13),
      color: colors.muted,
      marginTop: 6,
      lineHeight: fs(20),
    },
    divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
    countBadge: {
      backgroundColor: colors.primary + '18',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
      alignSelf: 'flex-start',
      marginTop: 10,
    },
    countText: { fontSize: fs(12), color: colors.primary, fontWeight: '600' },
    timeBadge: {
      backgroundColor: colors.warning + '18',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
      alignSelf: 'flex-start',
      marginTop: 6,
    },
    timeText: { fontSize: fs(11), color: colors.warning, fontWeight: '500' },
    infoBox: {
      backgroundColor: colors.primary + '10',
      borderRadius: 10,
      padding: 12,
      marginTop: 12,
      borderLeftWidth: 3,
      borderLeftColor: colors.primary,
    },
    infoText: { fontSize: fs(13), color: colors.foreground, lineHeight: fs(20) },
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
    pointTitle: {
      fontSize: fs(14),
      fontWeight: '700',
      color: colors.foreground,
      marginBottom: 6,
    },
    pointNum: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: colors.primary + '20',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
      alignSelf: 'flex-start',
    },
    pointNumText: { fontSize: fs(11), color: colors.primary, fontWeight: '700' },
    badgeRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginTop: 10 },
  });

  // ─── Tab Content Renderers ─────────────────────────────────────────────────

  const renderDarood = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{DAROOD_GHAWTHIYYA.arabic}</Text>
      <Text style={s.sectionTitleEn}>Darood Ghawthiyya — درود غوثیہ</Text>
      <View style={s.card}>
        <Text style={s.arabic}>{DAROOD_GHAWTHIYYA.arabic}</Text>
        <View style={s.divider} />
        <Text style={s.translit}>{DAROOD_GHAWTHIYYA.transliteration}</Text>
        <Text style={s.urdu}>{DAROOD_GHAWTHIYYA.urdu}</Text>
        <Text style={s.english}>{DAROOD_GHAWTHIYYA.english}</Text>
        <View style={s.infoBox}>
          <Text style={s.infoText}>{DAROOD_GHAWTHIYYA.instruction}</Text>
        </View>
      </View>

      <Text style={[s.sectionTitleEn, { marginTop: 8 }]}>Fazilat Darood — فضیلت درود شریف</Text>
      <View style={s.card}>
        <Text style={s.english}>{FAZILAT_DAROOD.description}</Text>
        <View style={s.divider} />
        <Text style={[s.urdu, { fontSize: fs(13) }]}>{FAZILAT_DAROOD.hadith}</Text>
        <View style={s.divider} />
        <Text style={s.english}>{FAZILAT_DAROOD.hadithEn}</Text>
      </View>
    </ScrollView>
  );

  const renderPanchGanj = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{PANCH_GANJ.title}</Text>
      <Text style={s.sectionTitleEn}>{PANCH_GANJ.titleEn}</Text>
      <View style={s.infoBox}>
        <Text style={s.infoText}>{PANCH_GANJ.intro}</Text>
      </View>
      <View style={{ height: 16 }} />
      {PANCH_GANJ.items.map((item, i) => (
        <View key={i} style={s.card}>
          <Text style={s.arabic}>{item.arabic}</Text>
          <Text style={s.translit}>{item.transliteration}</Text>
          <Text style={s.urdu}>{item.urdu}</Text>
          <Text style={s.english}>{item.english}</Text>
          <View style={s.badgeRow}>
            <View style={s.countBadge}><Text style={s.countText}>{item.count}</Text></View>
            <View style={s.timeBadge}><Text style={s.timeText}>{item.time}</Text></View>
          </View>
        </View>
      ))}
      <View style={s.infoBox}>
        <Text style={s.infoText}>{PANCH_GANJ.closing}</Text>
      </View>
    </ScrollView>
  );

  const renderZikr = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{ZIKR_NAFIYYA_ITHBAT.title}</Text>
      <Text style={s.sectionTitleEn}>{ZIKR_NAFIYYA_ITHBAT.titleEn}</Text>
      {ZIKR_NAFIYYA_ITHBAT.items.map((item, i) => (
        <View key={i} style={s.card}>
          <Text style={s.arabic}>{item.arabic}</Text>
          <Text style={s.translit}>{item.transliteration}</Text>
          <Text style={s.urdu}>{item.urdu}</Text>
          <Text style={s.english}>{item.english}</Text>
          <View style={s.countBadge}><Text style={s.countText}>{item.count}</Text></View>
        </View>
      ))}
      <View style={s.infoBox}>
        <Text style={s.infoText}>{ZIKR_NAFIYYA_ITHBAT.instruction}</Text>
      </View>

      <View style={{ height: 24 }} />
      <Text style={s.sectionTitle}>{TARKIB_ZIKR_JAHAR.title}</Text>
      <Text style={s.sectionTitleEn}>{TARKIB_ZIKR_JAHAR.titleEn}</Text>
      {TARKIB_ZIKR_JAHAR.steps.map((step) => (
        <View key={step.step} style={s.stepRow}>
          <View style={s.stepNum}><Text style={s.stepNumText}>{step.step}</Text></View>
          <View style={s.stepContent}>
            <Text style={s.stepUrdu}>{step.urdu}</Text>
            <Text style={s.stepEn}>{step.english}</Text>
            {step.arabic ? <Text style={s.stepArabic}>{step.arabic}</Text> : null}
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderWazaif = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{WAZIFA_HAJAT.title}</Text>
      <Text style={s.sectionTitleEn}>{WAZIFA_HAJAT.titleEn}</Text>
      {WAZIFA_HAJAT.items.map((item) => (
        <View key={item.number} style={s.card}>
          <View style={s.pointNum}><Text style={s.pointNumText}>{item.number}</Text></View>
          <Text style={s.pointTitle}>{item.title}</Text>
          <Text style={s.arabic}>{item.arabic}</Text>
          <Text style={s.translit}>{item.transliteration}</Text>
          <View style={s.divider} />
          <Text style={s.urdu}>{item.urdu}</Text>
          <View style={s.divider} />
          <Text style={s.english}>{item.english}</Text>
          <View style={s.countBadge}><Text style={s.countText}>{item.count}</Text></View>
        </View>
      ))}
    </ScrollView>
  );

  const renderHisaar = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{WAZIFA_HISAAR.title}</Text>
      <Text style={s.sectionTitleEn}>{WAZIFA_HISAAR.titleEn}</Text>
      <View style={s.card}>
        <Text style={s.arabic}>{WAZIFA_HISAAR.arabic}</Text>
        <View style={s.divider} />
        <Text style={s.translit}>{WAZIFA_HISAAR.transliteration}</Text>
        <View style={s.divider} />
        <Text style={s.urdu}>{WAZIFA_HISAAR.urdu}</Text>
        <View style={s.divider} />
        <Text style={s.english}>{WAZIFA_HISAAR.english}</Text>
        <View style={s.infoBox}>
          <Text style={s.infoText}>{WAZIFA_HISAAR.instruction}</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderShab = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{SHAB_WAZIFA.title}</Text>
      <Text style={s.sectionTitleEn}>{SHAB_WAZIFA.titleEn}</Text>
      {SHAB_WAZIFA.steps.map((step) => (
        <View key={step.step} style={s.stepRow}>
          <View style={s.stepNum}><Text style={s.stepNumText}>{step.step}</Text></View>
          <View style={s.stepContent}>
            <Text style={s.stepUrdu}>{step.urdu}</Text>
            <Text style={s.stepEn}>{step.english}</Text>
            {step.arabic ? <Text style={s.stepArabic}>{step.arabic}</Text> : null}
          </View>
        </View>
      ))}
      <View style={s.infoBox}>
        <Text style={s.infoText}>{SHAB_WAZIFA.special}</Text>
      </View>
    </ScrollView>
  );

  const renderSurahs = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>سورتوں کا معمول</Text>
      <Text style={s.sectionTitleEn}>Daily Surah Recitation Schedule</Text>
      {SURAH_SCHEDULE.map((item, i) => (
        <View key={i} style={s.card}>
          <Text style={s.arabic}>{item.surah}</Text>
          <Text style={s.translit}>{item.english}</Text>
          <View style={s.badgeRow}>
            <View style={s.timeBadge}><Text style={s.timeText}>{item.time}</Text></View>
          </View>
          <Text style={s.english}>{item.benefit}</Text>
        </View>
      ))}
    </ScrollView>
  );

  const renderTasawwur = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{TASAWWUR_SHEIKH.title}</Text>
      <Text style={s.sectionTitleEn}>{TASAWWUR_SHEIKH.titleEn}</Text>
      <View style={s.card}>
        <Text style={s.urdu}>{TASAWWUR_SHEIKH.description}</Text>
        <View style={s.divider} />
        <Text style={s.english}>{TASAWWUR_SHEIKH.english}</Text>
      </View>
    </ScrollView>
  );

  const renderMunajat = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{MUNAJAT.title}</Text>
      <Text style={s.sectionTitleEn}>{MUNAJAT.titleEn}</Text>
      <View style={s.card}>
        {MUNAJAT.verses.map((verse, i) => (
          <View
            key={i}
            style={[
              s.verseRow,
              i === MUNAJAT.verses.length - 1 && { borderBottomWidth: 0, marginBottom: 0, paddingBottom: 0 },
            ]}
          >
            <Text style={s.verseUrdu}>{verse.urdu}</Text>
            <Text style={s.verseEn}>{verse.english}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 16 }} />
      <Text style={s.sectionTitle}>{YAAD_DAHANI.title}</Text>
      <Text style={s.sectionTitleEn}>{YAAD_DAHANI.titleEn}</Text>
      <View style={s.card}>
        <Text style={s.urdu}>{YAAD_DAHANI.poem.persian}</Text>
        <View style={s.divider} />
        <Text style={s.english}>{YAAD_DAHANI.poem.translation}</Text>
      </View>
      <View style={s.infoBox}>
        <Text style={s.urdu}>{YAAD_DAHANI.reminder}</Text>
        <View style={{ height: 8 }} />
        <Text style={s.english}>{YAAD_DAHANI.reminderEn}</Text>
      </View>
    </ScrollView>
  );

  const renderHidayat = () => (
    <ScrollView contentContainerStyle={s.inner}>
      <Text style={s.sectionTitle}>{ZARURI_HIDAYAT.title}</Text>
      <Text style={s.sectionTitleEn}>{ZARURI_HIDAYAT.titleEn}</Text>
      {ZARURI_HIDAYAT.points.map((point) => (
        <View key={point.number} style={s.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <View style={s.pointNum}><Text style={s.pointNumText}>{point.number}</Text></View>
            <Text style={s.pointTitle}>{point.title}</Text>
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
      case 'darood': return renderDarood();
      case 'panch_ganj': return renderPanchGanj();
      case 'zikr': return renderZikr();
      case 'wazaif': return renderWazaif();
      case 'hisaar': return renderHisaar();
      case 'shab': return renderShab();
      case 'surahs': return renderSurahs();
      case 'tasawwur': return renderTasawwur();
      case 'munajat': return renderMunajat();
      case 'hidayat': return renderHidayat();
    }
  };

  return (
    <ScreenContainer edges={['top', 'left', 'right']}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Duas & Wazaif</Text>
        <Text style={s.headerSub}>دعائیں اور وظائف — Prayers & Practices</Text>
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
