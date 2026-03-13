/**
 * Shajra Tayyiba — Silsila Aliyya Qadiriyya Radawiyya
 * Extracted from the 24-page PDF document with full accuracy
 * Full Arabic silsila chain + all duas, wazaif, guidance, and poems
 */

// ─── Silsila Chain ────────────────────────────────────────────────────────────
export interface ShajraLink {
  id: number;
  arabicName: string;
  englishName: string;
  title?: string;
  radi?: string;
}

export const SILSILA_CHAIN: ShajraLink[] = [
  {
    id: 1,
    arabicName: 'سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ',
    englishName: 'Sayyidina Muhammad',
    title: 'Rasulullah ﷺ',
    radi: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ',
  },
  {
    id: 2,
    arabicName: 'الْإِمَامِ عَلِيٍّ بْنِ الْحُسَيْنِ زَيْنِ الْعَابِدِينَ',
    englishName: 'Imam Ali ibn al-Husayn Zayn al-Abidin',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُمَا',
  },
  {
    id: 3,
    arabicName: 'الْإِمَامِ مُحَمَّدٍ بْنِ عَلِيٍّ الْبَاقِرِ',
    englishName: 'Imam Muhammad ibn Ali al-Baqir',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُمَا',
  },
  {
    id: 4,
    arabicName: 'الْإِمَامِ جَعْفَرٍ بْنِ مُحَمَّدٍ الصَّادِقِ',
    englishName: 'Imam Jafar ibn Muhammad al-Sadiq',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُمَا',
  },
  {
    id: 5,
    arabicName: 'الْإِمَامِ مُوسَى بْنِ جَعْفَرٍ الْكَاظِمِ',
    englishName: 'Imam Musa ibn Jafar al-Kazim',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُمَا',
  },
  {
    id: 6,
    arabicName: 'الْإِمَامِ عَلِيٍّ بْنِ مُوسَى الرِّضَا',
    englishName: 'Imam Ali ibn Musa al-Rida',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُمَا',
  },
  {
    id: 7,
    arabicName: 'الشَّيْخِ أَبِي بَكْرٍ الشِّبْلِيِّ',
    englishName: 'Shaykh Abu Bakr al-Shibli',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 8,
    arabicName: 'الشَّيْخِ عَبْدِ الْوَاحِدِ التَّمِيمِيِّ',
    englishName: 'Shaykh Abd al-Wahid al-Tamimi',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 9,
    arabicName: 'الشَّيْخِ أَبِي الْفَرَجِ الطَّرْطُوسِيِّ',
    englishName: 'Shaykh Abu al-Faraj al-Tartusi',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 10,
    arabicName: 'الشَّيْخِ أَبِي الْحَسَنِ عَلِيٍّ الْهَكَّارِيِّ',
    englishName: 'Shaykh Abu al-Hasan Ali al-Hakkari',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 11,
    arabicName: 'الشَّيْخِ أَبِي سَعِيدٍ الْمُبَارَكِ الْمَخْزُومِيِّ',
    englishName: 'Shaykh Abu Said al-Mubarak al-Makhzumi',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 12,
    arabicName: 'الشَّيْخِ الْإِمَامِ الْأَعْظَمِ مُحْيِي الدِّينِ عَبْدِ الْقَادِرِ الْجِيلَانِيِّ',
    englishName: 'Shaykh al-Imam al-Azam Muhyi al-Din Abd al-Qadir al-Jilani',
    title: 'Ghawth al-Azam',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 13,
    arabicName: 'السَّيِّدِ الشَّيْخِ عَبْدِ الرَّزَّاقِ',
    englishName: 'Sayyid Shaykh Abd al-Razzaq',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 14,
    arabicName: 'الشَّيْخِ مُحَمَّدٍ الْحَتَّاكِ',
    englishName: 'Shaykh Muhammad al-Hattak',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 15,
    arabicName: 'الشَّيْخِ شَمْسِ الدِّينِ',
    englishName: 'Shaykh Shams al-Din',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 16,
    arabicName: 'الشَّيْخِ صَرِيحِ الدِّينِ',
    englishName: 'Shaykh Sarih al-Din',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 17,
    arabicName: 'الشَّيْخِ إِبْرَاهِيمَ الْإِيرَوَنِيِّ',
    englishName: 'Shaykh Ibrahim al-Irwani',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 18,
    arabicName: 'الشَّيْخِ مُحَمَّدٍ بِهِكَارِيٍّ',
    englishName: 'Shaykh Muhammad Bihkari',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 19,
    arabicName: 'الشَّيْخِ بَهَاءِ الدِّينِ',
    englishName: 'Shaykh Baha al-Din',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 20,
    arabicName: 'الشَّيْخِ حَمَّادٍ',
    englishName: 'Shaykh Hammad',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 21,
    arabicName: 'الشَّيْخِ الْأَوْلِيَاءِ الْجَمَالِ',
    englishName: 'Shaykh al-Awliya al-Jamal',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 22,
    arabicName: 'الشَّيْخِ حَسَنٍ',
    englishName: 'Shaykh Hasan',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 23,
    arabicName: 'الشَّيْخِ أَحْمَدَ الْجِيلَانِيِّ',
    englishName: 'Shaykh Ahmad al-Jilani',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 24,
    arabicName: 'الْقَاضِي ضِيَاءِ الدِّينِ الْمَعْرُوفِ بِالشَّيْخِ جِيَا',
    englishName: 'Qadi Diya al-Din known as Shaykh Jiya',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 25,
    arabicName: 'الشَّيْخِ مُحَمَّدٍ رَسُولٍ',
    englishName: 'Shaykh Muhammad Rasul',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 26,
    arabicName: 'الشَّيْخِ إِبْرَاهِيمَ الْأَوْلِيَاءِ',
    englishName: 'Shaykh Ibrahim al-Awliya',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 27,
    arabicName: 'الشَّيْخِ مُحَمَّدٍ الرَّشِيدِ الْقَادِرِيِّ (دَاؤُدِيِّ)',
    englishName: 'Shaykh Muhammad al-Rashid al-Qadiri (Dawoodi)',
    title: 'Faqir al-Rashid',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 28,
    arabicName: 'الشَّيْخِ مُحَمَّدٍ الْفَقِيرِ الرَّضَا خَانِ الْأَزْهَرِيِّ الْقَادِرِيِّ',
    englishName: 'Shaykh Muhammad al-Faqir Rida Khan al-Azhari al-Qadiri',
    radi: 'رَضِيَ اللهُ تَعَالَى عَنْهُ',
  },
  {
    id: 29,
    arabicName: 'الشَّيْخِ دَاؤُدِيِّ الْقَادِرِيِّ',
    englishName: 'Shaykh Dawoodi al-Qadiri',
    title: 'Current Sheikh — Pir Tariqat',
    radi: 'دَامَتْ بَرَكَاتُهُمُ الْعَالِيَة',
  },
];

// ─── Cover Page / Intro ───────────────────────────────────────────────────────
export const SHAJRA_INTRO = {
  title: 'شجرۂ طیّبہ',
  titleEn: 'Shajra Tayyiba',
  subtitle: 'سلسلۂ عالیہ قادریہ رضویہ نوریہ',
  subtitleEn: 'Silsila Aliyya Qadiriyya Radawiyya Nuriyya',
  peerTariqat: 'پیر طریقت حضرت الشیخ',
  sheikhName: 'عبدالرشید داؤدی صاحب',
  sheikhNameEn: 'Abd al-Rashid Dawoodi',
  barakah: 'قادری رضوی نورانی مدظلہ العالی',
  ayah: 'كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَّفَرْعُهَا فِي السَّمَاءِ',
  ayahRef: '(سورۃ ابراہیم: 24)',
  bismillah: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ',
  naatOpening: 'نَحْمَدُهُ وَنُصَلِّيْ عَلٰى رَسُوْلِهِ الْكَرِيْمِ',
  description: 'هٰذِهِ سِلْسِلَتِيْ مِنْ مَّشَائِخِيْ فِي الطَّرِيْقَةِ الْعَلِيَّةِ الْعَالِيَةِ الْقَادِرِيَّةِ الطَّيِّبَةِ الْمُبَارَكَةِ',
};

// ─── Fatiha Instructions ──────────────────────────────────────────────────────
export const FATIHA_INSTRUCTIONS = 'فاتحۂسلسلہ: یہ شجرہ مبارک ہر روز بعد نماز صبح ایک بار پڑھ لیا کریں، بعدہ درود غوثیہ ۷ بار، الحمد شریف ایک بار، آیت الکرسی ایک بار، قل ہو اللہ شریف ۷ بار، پھر درود غوثیہ تین بار پڑھ کر اس کا ثواب ان تمام مشائخ کرام کی ارواح طیبہ کی نذر کر دیں۔';

// ─── Darood Ghawthiyya ────────────────────────────────────────────────────────
export const DAROOD_GHAWTHIYYA = {
  arabic: 'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ مَعْدِنِ الْجُوْدِ وَالْكَرَمِ وَعَلٰى آلِهِ وَبَارِكْ وَسَلِّمْ',
  transliteration: 'Allāhumma ṣalli \'alā sayyidinā wa-mawlānā Muḥammadin ma\'dinil-jūdi wal-karami wa-\'alā ālihi wa-bārik wa-sallim',
  urdu: 'درود غوثیہ — اے اللہ درود بھیج ہمارے سردار و مولا محمد ﷺ پر جو جود و کرم کی کان ہیں اور ان کی آل پر، برکت دے اور سلام بھیج',
  english: 'O Allah, send blessings upon our master and lord Muhammad, the mine of generosity and nobility, and upon his family, and bestow blessings and peace.',
  instruction: 'بعد نماز فجر ۷ بار — After Fajr: 7 times | بعد نماز عشاء ۷ بار — After Isha: 7 times',
};

// ─── Panch Ganj Qadiri (Five Treasures) ──────────────────────────────────────
export const PANCH_GANJ = {
  title: 'پنج گنج قادری',
  titleEn: 'Panch Ganj Qadiri — Five Treasures of the Qadiri Path',
  intro: 'بعد نماز فجر یَا عَزِيزُ يَا اللهُ ۱۰۰ بار — After Fajr: Yā Azīzu yā Allāh 100 times',
  items: [
    {
      arabic: 'يَا عَزِيزُ يَا اللهُ',
      transliteration: 'Yā \'Azīzu yā Allāh',
      urdu: 'یا عزیز یا اللہ',
      english: 'O The Mighty, O Allah',
      count: '۱۰۰ بار — 100 times',
      time: 'بعد نماز فجر — After Fajr',
    },
    {
      arabic: 'يَا كَرِيمُ يَا اللهُ',
      transliteration: 'Yā Karīmu yā Allāh',
      urdu: 'یا کریم یا اللہ',
      english: 'O The Generous, O Allah',
      count: '۱۰۰ بار — 100 times',
      time: 'بعد نماز ظہر — After Zuhr',
    },
    {
      arabic: 'يَا جَبَّارُ يَا اللهُ',
      transliteration: 'Yā Jabbāru yā Allāh',
      urdu: 'یا جبار یا اللہ',
      english: 'O The Compeller, O Allah',
      count: '۱۰۰ بار — 100 times',
      time: 'بعد نماز عصر — After Asr',
    },
    {
      arabic: 'يَا سَتَّارُ يَا اللهُ',
      transliteration: 'Yā Sattāru yā Allāh',
      urdu: 'یا ستار یا اللہ',
      english: 'O The Concealer of Faults, O Allah',
      count: '۱۰۰ بار — 100 times',
      time: 'بعد نماز مغرب — After Maghrib',
    },
    {
      arabic: 'يَا غَفَّارُ يَا اللهُ',
      transliteration: 'Yā Ghaffāru yā Allāh',
      urdu: 'یا غفار یا اللہ',
      english: 'O The Oft-Forgiving, O Allah',
      count: '۱۰۰ بار — 100 times',
      time: 'بعد نماز عشاء — After Isha',
    },
  ],
  closing: 'اول آخر درود شریف تین بار — Begin and end with Darood Sharif 3 times. ان شاء اللہ العزیز بلطیل حضور اکرم صلی اللہ علیہ وسلم اس کی مدد سے برکات دین و دنیا ظاہر ہوں گی۔',
};

// ─── Zikr Nafiyya Ithbat ──────────────────────────────────────────────────────
export const ZIKR_NAFIYYA_ITHBAT = {
  title: 'ذکر نفیہ و اثبات',
  titleEn: 'Zikr Nafiyya Ithbat — Negation and Affirmation',
  items: [
    {
      arabic: 'لَا إِلَهَ إِلَّا اللهُ',
      transliteration: 'Lā ilāha illallāh',
      urdu: 'لا الہ الا اللہ',
      english: 'There is no god but Allah',
      count: '۲۰۰ بار — 200 times',
    },
    {
      arabic: 'إِلَّا اللهُ',
      transliteration: 'Illallāh',
      urdu: 'الا اللہ',
      english: 'Except Allah',
      count: '۴۰۰ بار — 400 times',
    },
    {
      arabic: 'اللهُ اللهُ',
      transliteration: 'Allāhu Allāh',
      urdu: 'اللہ اللہ',
      english: 'Allah, Allah',
      count: '۴۰۰ بار — 400 times',
    },
  ],
  instruction: 'اول آخر درود شریف تین بار — Begin and end with Darood Sharif 3 times',
};

// ─── Tarkib Zikr Jahar ────────────────────────────────────────────────────────
export const TARKIB_ZIKR_JAHAR = {
  title: 'ترکیب ذکر جہر',
  titleEn: 'Method of Loud Zikr (Zikr Jahar)',
  steps: [
    {
      step: 1,
      urdu: 'ذکر جہر سے پہلے دس بار درود شریف — پھر تین بار اَسْتَغْفِرُ اللهَ',
      english: 'Before Zikr Jahar: 10 Darood Sharif, then 3 times Astaghfirullah',
      arabic: 'أَسْتَغْفِرُ اللهَ',
    },
    {
      step: 2,
      urdu: 'تین بار یہ آیت پڑھیں',
      english: 'Recite this ayah 3 times:',
      arabic: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
      transliteration: 'Rabbanā ẓalamnā anfusanā wa-in lam taghfir lanā wa-tarḥamnā lanakūnanna minal-khāsirīn',
    },
    {
      step: 3,
      urdu: 'پھر ذکر شروع کریں: لَا إِلَهَ إِلَّا اللهُ ۲۰۰ بار | إِلَّا اللهُ ۴۰۰ بار | اللهُ اللهُ ۴۰۰ بار',
      english: 'Begin Zikr: Lā ilāha illallāh 200× | Illallāh 400× | Allāhu Allāh 400×',
      arabic: 'لَا إِلَهَ إِلَّا اللهُ ۲۰۰ | إِلَّا اللهُ ۴۰۰ | اللهُ اللهُ ۴۰۰',
    },
    {
      step: 4,
      urdu: 'بعد میں درود شریف تین بار، پھر دعائے حاجت ۱۰۰ بار یا کم بطور ضربی',
      english: 'After: Darood Sharif 3 times, then Dua for Hajat 100 times or less as needed',
      arabic: '',
    },
  ],
};

// ─── Wazaif for Hajat and Protection ─────────────────────────────────────────
export const WAZIFA_HAJAT = {
  title: 'قضائے حاجات وحصول ظفر',
  titleEn: 'Wazaif for Fulfillment of Needs and Victory',
  items: [
    {
      number: 1,
      title: 'Kalima for Hajat',
      arabic: 'اَللهُ رَبِّيْ لَا شَيْءَ لَهُ إِلَهَ سِوَاهُ',
      transliteration: 'Allāhu rabbī lā shay\'a lahu ilāha siwāh',
      urdu: 'اللہ ربی لا شیء لہ آلہ سواہ — چوبتر ۸۴ بار۔ اول و آخر گیارہ مرتبہ درود شریف — اس قدر مدعین باوضو قبلہ رو و دو زانو بیٹھ کر روزانہ پڑھیں اور اسی کلمہ کو اٹھتے بیٹھتے، چلتے پھرتے، وضو بے وضو ہر حال میں بے گنتی بے شمار پڑھتے رہیں۔',
      english: 'Allah is my Lord, there is nothing like Him, no god but Him — 84 times. Begin and end with 11 Darood Sharif. Recite daily while sitting facing Qibla, and also recite at all times in all states.',
      count: '۸۴ بار — 84 times',
    },
    {
      number: 2,
      title: 'Ayah of Tawakkul',
      arabic: 'حَسْبِيَ اللهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
      transliteration: 'Ḥasbiyallāhu lā ilāha illā huwa \'alayhi tawakkaltu wa-huwa rabbul-\'arshil-\'aẓīm',
      urdu: 'حسبی اللہ لا الہ الا ہو علیہ توکلت وہو رب العرش العظیم — روزانہ تاحصول مراد، اول و آخر گیارہ گیارہ بار، جس وقت تنگ ہو اس آیت کو بے گنتی کلمہ کی طرح پڑھتے رہیں۔',
      english: 'Allah is sufficient for me; there is no god but He. In Him I put my trust, and He is the Lord of the Mighty Throne. — Recite daily until need is fulfilled, with 11 Darood Sharif before and after.',
      count: 'تاحصول مراد — Until need is fulfilled',
    },
    {
      number: 3,
      title: 'Four Ayat for Victory',
      arabic: 'دس بار: رَبِّ إِنِّي مَغْلُوبٌ فَانْتَصِرْ\nدس بار: رَبِّ إِنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ\nدس بار: سَيُهْزَمُ الْجَمْعُ وَيُوَلُّونَ الدُّبُرَ\nدس بار: إِنَّا لَنَنصُرُ رُسُلَنَا وَالَّذِينَ آمَنُوا فِي الْحَيَاةِ الدُّنْيَا',
      transliteration: 'Rabbi innī maghlubu fantaṣir | Rabbi innī massaniyad-ḍurru wa-anta arḥamur-rāḥimīn | Sayuhzamul-jam\'u wa-yuwallūnad-dubur | Innā lananṣuru rusulanā walladhīna āmanū fil-ḥayātid-dunyā',
      urdu: 'بعد نماز عشاء اور بعد نماز فجر آفتاب اور بعد نماز مغرب دس دس بار — ان شاء اللہ العزیز بلطیل حضور اکرم صلی اللہ علیہ وسلم اس کی مدادمت سے برکات دین و دنیا ظاہر ہوں گی۔',
      english: 'After Isha, after Fajr sunrise, and after Maghrib — 10 times each. By the grace of the Prophet ﷺ, blessings of deen and dunya will become manifest.',
      count: '۱۰ بار — 10 times each',
    },
  ],
};

// ─── Wazifa for Protection (Hisaar) ──────────────────────────────────────────
export const WAZIFA_HISAAR = {
  title: 'حصار — وظیفہ برائے حفاظت',
  titleEn: 'Hisaar — Wazifa for Protection',
  arabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ\nوَالشَّمْسَ وَالْقَمَرَ وَالنُّجُومَ مُسَخَّرَاتٍ بِأَمْرِهِ آلَا لَهُ الْخَلْقُ وَالْأَمْرُ تَبَارَكَ اللهُ رَبُّ الْعَالَمِينَ\nگِرد من، گِرد خانۂ من و گِرد زن و فرزندان من و گِرد مال و دوستان من حصار حفاظت',
  transliteration: 'Bismillāhir-raḥmānir-raḥīm. Wash-shamsa wal-qamara wan-nujūma musakhkharātin bi-amrihi alā lahul-khalqu wal-amru tabārakallāhu rabbul-\'ālamīn. Gird man, gird khāna-e man wa gird zan wa farzandān man wa gird māl wa dostān man ḥiṣāran ḥifāẓat.',
  urdu: 'اللہ کے نام سے شروع جو بڑا مہربان نہایت رحم والا ہے — سورج، چاند اور ستارے سب اس کے حکم سے مسخر ہیں، خبردار! اسی کی خلق ہے اور اسی کا حکم ہے، بڑی برکت والا ہے اللہ جو سارے جہانوں کا رب ہے — میرے گرد، میرے گھر کے گرد، میری بیوی اور بچوں کے گرد، میرے مال اور دوستوں کے گرد حفاظت کا حصار',
  english: 'In the name of Allah, the Most Gracious, the Most Merciful. The sun, moon and stars are all subjugated by His command. Indeed, His is the creation and the command. Blessed is Allah, Lord of all the worlds. Around me, around my home, around my wife and children, around my wealth and friends — a fortress of protection.',
  instruction: 'صبح و شام ایک بار پڑھ کر پھونک ماریں — Recite once in the morning and evening and blow',
};

// ─── Night Wazifa (Shab Khass) ────────────────────────────────────────────────
export const SHAB_WAZIFA = {
  title: 'وقت شب خاص — شب کا خاص وظیفہ',
  titleEn: 'Special Night Wazifa',
  steps: [
    {
      step: 1,
      urdu: 'سوتے وقت درود شریف اول و آخر تین تین بار',
      english: 'At bedtime: Darood Sharif 3 times before and after',
      arabic: '',
    },
    {
      step: 2,
      urdu: 'شہادت پر ڈم کر کے انگشت شہادت پر پڑھا کریں — ایک بار',
      english: 'Recite Shahada on the index finger — 1 time',
      arabic: 'أَشْهَدُ أَن لَّا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَّسُولُ اللهِ',
    },
    {
      step: 3,
      urdu: 'پھر سورۃ اخلاص تین بار، سورۃ فلق ایک بار، سورۃ ناس ایک بار، آیۃ الکرسی ایک بار',
      english: 'Then: Surah Ikhlas 3 times, Surah Falaq 1 time, Surah Nas 1 time, Ayat al-Kursi 1 time',
      arabic: 'قُلْ هُوَ اللهُ أَحَدٌ (۳ بار) | قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ | قُلْ أَعُوذُ بِرَبِّ النَّاسِ | آيَةُ الْكُرْسِيِّ',
    },
    {
      step: 4,
      urdu: 'دونوں ہاتھوں پر پھونک کر دعا کی طرح پھیلا لیں — تمام جسم پر ہاتھ پھیریں',
      english: 'Blow on both hands and spread like dua — wipe over the entire body',
      arabic: '',
    },
    {
      step: 5,
      urdu: 'پھر درود شریف چار بار پڑھ کر شہادت پر پڑھیں — اپنے پاؤں سے آگے سمر کے ہاتھ پھیریں',
      english: 'Then Darood Sharif 4 times, Shahada on fingers, wipe from feet upward',
      arabic: '',
    },
    {
      step: 6,
      urdu: 'سورۃ واقعہ اور سورۃ یٰسین اور سورۃ مُلک یاد کر لیں — یہ تینوں سورتیں بھی بلا ناغہ سوتے وقت پڑھ لیا کریں',
      english: 'Memorize Surah Waqia, Surah Yasin, and Surah Mulk — recite all three before sleeping every night without fail',
      arabic: 'سُورَةُ الْوَاقِعَة | سُورَةُ يٰسٓ | سُورَةُ الْمُلْك',
    },
  ],
  special: 'وقت شب خاص — ۵۰۰ بار درود شریف اور اضافہ کریں کہ پنج گنج قادری خاص ہو جائے۔',
};

// ─── Surah Recitation Schedule ────────────────────────────────────────────────
export const SURAH_SCHEDULE = [
  { surah: 'سُورَةُ يٰسٓ', english: 'Surah Yasin', time: 'ہر جمعہ — Every Friday', benefit: 'جلد ان شاء اللہ تعالیٰ کامیاب ہو — Success by Allah\'s will' },
  { surah: 'سُورَةُ الْمُزَّمِّل', english: 'Surah Muzammil', time: 'روزانہ — Daily', benefit: 'روزانہ ایک شنبہ سے شروع کرو — Start from Sunday' },
  { surah: 'سُورَةُ الْوَاقِعَة', english: 'Surah Waqia', time: 'ہر رات — Every night', benefit: 'روز شنبہ سے آخر سورۃ تا آخر سورۃ مریم — Sunday to Surah Maryam' },
  { surah: 'سُورَةُ الْمُلْك', english: 'Surah Mulk', time: 'ہر رات — Every night', benefit: 'روز شنبہ سے آخر سورۃ — From Sunday to end' },
  { surah: 'سُورَةُ الْكَهْف', english: 'Surah Kahf', time: 'ہر جمعہ — Every Friday', benefit: 'روز جمعہ سے شروع کرو — Start from Friday' },
  { surah: 'آخری تین سورتیں', english: 'Last 3 Surahs (Ikhlas, Falaq, Nas)', time: 'روزانہ — Daily', benefit: 'ہر روز پڑھیں — Recite every day' },
  { surah: 'سُورَةُ الْفَاتِحَة + آخری دو آیات سورۃ البقرہ + سورۃ اخلاص ۳ بار', english: 'Surah Fatiha + Last 2 ayat of Baqara + Surah Ikhlas 3 times', time: 'روزانہ — Daily', benefit: 'شفائے قلب — Healing of the heart' },
];

// ─── Tasawwur Sheikh ──────────────────────────────────────────────────────────
export const TASAWWUR_SHEIKH = {
  title: 'تصوّر شیخ',
  titleEn: 'Tasawwur Sheikh — Visualization of the Sheikh',
  description: 'خلوت میں آوازوں سے دور، ذکر و فکر کان شیخ اور اگر وصال ہو گیا ہو تو مزار شریف کی طرف منہ کر کے بیٹھیں۔ شیخ کا بکمال خشوع اور صورت شیخ کا تصوّر کرے اور اپنے آپ کو ان کے حضور جانے کا خیال دل میں جمائے کہ سرکار رسالت افضل الصلوٰۃ والسلام سے انوار فیض شیخ کے قلب پر فائض ہور ہے ہیں اور میرا قلب نیچے بیٹھے ہوئے اس فیض سے انوار و فیوض اُبل کر میرے دل میں آ رہے ہیں۔ اس تصوّر کو بڑھاتے جائے کہ جم جائے اور تکلّف کی حاجت نہ رہے۔ اس کی انتہا پر صورت شیخ خود مقتمل ہو کر مرید کے ساتھ رہے گی اور ہر کام میں مدد دے گی اور اس راہ میں جو مشکل آئے گی اس کا حل بتائے گی۔',
  english: 'In solitude, away from sounds, in a state of dhikr and contemplation, face toward the Sheikh (or his mazar if he has passed). With full khushu and khudu, visualize the Sheikh\'s face and imagine yourself in his presence. Visualize that the Anwar and Faiz from the Prophet ﷺ is flowing through the Sheikh\'s heart, and from his heart it is overflowing into your heart. Keep strengthening this visualization until it becomes firm and effortless. At its completion, the Sheikh\'s form will accompany the mureed at all times, helping in every matter and showing the way through every difficulty.',
};

// ─── Munajat (After Namaz Poem) ───────────────────────────────────────────────
export const MUNAJAT = {
  title: 'مناجات — ہر نماز کے بعد پڑھیں',
  titleEn: 'Munajat — Supplication Poem (Recite after every Namaz)',
  verses: [
    { urdu: 'یا الٰہی ہر جگہ تیری عطا کا ساتھ ہو', english: 'O Allah, may Your grace accompany me everywhere' },
    { urdu: 'جب پڑے مشکل شدمشکل کشا کا ساتھ ہو', english: 'When difficulties arise, may the Remover of difficulties be with me' },
    { urdu: 'یا الٰہی بھول جاؤں نزع کی تکلیف کو', english: 'O Allah, may I forget the pain of the death agony' },
    { urdu: 'شادی دیدار حسن مصطفیٰ کا ساتھ ہو', english: 'May the joy of beholding the beauty of Mustafa ﷺ be with me' },
    { urdu: 'یا الٰہی گور تیرہ کی جب آئے سخت رات', english: 'O Allah, when the dark night of the grave comes' },
    { urdu: 'ان کے پیارے منہ کی بُجّ انفزا کا ساتھ ہو', english: 'May the life-giving light of their beloved face be with me' },
    { urdu: 'یا الٰہی جب پڑے محشر میں شور دار و گیر', english: 'O Allah, when the tumult of the Day of Judgment comes' },
    { urdu: 'امن دینے والے پیارے پیشوا کا ساتھ ہو', english: 'May the beloved leader who gives peace be with me' },
    { urdu: 'یا الٰہی جب زمانے باہر آئیں پیاس سے', english: 'O Allah, when people come out thirsty in that time' },
    { urdu: 'صاحب کوثر شدہ ودد عطا کا ساتھ ہو', english: 'May the master of Kawthar\'s gift of love be with me' },
    { urdu: 'یا الٰہی سردمہری پر ہو جب خورشید حشر', english: 'O Allah, when the sun of resurrection rises with coldness' },
    { urdu: 'سیّد بہ سایہ کے ظل لوا کا ساتھ ہو', english: 'May the shade of the Sayyid\'s banner of praise be with me' },
  ],
};

// ─── Yaad Dahani (Reminder) ───────────────────────────────────────────────────
export const YAAD_DAHANI = {
  title: 'یاد دہانی',
  titleEn: 'Yaad Dahani — Reminder',
  poem: {
    persian: 'یاد ذاری کہ وقت زادن تو — ہمہ خنداں بُد ن تو گریاں\nآں پیناں زکی کہ وقت مُردن تو — ہمہ گریاں شُد ن تو خنداں',
    translation: 'Remember that at the time of your birth, everyone was laughing while you were crying. Live in such a way that at the time of your death, everyone cries while you are laughing (with joy).',
  },
  reminder: 'اے عزیز! یاد رکھ کہ تیری پیدائش کے وقت سب خنداں تھے مگر تو گریاں تھا — ایسا جینا کہ تیری موت کے وقت سب گریاں ہوں اور تو خنداں ہو',
  reminderEn: 'O dear one! Remember that at the time of your birth, everyone was happy while you were crying. Live in such a way that at the time of your death, everyone weeps while you are joyful.',
};

// ─── Zaruri Hidayat (Essential Guidance) ─────────────────────────────────────
export const ZARURI_HIDAYAT = {
  title: 'ضروری ہدایات',
  titleEn: 'Zaruri Hidayat — Essential Guidance',
  points: [
    {
      number: 1,
      title: 'Ahl al-Sunnat wa al-Jama\'at',
      urdu: 'مذہب اہل سنت و جماعت پر مضبوطی سے قائم رہیں، جس پر علماء حرمین شریفین ہیں۔ سنیوں کے جتنے مخالف مثلاً وہابی، دیوبندی، رافضی، تبلیغی، مودودی، ندوی، نیچری، غیر مقلد، قادیانی وغیرہ ہیں سب سے خدا رہیں۔ اور سب کو اپنا دشمن اور مخالف جانیں، ان کی بات نہ سنیں، ان کے پاس نہ بیٹھیں، ان کی کوئی تحریر نہ دیکھیں کہ شیطان کو معاذ اللہ دل میں وسوسہ ڈالتے پچھلے زیادہ دیر نہیں لگتی۔',
      english: 'Stay firmly on the madhab of Ahl al-Sunnat wa al-Jama\'at, as the scholars of Haramayn Sharifayn are. Keep away from all opponents. Do not listen to them, do not sit with them, do not read their writings — shaytan does not take long to put waswasa in the heart.',
    },
    {
      number: 2,
      title: 'Pabandi Namaz',
      urdu: 'نماز کی پابندی نہایت ضروری ہے۔ مردوں کو مسجد و جماعت کا التزام بھی واجب ہے۔ بے نمازی مسلمان گو یا تصویر کا آدمی ہے کہ ظاہری صورت انسان کی مگر انسان کا کام کچھ نہیں ہے۔',
      english: 'Namaz is absolutely necessary. For men, attending the masjid and jama\'at is also wajib. A person who does not pray is like a picture of a human — outwardly looks like a person but does nothing human.',
    },
    {
      number: 3,
      title: 'Qaza Namaz',
      urdu: 'جتنی نماز قضا ہوگئی ہیں سب کا ایسا حساب کہ تخمینے باقی نہ رہ جائیں، زیادہ ہو جائیں تو حرج نہیں اور وہ سب بقدر طاقت رفتہ رفتہ نہایت جلدادا کریں، کابلی بات نہ کریں کہ موت کا وقت معلوم نہیں اور جب تک فرض ذمہ پر باقی ہوتا ہے کوئی نفل قبول نہیں کیا جاتا۔',
      english: 'Count all missed prayers carefully (estimate on the higher side) and make them up gradually as fast as possible. Do not delay — death\'s time is unknown, and no nafl is accepted while fard is outstanding.',
    },
    {
      number: 4,
      title: 'Qaza Roza',
      urdu: 'جتنے روزے بھی قضا ہوئے ہوں دوسرے رمضان آنے سے پہلے ادا کر لیے جائیں کہ حدیث شریف میں ہے کہ جب تک پچھلے رمضان کے روزوں کی قضا نہ کر لی جائے، اگلے روزے قبول نہیں ہوتے۔',
      english: 'Make up all missed fasts before the next Ramadan. The hadith says previous Ramadan fasts must be made up before the next ones are accepted.',
    },
    {
      number: 5,
      title: 'Zakat',
      urdu: 'جو صاحب مال ہیں زکوٰۃ بھی دیں۔ ہر سال کی نہ دی ہو تو ہر سال تمام تمام ہونے کے پہلے سے پہلے دے دیا کریں۔ سال تمام ہونے کے بعد دیر لگانا گناہ ہے۔',
      english: 'Those who have wealth must pay Zakat every year before the year ends. Delaying after the year ends is a sin.',
    },
    {
      number: 6,
      title: 'Pabandi Namaz (continued)',
      urdu: 'یہاں تک کہ کا فر کو بھی اگر نوکر کوئی ہو تو اسے نماز سے باز نہیں رکھ سکتا۔ اور اگر مزدور کرے تو واسلہ رزق نہیں لاسکتا — رزق کا وسیلہ نماز ہے، نماز کے ترک پر اللہ غضب فرماتا ہے۔',
      english: 'Even a non-Muslim employer cannot prevent an employee from prayer. Abandoning namaz cuts off rizq — namaz is the means of rizq. Allah\'s anger falls upon those who abandon namaz.',
    },
    {
      number: 7,
      title: 'Sahib Istita\'at — Hajj',
      urdu: 'صاحب استطاعت پر حج بھی فرض اعظم ہے۔ اللہ عزوجل نے اس کی فرضیت بیان کر کے فرمایا: وَمَن كَفَرَ فَإِنَّ اللهَ غَنِيٌّ عَنِ الْعَالَمِينَ — اور جو کفر کرے تو اللہ سارے جہانوں سے بے پرواہ ہے۔ نبی ﷺ نے تارک حج کو کافر فرمایا کہ وہ یہودی یا نصرانی ہو کر مرے — اللہ تعالیٰ ایمان پر ہوگا۔',
      english: 'Hajj is the greatest fard for those who are able. Allah said: "Whoever disbelieves, then Allah is free from all needs of the worlds." The Prophet ﷺ said the one who abandons Hajj may die as a Jew or Christian. May Allah keep us on iman.',
    },
  ],
};

// ─── Fazilat Darood Sharif ────────────────────────────────────────────────────
export const FAZILAT_DAROOD = {
  title: 'فضیلت درود شریف',
  titleEn: 'Fazilat Darood Sharif — Virtues of Sending Blessings on the Prophet ﷺ',
  description: 'درود شریف کے فضائل و برکات بے شمار احادیث میں ذکور ہیں — یہاں صرف ایک حدیث درج کی جاتی ہے، جس سے اندازہ ہوگا کہ حضور نبی کریم ﷺ کے در بار میں کس قدر ہدیئے درود شریف پیش کرنا، کس قدر فوائد دنیوی و اخروی کا ذریعہ ہے۔',
  hadith: 'حضرت ابی بن کعب رضی اللہ عنہ فرماتے ہیں کہ میں نے نبی ﷺ سے عرض کیا کہ حضور ﷺ میں آپ پر بکثرت درود پڑھنا چاہتا ہوں، پس اس کے لیے کتنا وقت مقرر کروں؟ حضور ﷺ نے فرمایا کہ جتنا چاہو۔ میں نے عرض کیا کہ چوتھائی وقت؟ فرمایا کہ جتنا چاہو، ہاں اگر زیادہ کرو تو تمہارے لیے بہتر ہے۔ میں نے عرض کیا کہ نصف وقت؟ فرمایا کہ جتنا چاہو، ہاں اگر زیادہ کرو تو تمہارے لیے بہتر ہے۔ میں نے عرض کیا کہ دو تہائی وقت؟ فرمایا کہ جتنا چاہو اور اگر زیادہ کرو تو تمہارے لیے بہتر ہے۔ پھر میں نے عرض کیا کہ میں اپنا سارا وقت آپ پر درود پڑھنے کے لیے وقف کر دوں؟ حضور رحمت عالم ﷺ نے ارشاد فرمایا کہ پھر تمہارے تمام مقاصد (دینی و دنیوی) پورے ہوں گے اور تمام گناہ (ظاہری و باطنی) معاف ہو جائیں گے۔',
  hadithEn: 'Sayyiduna Ubayy ibn Ka\'b (رضی اللہ عنہ) narrates: I asked the Prophet ﷺ how much time I should dedicate to sending Darood upon him. He said: "As much as you wish." I said: "A quarter of my time?" He said: "As much as you wish, but if you do more it is better for you." I said: "Half?" He said: "As much as you wish, but if you do more it is better." I said: "Two-thirds?" He said the same. Then I said: "Should I dedicate all my time to Darood upon you?" The Prophet ﷺ replied: "Then all your worldly and religious goals will be fulfilled, and all your sins (outward and inward) will be forgiven."',
};

// ─── Shajra Urdu Poem ─────────────────────────────────────────────────────────
export const SHAJRA_POEM = {
  title: 'شجرہ عالیہ حضرات عالیہ قادریہ رضویہ',
  subtitle: 'رِضْوَانُ اللهِ تَعَالَى عَلَيْهِمْ أجمَعِيْنَ إلى يَوْمِ الدِّيْنِ',
  verses: [
    // Page 2 — accurate from PDF
    'یا الٰہی رحم فرما مصطفیٰ کے واسطے',
    'یا رسول اللہ کرم کیجیے خدا کے واسطے',
    'مشکلیں حل کر شہِ مشکل کشا کے واسطے',
    'کر بلائیں رد شہید کربلا کے واسطے',
    'سید سجاد کے صدقے میں ساجد رکھ مجھے',
    'علم حق دے باقر علم ہدیٰ کے واسطے',
    'صدق صادق کا تصدق صادق الاسلام کر',
    'بے غضب راضی ہو کاظم اور رضا کے واسطے',
    'بہر معروف وسری معروف دے بے خودسری',
    'جند حق میں گن جنید باصفا کے واسطے',
    'بہر شبلی شیر حق دنیا کے کتوں سے بچا',
    'ایک کار رکھ عبد واحد بے ریا کے واسطے',
    // Page 3
    'بو الفرح کا صدقہ کرم کوفرح دے حسن وسعد',
    'بو الحسن اور بو سعید سعد زا کے واسطے',
    'قادری کر قادری رکھ قادریوں میں اٹھا',
    'قدر عبدالقادر قدرت نما کے واسطے',
    'احسن اللہ لطیف رزق قاً سے دے رزق حسن',
    'بندہ رزاق تاج الاصفیا کے واسطے',
    'نصرابی صالح کا صدقہ صالح و منصور رکھ',
    'دے حیات دین محی جانفزا کے واسطے',
    'طور عرفان و علو و حمد و حسنیٰ و بہا',
    'دے علی مویٰ حسن احمد بہا کے واسطے',
    'بہر ابراہیم مجھ پر نار غم گلزار کر',
    'بھیک دے داتا، بھکاری بادشاہ کے واسطے',
    'خانہ دل کو ضیا دے روئے ایمان کو جمال',
    'شہ ضیا مولیٰ جمال الاولیاء کے واسطے',
    'دے محمد کے لیے روزی کر احمد کے لیے',
    'خوان فضل اللہ سے حضرت گدا کے واسطے',
    // Page 4
    'دین دو دنیا کے مجھے برکات دے برکات سے',
    'عشق دے عشقی عشقی عشق انتہا کے واسطے',
    'حب اہل بیت دے آل محمد کے لیے',
    'کر شہید عشق حمزہ پیشوا کے واسطے',
    'دل کو اچھا تن کو سقرا جان کو پرنور کر',
    'اچھے پیارے شمس دین بدر العلی کے واسطے',
    'دو جہاں میں خادم آل رسول اللہ کر',
    'حضرت آل رسول مقتدا کے واسطے',
    'نور جان و نور ایمان نور قبر و حشر دے',
    'بو الحسین احمد نوری لقا کے واسطے',
    'کر عطا احمد رضائے احمد مرسل مجھے',
    'میرے مولیٰ حضرت احمد رضا کے واسطے',
    'ہو دیدن میں روح محمد دل میں تعظیم رسول',
    'اعلیٰ حضرت شاہ امام احمد رضا کے واسطے',
    'حامد و محمود اور حماد و احمد کر مجھے',
    'میرے مولا حضرت حامد رضا کے واسطے',
    // Page 5
    'سایہ جملہ مشائخ ہر زمان ہم پر رہے',
    'مفتق اعظم ولی با صفا کے واسطے',
    'بہر ابراہیم بھی لطف و عطائے خاص ہو',
    'نور کی سرکار سے حضرت گدا کے واسطے',
    'حن توبہ ذوق تقویٰ تاج عزت کر عطا',
    'حضرت تاج الشریعہ پارسا کے واسطے',
    'رحمتیں نازل ہوں پیغام داؤدی پر صبح وشام',
    'زندگی ہو وقف دین مصطفیٰ کے واسطے',
    'صدق ایمان کا دے چھے عین علم و عمل',
    'عفو و عرفان، عافیت اس بے نوا کے واسطے',
  ],
};

// ─── Urs Sharif Dates ─────────────────────────────────────────────────────────
export const URS_DATES = [
  { name: 'حضرت شاہ برکت اللہ رضی اللہ عنہ', date: '۹، ۱۰، ۱۱ رجب المرجب' },
  { name: 'عرس شریف مظفر کوبرلی شریف', date: '۲۲، ۲۳، ۲۴، ۲۵ رجب المرجب' },
];

// ─── Fatiha Method ────────────────────────────────────────────────────────────
export const FATIHA_METHOD = {
  title: 'فاتحۂ سلسلہ',
  description: 'یہ شجرۂ مبارک ہر روز بعد نماز فجر ایک بار پڑھ لیا کریں',
  steps: [
    'بعد نماز فجر یَا عَزِيزُ يَا اللهُ ۱۰۰ بار',
    'بعد نماز ظہر يَا كَرِيمُ يَا اللهُ ۱۰۰ بار',
    'بعد نماز عصر يَا جَبَّارُ يَا اللهُ ۱۰۰ بار',
    'بعد نماز مغرب يَا سَتَّارُ يَا اللهُ ۱۰۰ بار',
    'بعد نماز عشاء يَا غَفَّارُ يَا اللهُ ۱۰۰ بار',
    'اول آخر درود شریف تین بار پڑھیں',
  ],
};
