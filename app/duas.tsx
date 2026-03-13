import React, { useState } from 'react';
import { useResponsive } from '@/hooks/use-responsive';
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
  FlatList,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';

// ─── Dua Data ─────────────────────────────────────────────────────────────────
interface Dua {
  id: string;
  category: string;
  title: string;
  arabic: string;
  transliteration: string;
  urdu: string;
  english: string;
  source: string;
}

const DUAS: Dua[] = [
  // Morning Adhkar
  {
    id: 'morning-01',
    category: 'morning',
    title: 'Waking Up',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Alḥamdu lillāhil-ladhī aḥyānā ba\'da mā amātanā wa-ilayhin-nushūr',
    urdu: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت کے بعد زندہ کیا اور اسی کی طرف اٹھنا ہے',
    english: 'All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.',
    source: 'Bukhari',
  },
  {
    id: 'morning-02',
    category: 'morning',
    title: 'Morning Remembrance',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration: 'Aṣbaḥnā wa-aṣbaḥal-mulku lillāh, walḥamdu lillāh, lā ilāha illallāhu waḥdahu lā sharīka lah',
    urdu: 'ہم نے صبح کی اور ساری بادشاہی اللہ کی ہے، تمام تعریفیں اللہ کے لیے ہیں، اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں',
    english: 'We have reached the morning and at this very time all sovereignty belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah, alone, without partner.',
    source: 'Muslim',
  },
  {
    id: 'morning-03',
    category: 'morning',
    title: 'Sayyid al-Istighfar',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: 'Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa-anā \'abduk, wa-anā \'alā \'ahdika wa-wa\'dika mastaṭa\'t, a\'ūdhu bika min sharri mā ṣana\'t, abū\'u laka bini\'matika \'alayya, wa-abū\'u bidhanbī faghfir lī fa-innahū lā yaghfirudh-dhunūba illā ant',
    urdu: 'اے اللہ تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، میں اپنی طاقت کے مطابق تیرے عہد و وعدہ پر قائم ہوں، میں تیری پناہ مانگتا ہوں اپنے کیے کی برائی سے، میں تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا بھی، پس مجھے بخش دے کیونکہ گناہ تیرے سوا کوئی نہیں بخش سکتا',
    english: 'O Allah, You are my Lord. None has the right to be worshipped except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.',
    source: 'Bukhari',
  },
  // Evening Adhkar
  {
    id: 'evening-01',
    category: 'evening',
    title: 'Evening Remembrance',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration: 'Amsaynā wa-amsal-mulku lillāh, walḥamdu lillāh, lā ilāha illallāhu waḥdahu lā sharīka lah',
    urdu: 'ہم نے شام کی اور ساری بادشاہی اللہ کی ہے، تمام تعریفیں اللہ کے لیے ہیں، اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں',
    english: 'We have reached the evening and at this very time all sovereignty belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah, alone, without partner.',
    source: 'Muslim',
  },
  {
    id: 'evening-02',
    category: 'evening',
    title: 'Protection at Night',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillāhil-ladhī lā yaḍurru ma\'a ismihi shay\'un fil-arḍi wa-lā fis-samā\'i wa-huwa as-samī\'ul-\'alīm',
    urdu: 'اللہ کے نام سے جس کے نام کے ساتھ زمین و آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی اور وہ سننے والا جاننے والا ہے',
    english: 'In the Name of Allah with Whose Name nothing can cause harm on earth or in the heavens, and He is the All-Hearing, All-Knowing.',
    source: 'Abu Dawud, Tirmidhi',
  },
  // After Salah
  {
    id: 'salah-01',
    category: 'after_salah',
    title: 'After Every Salah',
    arabic: 'سُبْحَانَ اللَّهِ — ٣٣ مرتبہ\nالْحَمْدُ لِلَّهِ — ٣٣ مرتبہ\nاللَّهُ أَكْبَرُ — ٣٣ مرتبہ\nلَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Subḥānallāh (33×) · Alḥamdulillāh (33×) · Allāhu Akbar (33×) · Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa-lahul-ḥamdu wa-huwa \'alā kulli shay\'in qadīr',
    urdu: 'اللہ پاک ہے (33 بار) · تمام تعریفیں اللہ کے لیے ہیں (33 بار) · اللہ سب سے بڑا ہے (33 بار) · اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کے لیے تعریف ہے اور وہ ہر چیز پر قادر ہے',
    english: 'Glory be to Allah (33×) · All praise is for Allah (33×) · Allah is the Greatest (33×) · None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise and He is over all things omnipotent.',
    source: 'Muslim',
  },
  {
    id: 'salah-02',
    category: 'after_salah',
    title: 'Ayat al-Kursi',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
    transliteration: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta\'khudhuhu sinatun wa-lā nawm, lahū mā fis-samāwāti wa-mā fil-arḍ...',
    urdu: 'اللہ، اس کے سوا کوئی معبود نہیں، وہ ہمیشہ زندہ ہے، سب کو تھامے رکھنے والا ہے، اسے نہ اونگھ آتی ہے نہ نیند، آسمانوں اور زمین میں جو کچھ ہے سب اسی کا ہے',
    english: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth...',
    source: 'Quran 2:255',
  },
  // Before Sleep
  {
    id: 'sleep-01',
    category: 'sleep',
    title: 'Before Sleeping',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allāhumma amūtu wa-aḥyā',
    urdu: 'اے اللہ تیرے نام سے مرتا ہوں اور جیتا ہوں',
    english: 'In Your name O Allah, I die and I live.',
    source: 'Bukhari',
  },
  {
    id: 'sleep-02',
    category: 'sleep',
    title: 'Tasbeeh at Night',
    arabic: 'سُبْحَانَ اللَّهِ — ٣٣ مرتبہ\nالْحَمْدُ لِلَّهِ — ٣٣ مرتبہ\nاللَّهُ أَكْبَرُ — ٣٤ مرتبہ',
    transliteration: 'Subḥānallāh (33×) · Alḥamdulillāh (33×) · Allāhu Akbar (34×)',
    urdu: 'اللہ پاک ہے (33 بار) · تمام تعریفیں اللہ کے لیے ہیں (33 بار) · اللہ سب سے بڑا ہے (34 بار)',
    english: 'Glory be to Allah (33×) · All praise is for Allah (33×) · Allah is the Greatest (34×)',
    source: 'Bukhari, Muslim',
  },
  // General
  {
    id: 'general-01',
    category: 'general',
    title: 'Entering Home',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    transliteration: 'Allāhumma innī as\'aluka khayral-mawliji wa-khayral-makhraji, bismillāhi walajnā, wa-bismillāhi kharajnā, wa-\'alallāhi rabbinā tawakkalnā',
    urdu: 'اے اللہ میں تجھ سے داخل ہونے کی بھلائی اور نکلنے کی بھلائی مانگتا ہوں، اللہ کے نام سے ہم داخل ہوئے اور اللہ کے نام سے نکلے اور اپنے رب اللہ پر بھروسہ کیا',
    english: 'O Allah, I ask You for the good of entering and the good of leaving. In the Name of Allah we enter and in the Name of Allah we leave, and upon our Lord Allah we place our trust.',
    source: 'Abu Dawud',
  },
  {
    id: 'general-02',
    category: 'general',
    title: 'Dua for Guidance',
    arabic: 'اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي',
    transliteration: 'Allāhummahdini wa-saddidnī',
    urdu: 'اے اللہ مجھے ہدایت دے اور مجھے سیدھا رکھ',
    english: 'O Allah, guide me and make me steadfast.',
    source: 'Muslim',
  },
  {
    id: 'general-03',
    category: 'general',
    title: 'Dua for Forgiveness',
    arabic: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
    transliteration: 'Rabbighfir lī wa-tub \'alayya innaka antat-tawwābur-raḥīm',
    urdu: 'اے میرے رب مجھے بخش دے اور میری توبہ قبول فرما، بے شک تو ہی توبہ قبول کرنے والا مہربان ہے',
    english: 'My Lord, forgive me and accept my repentance. Indeed, You are the Accepting of repentance, the Merciful.',
    source: 'Tirmidhi',
  },
  // Silsila Awrad
  {
    id: 'silsila-01',
    category: 'silsila',
    title: 'Darood Ghawthiyya',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ',
    transliteration: 'Allāhumma ṣalli \'alā sayyidinā Muḥammadin-nabiyyil-ummiyyi wa-\'alā ālihi wa-ṣaḥbihi wa-sallim',
    urdu: 'اے اللہ درود بھیج ہمارے سردار محمد ﷺ نبی امی پر اور ان کی آل اور صحابہ پر اور سلام بھیج',
    english: 'O Allah, send blessings upon our master Muhammad, the unlettered Prophet, and upon his family and companions, and send peace.',
    source: 'Silsila Awrad',
  },
  {
    id: 'silsila-02',
    category: 'silsila',
    title: 'Daily Zikr — After Fajr',
    arabic: 'يَا عَزِيزُ يَا اللَّهُ — ١٠٠ مرتبہ',
    transliteration: 'Yā \'Azīzu yā Allāh — 100 times after Fajr',
    urdu: 'یا عزیز یا اللہ — نماز فجر کے بعد 100 بار',
    english: 'O The Mighty, O Allah — 100 times after Fajr prayer',
    source: 'Shajra Tayyiba — Silsila Awrad',
  },
  {
    id: 'silsila-03',
    category: 'silsila',
    title: 'Daily Zikr — After Zuhr',
    arabic: 'يَا كَرِيمُ يَا اللَّهُ — ١٠٠ مرتبہ',
    transliteration: 'Yā Karīmu yā Allāh — 100 times after Zuhr',
    urdu: 'یا کریم یا اللہ — نماز ظہر کے بعد 100 بار',
    english: 'O The Generous, O Allah — 100 times after Zuhr prayer',
    source: 'Shajra Tayyiba — Silsila Awrad',
  },
  {
    id: 'silsila-04',
    category: 'silsila',
    title: 'Daily Zikr — After Asr',
    arabic: 'يَا جَبَّارُ يَا اللَّهُ — ١٠٠ مرتبہ',
    transliteration: 'Yā Jabbāru yā Allāh — 100 times after Asr',
    urdu: 'یا جبار یا اللہ — نماز عصر کے بعد 100 بار',
    english: 'O The Compeller, O Allah — 100 times after Asr prayer',
    source: 'Shajra Tayyiba — Silsila Awrad',
  },
  {
    id: 'silsila-05',
    category: 'silsila',
    title: 'Daily Zikr — After Maghrib',
    arabic: 'يَا سَتَّارُ يَا اللَّهُ — ١٠٠ مرتبہ',
    transliteration: 'Yā Sattāru yā Allāh — 100 times after Maghrib',
    urdu: 'یا ستار یا اللہ — نماز مغرب کے بعد 100 بار',
    english: 'O The Concealer (of faults), O Allah — 100 times after Maghrib prayer',
    source: 'Shajra Tayyiba — Silsila Awrad',
  },
  {
    id: 'silsila-06',
    category: 'silsila',
    title: 'Daily Zikr — After Isha',
    arabic: 'يَا غَفَّارُ يَا اللَّهُ — ١٠٠ مرتبہ',
    transliteration: 'Yā Ghaffāru yā Allāh — 100 times after Isha',
    urdu: 'یا غفار یا اللہ — نماز عشاء کے بعد 100 بار',
    english: 'O The Oft-Forgiving, O Allah — 100 times after Isha prayer',
    source: 'Shajra Tayyiba — Silsila Awrad',
  },
];

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'silsila', label: 'Silsila Awrad' },
  { key: 'morning', label: 'Morning' },
  { key: 'evening', label: 'Evening' },
  { key: 'after_salah', label: 'After Salah' },
  { key: 'sleep', label: 'Sleep' },
  { key: 'general', label: 'General' },
];

// ─── Dua Card ─────────────────────────────────────────────────────────────────
function DuaCard({ dua }: { dua: Dua }) {
  const colors = useColors();
  const [expanded, setExpanded] = useState(false);

  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setExpanded(!expanded);
      }}
      style={[
        styles.duaCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.duaCardHeader}>
        <View style={styles.duaCardHeaderLeft}>
          <Text style={[styles.duaTitle, { color: colors.foreground }]}>{dua.title}</Text>
          <Text style={[styles.duaSource, { color: colors.muted }]}>{dua.source}</Text>
        </View>
        <Text style={[styles.expandChevron, { color: colors.muted }]}>
          {expanded ? '▲' : '▼'}
        </Text>
      </View>

      {/* Arabic text always visible */}
      <Text style={[styles.duaArabic, { color: colors.foreground }]}>{dua.arabic}</Text>

      {expanded && (
        <>
          <View style={[styles.duaDivider, { backgroundColor: colors.border }]} />
          <Text style={[styles.duaTranslit, { color: colors.primary }]}>{dua.transliteration}</Text>
          <View style={[styles.duaDivider, { backgroundColor: colors.border }]} />
          <Text style={[styles.duaUrdu, { color: colors.foreground }]}>{dua.urdu}</Text>
          <View style={[styles.duaDivider, { backgroundColor: colors.border }]} />
          <Text style={[styles.duaEnglish, { color: colors.muted }]}>{dua.english}</Text>
        </>
      )}
    </Pressable>
  );
}

// ─── Duas Screen ──────────────────────────────────────────────────────────────
export default function DuasScreen() {
  const router = useRouter();
  const colors = useColors();
  const [activeCategory, setActiveCategory] = useState('all');
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  const filtered = activeCategory === 'all'
    ? DUAS
    : DUAS.filter((d) => d.category === activeCategory);

  return (
    <ScreenContainer>
      <View style={{ width: innerWidth, alignSelf: isTablet ? 'center' : undefined, flex: 1 }}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border, paddingHorizontal: hPad }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backText, { color: colors.primary, fontSize: fs(16) }]}>‹ Back</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground, fontSize: fs(16) }]}>Daily Duas</Text>
          <Text style={[styles.headerArabic, { color: colors.primary, fontSize: fs(13) }]}>أذكار يومية</Text>
        </View>
        <View style={{ width: 60 }} />
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.filterRow, { paddingHorizontal: hPad }]}
        style={[styles.filterBar, { borderBottomColor: colors.border }]}
      >
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.key}
            onPress={() => setActiveCategory(cat.key)}
            style={[
              styles.filterChip,
              {
                backgroundColor: activeCategory === cat.key ? colors.primary : colors.surface,
                borderColor: activeCategory === cat.key ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                { color: activeCategory === cat.key ? '#FFFFFF' : colors.muted },
              ]}
            >
              {cat.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Instruction */}
      <View style={[styles.instructionBanner, { backgroundColor: colors.primaryMuted, borderColor: colors.primary, marginHorizontal: hPad }]}>
        <Text style={[styles.instructionText, { color: colors.primary }]}>
          Tap any dua to expand and see transliteration, Urdu, and English translation.
        </Text>
      </View>

      {/* Duas List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <DuaCard dua={item} />}
        contentContainerStyle={[styles.list, { paddingHorizontal: hPad }]}
        showsVerticalScrollIndicator={false}
      />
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
  backBtn: {
    width: 60,
  },
  backText: {
    fontSize: 16,
    fontWeight: '500',
  },
  headerCenter: {
    alignItems: 'center',
    gap: 2,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  headerArabic: {
    fontSize: 13,
    fontWeight: '500',
  },
  filterBar: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexGrow: 0,
  },
  filterRow: {
    paddingVertical: 10,
    gap: 8,
  },
  filterChip: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '500',
  },
  instructionBanner: {
    marginTop: 12,
    marginBottom: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  instructionText: {
    fontSize: 12,
    lineHeight: 17,
  },
  list: {
    paddingVertical: 16,
    gap: 10,
    paddingBottom: 40,
  },
  duaCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    padding: 14,
    gap: 10,
    marginBottom: 2,
  },
  duaCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  duaCardHeaderLeft: {
    flex: 1,
    gap: 2,
  },
  duaTitle: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  duaSource: {
    fontSize: 11,
    fontWeight: '400',
  },
  expandChevron: {
    fontSize: 10,
    marginTop: 2,
    marginLeft: 8,
  },
  duaArabic: {
    fontSize: 20,
    lineHeight: 34,
    textAlign: 'right',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  duaDivider: {
    height: StyleSheet.hairlineWidth,
  },
  duaTranslit: {
    fontSize: 13,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  duaUrdu: {
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'right',
  },
  duaEnglish: {
    fontSize: 13,
    lineHeight: 20,
  },
});
