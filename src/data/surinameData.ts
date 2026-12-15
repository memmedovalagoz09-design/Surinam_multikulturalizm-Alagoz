import type { ArtifactMeta, BibliographyEntry } from '../types/artifacts';

export const ASSET_IMAGES = {
  atlas: '/src/assets/images/suriname_multicultural_atlas_1797339180939.jpg',
  mosqueSynagogue: '/src/assets/images/paramaribo_mosque_synagogue_1797339180913.jpg',
  cathedral: '/src/assets/images/suriname_cathedral_wood_1797339182514.jpg',
  aryaDewaker: '/src/assets/images/arya_dewaker_temple_commons.jpg',
  cuisine: '/src/assets/images/suriname_cuisine_roti_pom_1797339181567.jpg',
  festivals: '/src/assets/images/suriname_festival_heritage_1797339182729.jpg',
  crafts: '/src/assets/images/suriname_cultural_crafts_1797339183170.jpg',
} as const;

export const ARTIFACT_METAS: ArtifactMeta[] = [
  {
    id: 'letter',
    order: 1,
    code: '01',
    titleAz: 'Surinamdan gələn məktub',
    subtitleAz: 'Surinamın öz dilindən giriş məktubu',
    materialLabelAz: 'Möhürlü köhnə kağız zərf',
    accentHex: '#8b2635',
    openSound: 'envelope',
  },
  {
    id: 'atlas',
    order: 2,
    code: '02',
    titleAz: 'Multikultural Xəritə',
    subtitleAz: 'Coğrafi bölgələr, çaylar və demoqrafik mənzərə',
    materialLabelAz: 'Qatlanan illüstrasiyalı atlas',
    accentHex: '#2f5d42',
    openSound: 'map',
  },
  {
    id: 'identity_cards',
    order: 3,
    code: '03',
    titleAz: 'Etnik Kimlik Kartları',
    subtitleAz: 'Səkkiz əsas icmanın tarixi və mədəni profili',
    materialLabelAz: '8 ədəd ikitərəfli kolleksiya kartı',
    accentHex: '#b8862d',
    openSound: 'card',
  },
  {
    id: 'migration_map',
    order: 4,
    code: '04',
    titleAz: 'Tarixi Miqrasiya Xəritəsi',
    subtitleAz: 'Məcburi köç, müqaviləli əmək və müstəqillik xronologiyası',
    materialLabelAz: 'Lentli əntiq perqament xəritə',
    accentHex: '#6c492c',
    openSound: 'ribbon',
  },
  {
    id: 'language_book',
    order: 5,
    code: '05',
    titleAz: 'Mini Dil Kitabçası',
    subtitleAz: 'Çoxdillilik, rəsmi dil və Sranan Tonqo körpüsü',
    materialLabelAz: 'Qızılı naxışlı sərt cildli kitabça',
    accentHex: '#1f4e3d',
    openSound: 'book',
  },
  {
    id: 'postcards',
    order: 6,
    code: '06',
    titleAz: 'Dini Abidələrin Açıqcaları',
    subtitleAz: 'Keyzerstraat məhəlləsi və konfessional birgəyaşayış',
    materialLabelAz: 'Lentlə bağlanmış foto-açıqcalar',
    accentHex: '#7b342b',
    openSound: 'postcard',
  },
  {
    id: 'festivals',
    order: 7,
    code: '07',
    titleAz: 'Festival Dəvətnamələri',
    subtitleAz: 'Phagwa, Keti Koti, Diwali, Ramazan və mədəni təqvim',
    materialLabelAz: 'Rəngli tədbir biletləri toplusu',
    accentHex: '#c06c28',
    openSound: 'festival',
  },
  {
    id: 'recipes',
    order: 8,
    code: '08',
    titleAz: 'Milli Mətbəx Resept Kartları',
    subtitleAz: 'Roti, Pom, Saoto və kulinariya sintezinin tarixi',
    materialLabelAz: 'Taxta qutuda resept kartları',
    accentHex: '#8d4b27',
    openSound: 'recipe',
  },
  {
    id: 'currency',
    order: 9,
    code: '09',
    titleAz: 'Surinam Dolları',
    subtitleAz: 'Milli rəmzlər və suvenir əskinas təhlili',
    materialLabelAz: 'Suvenir əskinas və sikkə dəsti',
    accentHex: '#a57c2d',
    openSound: 'banknote',
  },
  {
    id: 'dossier',
    order: 10,
    code: '10',
    titleAz: 'Məxfi Dosye',
    subtitleAz: 'Multikulturalizmin görünməyən tərəfi və tənqidi təhlil',
    materialLabelAz: 'Möhürlü tədqiqat qovluğu',
    accentHex: '#7d1f28',
    openSound: 'folder',
  },
];

// ARTIFACT 01 — SURİNAMDAN GƏLƏN MƏKTUB
export const LETTER_CONTENT = {
  fromAddress: 'Kerkplein 1, Paramaribo, Surinam Respublikası',
  toAddress: 'Multikulturalizm Auditoriyası · Mingəçevir, Azərbaycan',
  postmarkDate: '25 Noyabr · Poçt Şöbəsi Paramaribo',
  stampLabel: 'SURINAME · POSTAGE 175c',
  openingSalutation: 'Salam, mən Surinamam.',
  paragraphs: [
    'Salam, mən Surinamam. Cənubi Amerikanın şimalında yerləşən kiçik bir ölkəyəm. Lakin mənim sərhədlərim daxilində dünyanın müxtəlif guşələrindən gəlmiş insanların hekayələri yaşayır. Şimal sahillərimi Atlantik okeanının dalğaları yuyur, qərbdə Qayana, şərqdə Fransız Qvianası, cənubda isə nəhəng Braziliya ilə sərhədlənirəm. 163 820 kvadrat kilometrlik ərazimlə Cənubi Amerikanın ən kiçik suveren dövləti olsam da, səthimin 90 faizindən çoxunu örtən Amazon tropik meşələri məni dünyanın nadir ekoloji xəzinələrindən birinə çevirir.',
    'Paytaxtım Paramaribo Surinam çayının mənsəbində yerləşir. Onun XVIII–XIX əsrlərə aid ağac memarlığına malik tarixi mərkəzi 2002-ci ildən UNESCO-nun Dünya İrsi Siyahısındadır. Küçələrimdə gəzsəniz, eyni məhəllədə taxta kilsə zənginin, məscid azanının, sinaqoq duasının, hindu məbədi nəğməsinin və Sranan Tonqo dilindəki səmimi söhbətlərin bir-birinə qarışdığını eşidərsiniz.',
    'Tarixim həm dözüm, həm də qarşılaşma tarixidir. Avropalı müstəmləkəçilər gəlməzdən əsrlər əvvəl bu torpaqlarda Lokono, Kari’na, Trio və Wayana kimi yerli xalqlar yaşayırdı. XVII əsrdən etibarən plantasiya iqtisadiyyatı quran Niderland hakimiyyəti Afrikadan yüz minlərlə insanı məcburi əməyə gətirdi; azadlıq uğrunda meşələrə çəkilən insanlar isə müstəqil Maron icmalarını yaratdılar. 1863-cü ildə köləliyin ləğvindən sonra plantasiyalarda işçi qüvvəsi çatışmazlığını doldurmaq üçün Çindən, Britaniya Hindistanından və Niderland Şərqi Hindistanından (Yava adasından) on minlərlə müqaviləli işçi gətirildi.',
    '25 noyabr 1975-ci ildə Niderland Krallığından müstəqillik qazanaraq suveren Surinam Respublikası oldum. 2012-ci ilin rəsmi siyahıyaalmasına əsasən əhalim 541 638 nəfər təşkil edirdi; Dünya Bankı və BMT-nin 2023–2024-cü il qiymətləndirmələrinə görə isə təxminən 623–634 min nəfər vətəndaşım var. Bu əhalinin tərkibində hindustanlılar, maronlar, kreollar, yavalılar, qarışıq mənşəli vətəndaşlar, yerli xalqlar, çin və avropa mənşəli icmalar yan-yana yaşayır.',
    'Multikulturalizm mənim üçün sadəcə rəsmi şüar deyil — gündəlik həyatımın nəfəsidir. Lakin bu qutunu açarkən yalnız bayram rənglərimi deyil, həm də dil siyasətindəki maneələri, daxili bölgələrin torpaq hüquqları uğrunda mübarizəsini və sosial bərabərsizlikləri də görəcəksiniz. Çünki bir ölkəni həqiqətən tanımaq onun həm nailiyyətlərini, həm də həll olunmamış suallarını obyektiv görməklə başlayır.',
  ],
  closingSignature: 'Ehtiramla, Paramaribo sahillərindən — Surinam',
  sources: [
    'Algemeen Bureau voor de Statistiek (ABS Suriname), 8-ci Ümumi Əhali və Mənzil Siyahıyaalması (2012).',
    'World Bank & UN Population Division, Surinam əhalisi və meşə örtüyü göstəriciləri (2023–2024).',
    'UNESCO World Heritage Centre, Historic Inner City of Paramaribo (2002).',
  ],
};

// ARTIFACT 02 — MULTİKULTURAL XƏRİTƏ
export interface MapMarker {
  id: string;
  nameAz: string;
  xPct: number;
  yPct: number;
  type: 'city' | 'river' | 'region';
  shortNoteAz: string;
  detailAz: string;
}

export const ATLAS_CONTENT = {
  titleAz: 'Surinamın Coğrafi və Demoqrafik Atlası',
  subtitleAz: 'Təsdiqlənmiş coğrafi məlumatlar ilə etnik-mədəni icmaların ümumi demoqrafik konteksti',
  mapDisclaimerAz:
    'Elmi qeyd: Surinamda qəti, rəsmi "etnik sərhədlər" mövcud deyil. Aşağıdakı xəritə yalnız təsdiqlənmiş şəhərləri, çayları və coğrafi zonaları göstərir; demoqrafik göstəricilər isə ayrıca 2012-ci il ABS rəsmi siyahıyaalması və 2023–2024 BMT/Dünya Bankı qiymətləndirmələri əsasında təqdim olunur.',
  markers: [
    {
      id: 'paramaribo',
      nameAz: 'Paramaribo (Paytaxt)',
      xPct: 58,
      yPct: 19,
      type: 'city',
      shortNoteAz: 'Əhalinin ~45%-i · UNESCO İrsi',
      detailAz:
        'Ölkənin siyasi, iqtisadi və mədəni mərkəzidir. Kreol, hindustanlı, yavalı, çin, maron, yerli və qarışıq mənşəli əhalinin ən sıx qarşılıqlı əlaqədə olduğu şəhərdir. 2012-ci il siyahıyaalmasına görə Paramaribo dairəsində 240 924 nəfər yaşayırdı.',
    },
    {
      id: 'nickerie',
      nameAz: 'Nyu-Nikeri (Nieuw Nickerie)',
      xPct: 19,
      yPct: 19,
      type: 'city',
      shortNoteAz: 'Qərb sahili · Çəltikçilik mərkəzi',
      detailAz:
        'Koranteyn çayının mənsəbi yaxınlığında yerləşən ölkənin ikinci böyük şəhəri. Tarixən hindustanlı və yavalı kənd təsərrüfatı icmalarının sıx məskunlaşdığı münbit sahil düzənliyidir.',
    },
    {
      id: 'moengo',
      nameAz: 'Munqo (Moengo) və Maroveyne',
      xPct: 79,
      yPct: 24,
      type: 'city',
      shortNoteAz: 'Şərq boksit və Maron mədəni ocağı',
      detailAz:
        'Kottika çayı boyunca yerləşir. XX əsrdə boksit hasilatı ilə tanınmış, bu gün isə Ndyuka (Aukan) Maron incəsənətinin — "tembe" taxtaoyma və müasir mədəni festivalların mühüm mərkəzidir.',
    },
    {
      id: 'brokopondo',
      nameAz: 'Brokopondo Su Anbarı və Yuxarı Surinam',
      xPct: 58,
      yPct: 44,
      type: 'region',
      shortNoteAz: 'Maron kəndləri və tropik meşə qurşağı',
      detailAz:
        '1964-cü ildə bənd tikintisi zamanı minlərlə Saramaka Maron kəndi su altında qalmış və icmalar köçürülmüşdür. Yuxarı Surinam çayı boyunca ənənəvi kənd idarəetməsi (Granman sistemi) yaşamaqdadır.',
    },
    {
      id: 'sipaliwini',
      nameAz: 'Sipalivini Daxili Bölgəsi',
      xPct: 45,
      yPct: 68,
      type: 'region',
      shortNoteAz: 'Ölkə ərazisinin ~80%-i · Amazon meşələri',
      detailAz:
        'Trio, Wayana, Akurio kimi yerli xalqların və daxili Maron icmalarının ata-baba torpaqları. Buradakı əhalinin böyük hissəsi yol infrastrukturundan uzaq, çay nəqliyyatından asılı kəndlərdə yaşayır.',
    },
    {
      id: 'suriname_river',
      nameAz: 'Surinam Çayı (480 km)',
      xPct: 59,
      yPct: 33,
      type: 'river',
      shortNoteAz: 'Daxili meşələri okeanla birləşdirən ana damar',
      detailAz:
        'Qran Rio və Pikin Rio qollarından başlayaraq şimala axır. Tarixən həm plantasiya ticarətinin, həm də azadlıq axtaran Maron icmalarının həyat yolu olmuşdur.',
    },
    {
      id: 'corantijn',
      nameAz: 'Koranteyn Çayı (724 km)',
      xPct: 21,
      yPct: 48,
      type: 'river',
      shortNoteAz: 'Qayana ilə qərb sərhəd çayı',
      detailAz:
        'Ölkənin ən uzun qərb su arteriyasıdır; sahil boyu Lokono və Kari’na yerli icmalarının tarixi yaşayış məskənləri yerləşir.',
    },
  ] as MapMarker[],
  census2012Breakdown: [
    { group: 'Hindustanlılar (Hindistan mənşəli)', share: 27.4, count: '148 443', color: '#c06c28' },
    { group: 'Maronlar', share: 21.7, count: '117 567', color: '#2f5d42' },
    { group: 'Kreollar', share: 15.7, count: '84 933', color: '#8b2635' },
    { group: 'Yavalılar', share: 13.7, count: '73 975', color: '#3b6d8c' },
    { group: 'Qarışıq mənşəli əhali', share: 13.4, count: '72 340', color: '#9c7834' },
    { group: 'Yerli xalqlar (Amerindian)', share: 3.8, count: '20 344', color: '#6c492c' },
    { group: 'Çin mənşəli əhali', share: 1.5, count: '7 885', color: '#a53d3d' },
    { group: 'Avropa mənşəli əhali', share: 0.3, count: '1 667', color: '#6b7280' },
    { group: 'Digər / Qeyd olunmayıb', share: 2.5, count: '14 484', color: '#78716c' },
  ],
  historicalPopulation: [
    { year: '1921', total: '~107 723', noteAz: 'Müqaviləli əmək köçlərindən sonrakı dövr (müstəmləkə qeydiyyatı)' },
    { year: '1950', total: '~215 000', noteAz: 'Müharibədən sonrakı urbanizasiya başlanğıcı' },
    { year: '1971', total: '379 607', noteAz: 'Müstəqillik ərəfəsi siyahıyaalması (ABS)' },
    { year: '1980', total: '355 240', noteAz: '1975-ci il müstəqilliyindən sonra Niderlanda kütləvi miqrasiya təsiri' },
    { year: '2004', total: '492 829', noteAz: '7-ci Ümumi Əhali Siyahıyaalması (ABS)' },
    { year: '2012', total: '541 638', noteAz: '8-ci və son rəsmi siyahıyaalma (ABS Suriname)' },
    { year: '2023–2024', total: '~623 000 – 634 000', noteAz: 'Dünya Bankı (2023) və BMT (2024) cari demoqrafik qiymətləndirməsi' },
  ],
  sources: [
    'Algemeen Bureau voor de Statistiek (ABS Suriname), Resultaten Achtste (8e) Volks- en Woningtelling in Suriname (2012).',
    'World Bank Open Data, Population, total — Suriname (2023); UN DESA World Population Prospects (2024).',
  ],
};

// ARTIFACT 03 — ETNİK KİMLİK KARTLARI
export interface EthnicCommunityCard {
  id: string;
  nameAz: string;
  endonymNote: string;
  share2012: string;
  accentHex: string;
  motifType: 'hindustani' | 'maroon' | 'creole' | 'javanese' | 'mixed' | 'indigenous' | 'chinese' | 'european';
  illustrativeCaptionAz: string;
  originsAz: string;
  arrivalHistoryAz: string;
  languagesAz: string;
  religionsAz: string;
  traditionsAz: string;
  contributionsAz: string;
  contemporaryAz: string;
  verifiedFactAz: string;
}

export const ETHNIC_CARDS: EthnicCommunityCard[] = [
  {
    id: 'hindustani',
    nameAz: 'Hindustanlılar',
    endonymNote: 'Hindistan mənşəli surinamlılar (Hindostanen)',
    share2012: '27,4% (148 443 nəfər · ABS 2012)',
    accentHex: '#c06c28',
    motifType: 'hindustani',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: ənənəvi mis qab və sənətkarlıq ornamenti (fərdi görünüş etnik əlamət deyil).',
    originsAz:
      'Əsasən Şimali Hindistanın indiki Uttar-Pradeş və Bihar ştatlarından (Bhojpuri və Awadhi dilli bölgələrindən) gəlmiş icmanın nəsilləridir.',
    arrivalHistoryAz:
      '1873-cü ildə Niderland ilə Böyük Britaniya arasında bağlanan müqavilə əsasında ilk gəmi — "Lalla Rookh" 5 iyun 1873-cü ildə Paramariboya çatdı. 1916-cı ilədək təxminən 34 000 müqaviləli işçi gətirildi; müqavilə bitdikdən sonra əksəriyyəti kiçik fermer təsərrüfatı quraraq Surinamda məskunlaşdı.',
    languagesAz: 'Sarnami Hindustani, Niderland dili, Sranan Tonqo.',
    religionsAz: 'Əksəriyyəti Hinduizm (Sanatana Dharma və Arya Samaj məzhəbləri), əhəmiyyətli İslam azlığı (~18–20% hindustanlı müsəlman) və Xristianlıq.',
    traditionsAz: 'Phagwa (Holi), Diwali, Ramazan bayramı, baithak gana xalq musiqisi, zəngin ədviyyatlı kulinariya (roti, dal, bara).',
    contributionsAz: 'Kənd təsərrüfatının (xüsusən çəltikçilik) modernləşməsi, ticarət, hüquq, tibb və müasir siyasi institutların formalaşması.',
    contemporaryAz: 'Ölkənin ən böyük etnik qrupudur; şəhər və sahil kəndlərində güclü iqtisadi və siyasi təmsilçiliyə malikdir, eyni zamanda daxili mədəni-dini plüralizm qorunur.',
    verifiedFactAz: '5 iyun tarixi Surinamda "Hindustanlıların İmmiqrasiya Günü" kimi dövlət səviyyəsində qeyd olunur.',
  },
  {
    id: 'maroon',
    nameAz: 'Maronlar',
    endonymNote: 'Ndyuka, Saramaka, Paramaka, Matawai, Aluku, Kwinti',
    share2012: '21,7% (117 567 nəfər · ABS 2012)',
    accentHex: '#2f5d42',
    motifType: 'maroon',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: Maroon "tembe" həndəsi taxtaoyma sənətinin motivi.',
    originsAz:
      'XVII–XVIII əsrlərdə Qərbi və Mərkəzi Afrikadan (indiki Qana, Benin, Konqo, Anqola ərazilərindən) köləliyə gətirilmiş afrikalıların azadlıq uğrunda qaçaraq meşələrdə qurduğu cəmiyyətlərin nəsilləridir.',
    arrivalHistoryAz:
      'Plantasiyalardan qaçan qruplar Surinam, Maroveyne və Saramakka çaylarının yuxarı axarlarında öz müstəqil icmalarını qurdular. Uzunmüddətli partizan mübarizəsindən sonra Niderland müstəmləkə hakimiyyəti 1760 (Ndyuka), 1762 (Saramaka) və 1767 (Matawai) sülh müqavilələri ilə onların muxtariyyətini rəsmən tanımağa məcbur oldu.',
    languagesAz: 'Saramaccan (Saamaka), Ndyuka (Okanisi), Matawai, Niderland dili, Sranan Tonqo.',
    religionsAz: 'Ənənəvi Afrika köklü Winti / əcdad ruhani inancları və Xristianlıq (xüsusən Moraviya və Katolik kilsələri), çox vaxt sintez formasında.',
    traditionsAz: 'Ana xətti ilə nəsil sistemi (matrilineal), Granman (ali başçı) idarəçiliyi, tembe taxtaoyma sənəti, rəngarəng panqi toxuculuğu, səyahət nəğmələri.',
    contributionsAz: 'Qərb yarımkürəsində kolonializmə qarşı ən davamlı azad cəmiyyət nümunəsi, tropik meşə ekologiyasının qorunması, müasir incəsənət və musiqi.',
    contemporaryAz: 'Son onilliklərdə Paramariboya sürətli urbanizasiya baş vermişdir; daxili kəndlər isə qızıl hasilatı, civə çirklənməsi və kollektiv torpaq hüquqlarının tanınması uğrunda mübarizə aparır.',
    verifiedFactAz: 'Saramaka və Ndyuka icmaları Amerika İnsan Hüquqları Məhkəməsində kollektiv torpaq hüquqları üzrə tarixi presedent qərarlara nail olmuşdur (2007).',
  },
  {
    id: 'creole',
    nameAz: 'Kreollar',
    endonymNote: 'Afro-surinamlı şəhər və sahil icması (Creolen)',
    share2012: '15,7% (84 933 nəfər · ABS 2012)',
    accentHex: '#8b2635',
    motifType: 'creole',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: ənənəvi Surinam "koto" və "angisa" baş örtüyü mədəni irsi.',
    originsAz:
      'Əsasən Afrikadan gətirilmiş və köləliyin ləğvindən (1863) sonra sahil bölgələrində və Paramariboda məskunlaşmış afro-mənşəli əhali (tarixən avropalılarla qarışma da daxil olmaqla).',
    arrivalHistoryAz:
      '1 iyul 1863-cü ildə köləliyin ləğvi və 1873-cü ildə 10 illik "Dövlət Nəzarəti" (Staatstoezicht) bitdikdən sonra keçmiş kölələrin böyük qismi plantasiyaları tərk edərək Paramariboda sənətkarlıq, məmurluq və şəhər mədəniyyətinin təməlini qoydu.',
    languagesAz: 'Sranan Tonqo (tarixən əsas daşıyıcısı və inkişaf etdiricisi) və Niderland dili.',
    religionsAz: 'Əsasən Xristianlıq (Moraviya qardaşlığı — EBG, Katolik, Protestant), eyni zamanda Winti mədəni-ruhani ənənələri.',
    traditionsAz: 'Koto və simvolik mesajlar daşıyan angisa baş örtükləri, Keti Koti (1 iyul) azadlıq bayramı, kaseko və kawina musiqisi, pom və moksi alesi mətbəxi.',
    contributionsAz: 'Surinam ədəbiyyatı (Anton de Kom), milli dil körpüsü olan Sranan Tonqonun formalaşması, dövlət idarəçiliyi, təhsil və idman.',
    contemporaryAz: 'Ölkənin ən yüksək şəhərləşmiş icmalarından biridir; siyasi, akademik və mədəni həyatda aparıcı rol oynayır.',
    verifiedFactAz: 'Surinam milli hərəkatının öncülü Anton de Kom ("Biz Surinam kölələri", 1934) Kreol icmasından çıxmış və 2020-ci ildə Niderlandın rəsmi Tarix Qanununa daxil edilmişdir.',
  },
  {
    id: 'javanese',
    nameAz: 'Yavalılar',
    endonymNote: 'İndoneziyanın Yava adasından gələn icma (Javanen)',
    share2012: '13,7% (73 975 nəfər · ABS 2012)',
    accentHex: '#3b6d8c',
    motifType: 'javanese',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: ənənəvi indiqo və qızılı batik naxış sənəti.',
    originsAz:
      'İndoneziyanın Yava adasından (o zamankı Niderland Şərqi Hindistanından) gətirilmiş müqaviləli işçilərin nəsilləridir.',
    arrivalHistoryAz:
      '1890-cı ildən 1939-cu ilədək təxminən 32 956 yavalı işçi plantasiyalarda çalışmaq üçün Surinama gətirildi. Müqavilədən sonra kiçik hissəsi Yavaya qayıtsa da, əksəriyyəti Commewijne və Paramaribo ətrafında qalaraq Surinam vətəndaşlığını seçdi.',
    languagesAz: 'Surinam yava dili (basa ngoko/krama elementləri ilə), Niderland dili, Sranan Tonqo.',
    religionsAz: 'Əsasən İslam (ənənəvi Yava sinkretik islamı — Kejawen elementləri və ya islahatçı istiqamətlər), həmçinin Xristianlıq azlığı.',
    traditionsAz: 'Qamelan orkestri, Wayang Kulit kölgə teatrı, Jarang Kepang at rəqsi, batik sənəti, Slametan birgəyaşayış mərasimi, Bado / Surinam-Yava Yeni ili.',
    contributionsAz: 'Surinam mətbəxinə gətirdikləri Saoto şorbası, Nasi Goreng, Bami və Bakabana ölkənin ümummilli qastronomiya kimliyinin ayrılmaz hissəsidir.',
    contemporaryAz: 'Surinam və Niderland arasındakı mədəni bağları qoruyaraq İndoneziya irsi ilə lokal Surinam kimliyini ahəngdar şəkildə birləşdirirlər.',
    verifiedFactAz: 'Surinam dünyada Yava dilinin və qamelan mədəniyyətinin Cənub-Şərqi Asiyadan kənarda nəsildən-nəslə yaşadığı ən böyük cəmiyyətlərdən biridir.',
  },
  {
    id: 'mixed',
    nameAz: 'Qarışıq mənşəli əhali',
    endonymNote: 'Çoxetnikli ailə və nəsillər (Gemengde bevolking)',
    share2012: '13,4% (72 340 nəfər · ABS 2012)',
    accentHex: '#9c7834',
    motifType: 'mixed',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: müxtəlif mədəni ənənələrin qarşılıqlı toxunuşunu əks etdirən həndəsi ornament.',
    originsAz:
      'Müxtəlif etnik icmaların (kreol, hindustanlı, yavalı, yerli, avropalı, çin və maron) tarixi qarşılıqlı nikahları və ailə bağları nəticəsində formalaşmış qrupdur.',
    arrivalHistoryAz:
      'Kolonial dövrdən başlayaraq şəhər mühitində, məktəblərdə və iş yerlərində təmasların artması ilə 2004-cü ildən 2012-ci ilədək siyahıyaalmada özünü "qarışıq" kimi təqdim edənlərin payı əhəmiyyətli dərəcədə yüksəlmişdir.',
    languagesAz: 'Niderland dili, Sranan Tonqo və ailə ənənəsindən asılı olaraq digər icma dilləri.',
    religionsAz: 'Xristianlıq, İslam, Hinduizm və dünyəvi/çoxkonfessiyalı ailə mühiti.',
    traditionsAz: 'Bir neçə icmanın bayramlarını (məsələn, həm Milad, həm Phagwa, həm də Keti Koti) eyni ailə süfrəsində qeyd etmək ənənəsi.',
    contributionsAz: 'Etnik sərhədlərin yumşaldılması, vahid Surinam vətəndaş kimliyinin ("Srananman") möhkəmləndirilməsi.',
    contemporaryAz: 'Gənc nəsillər arasında etnik qruplararası nikahların artması Surinam cəmiyyətində ən sürətli böyüyən demoqrafik dinamikalardan birini yaradır.',
    verifiedFactAz: '2012-ci il ABS siyahıyaalması göstərmişdir ki, qarışıq mənşəli əhali 2004-cü illə müqayisədə ən dinamik artan kateqoriyalardan biridir.',
  },
  {
    id: 'indigenous',
    nameAz: 'Yerli xalqlar',
    endonymNote: 'Lokono (Arawak), Kari’na (Carib), Trio, Wayana, Akurio (Inheemsen)',
    share2012: '3,8% (20 344 nəfər · ABS 2012)',
    accentHex: '#6c492c',
    motifType: 'indigenous',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: əllə toxunmuş yerli manyok (cassava) səbəti ornamenti.',
    originsAz:
      'Avropa müstəmləkəçiliyindən min illər əvvəl Surinam torpaqlarında yaşamış ilk sakinlər — sahil bölgələrində Lokono və Kari’na, cənub Amazon meşələrində isə Trio, Wayana və digər qruplar.',
    arrivalHistoryAz:
      '1499-cu ildən sonra avropalıların gəlişi ilə gətirilən xəstəliklər və toqquşmalar yerli əhalinin sayını kəskin azaltdı. 1686-cı ildə qubernator Van Aerssen van Sommelsdijck ilə bağlanmış sülh müqaviləsi sahil yerli xalqlarını "azad xalq" kimi tanısa da, müasir hüquqi torpaq statusu hələ tam həll olunmayıb.',
    languagesAz: 'Lokono, Kari’na, Trio, Wayana (UNESCO tərəfindən nəsli kəsilmə təhlükəsi altında olan dillər kimi qeydə alınıb), Niderland və Sranan Tonqo.',
    religionsAz: 'Meşə, su və təbiət ruhlarına bağlı ənənəvi şaman (Piai) inancları və Xristianlıq.',
    traditionsAz: 'Manyok (cassava) çörəyi və kasiri içkisi, palmaların yarpaqlarından hörmə səbətçilik, hamak toxuculuğu, ənənəvi təbabət biliyi.',
    contributionsAz: 'Ölkənin coğrafi adlarının (Suriname, Paramaribo, Marowijne, Coppename) əksəriyyəti yerli dillərdən gəlir; biomüxtəlifliyin qorunmasında əvəzsiz ekoloji bilik daşıyıcılarıdır.',
    contemporaryAz: 'Surinam Konstitusiyasında kollektiv torpaq hüquqlarının hələ də təsbit olunmaması səbəbindən VIDS (Yerli Kənd Başçıları Assosiasiyası) hüquqi mübarizə aparır.',
    verifiedFactAz: '9 avqust Beynəlxalq Yerli Xalqlar Günü Surinamda 2006-cı ildən rəsmi milli bayram kimi qeyd edilir.',
  },
  {
    id: 'chinese',
    nameAz: 'Çin mənşəli əhali',
    endonymNote: 'Tarixi Hakka icması və yeni miqrasiya dalğası (Chinezen)',
    share2012: '1,5% (7 885 nəfər · ABS 2012; yeni miqrantlarla daha yüksək qiymətləndirmələr var)',
    accentHex: '#a53d3d',
    motifType: 'chinese',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: Çin kalliqrafiyası və ənənəvi mədəni irs rəmzi.',
    originsAz:
      'XIX əsrdə əsasən Çinin cənubundakı Quanqdonq əyalətindən gəlmiş Hakka icması və XX əsrin sonu–XXI əsrdə gələn yeni çinli miqrantlar.',
    arrivalHistoryAz:
      '1853-cü ildə — hətta köləliyin ləğvindən 10 il əvvəl — Niderland Şərqi Hindistanından (Yavadan) və Çindən ilk müqaviləli çinli işçilər Surinama gətirildi. Müqavilədən sonra ticarət, dükançılıq və qida sənayesinə keçdilər.',
    languagesAz: 'Hakka (Kejia), Mandarin (Putonghua), Kanton dili, Niderland dili, Sranan Tonqo.',
    religionsAz: 'Konfutsiçilik, Daoizm, Buddizm ənənələri, Xristianlıq və dünyəvi həyat tərzi.',
    traditionsAz: 'Çin Yeni ili (Ay təqvimi — 2014-cü ildən Surinamda milli bayramdır), Kong Ngie Tong Sang mədəni cəmiyyəti, Çin əjdaha rəqsi.',
    contributionsAz: 'Şəhər və kənd pərakəndə ticarət şəbəkəsi, Çin-Surinam mətbəxi (moksi meti, bami və tərəvəz yeməkləri), nəşriyyat və tibb.',
    contemporaryAz: 'Köhnə yerli Çin-Surinam nəsilləri cəmiyyətə tam inteqrasiya olunub, son illərin yeni miqrasiyası isə iqtisadi əlaqələri gücləndirməklə yanaşı bəzi sosial inteqrasiya müzakirələri yaradır.',
    verifiedFactAz: 'Surinam Qərb yarımkürəsində Çin Yeni ilini rəsmi dövlət bayramı elan etmiş ilk ölkələrdən biridir (2014).',
  },
  {
    id: 'european',
    nameAz: 'Avropa mənşəli əhali',
    endonymNote: 'Boeroes (niderlandlı fermer nəsilləri), Portuqal-Yəhudi icması və digərləri',
    share2012: '0,3% (1 667 nəfər · ABS 2012)',
    accentHex: '#5a6573',
    motifType: 'european',
    illustrativeCaptionAz: 'İllüstrativ mədəni təmsil: XIX əsr Paramaribo taxta memarlığı və arxiv irsi.',
    originsAz:
      'XVII əsrdən etibarən gəlmiş niderlandlılar, XVII əsrdə Braziliya və Avropadan gəlmiş Sefard (Portuqal) yəhudiləri, XIX əsrdə məskunlaşan niderlandlı kəndli ailələri ("Boeroes") və Madeyra portuqalları.',
    arrivalHistoryAz:
      '1845-ci ildə təxminən 384 niderlandlı kəndli Saramakka çayının Groningen sahilinə köçürüldü; ağır iqlim və xəstəliklərə baxmayaraq sağ qalanlar Paramaribo ətrafında südçülük və tərəvəzçiliklə məşğul olan "Boeroes" icmasını yaratdı.',
    languagesAz: 'Niderland dili, Sranan Tonqo.',
    religionsAz: 'Xristianlıq (Protestant/Reformat, Katolik) və İudaizm (Neveh Shalom icması).',
    traditionsAz: 'Niderland memarlıq və hüquq irsi, Portuqal-Yəhudi kulinariya təsirləri (məsələn, Surinamın milli yeməyi "Pom" yəhudi mətbəxindən qaynaqlanır).',
    contributionsAz: 'Rəsmi dil və təhsil sisteminin təməli, tarixi Paramaribo memarlığı, kənd təsərrüfatı və mətbəx irsi.',
    contemporaryAz: 'Sayca çox kiçik olsalar da, tarixi-mədəni irsləri Surinamın milli kimliyində aydın iz buraxmışdır.',
    verifiedFactAz: 'Paramaribonun taxta evlərindəki portuqal-yəhudi təsirləri və "Jodensavanne" arxeoloji ərazisi (2023-cü ildə UNESCO Dünya İrsi elan olunub) bu tarixin şahididir.',
  },
];

// ARTIFACT 04 — TARİXİ MİQRASİYA XƏRİTƏSİ
export interface MigrationEra {
  id: string;
  periodLabel: string;
  titleAz: string;
  category: 'indigenous' | 'colonial' | 'forced' | 'indentured' | 'voluntary' | 'political';
  categoryLabelAz: string;
  originLatLon: [number, number]; // [longitude, latitude]
  destLatLon: [number, number];
  waypoints?: [number, number][]; // Intermediate geographic maritime coordinates
  secondaryRoute?: {
    originLatLon: [number, number];
    destLatLon: [number, number];
    waypoints?: [number, number][];
    labelAz: string;
  };
  isAreaRegion?: boolean; // True when displaying a regional habitation/local zone rather than long-distance arrow
  regionPolygonLatLon?: [number, number][];
  originNameAz: string;
  routeTypeNoteAz: string;
  summaryAz: string;
  historicalDetailAz: string;
  statNoteAz: string;
}

export const MIGRATION_ERAS: MigrationEra[] = [
  {
    id: 'pre_colonial',
    periodLabel: '1500-cü ildən əvvəl',
    titleAz: 'Yerli xalqların tarixi məskunlaşması',
    category: 'indigenous',
    categoryLabelAz: 'İlkin yerli məskunlaşma (Regional zona)',
    originLatLon: [-57.5, 2.5],
    destLatLon: [-55.2, 5.8],
    isAreaRegion: true,
    regionPolygonLatLon: [
      [-63.5, 8.2],
      [-51.8, 4.5],
      [-52.0, -1.5],
      [-61.5, -2.5],
      [-66.0, 3.0],
      [-63.5, 8.2],
    ],
    originNameAz: 'Qviana Qalxanı, Orinoko və Aşağı Amazon regionu',
    routeTypeNoteAz:
      'Elmi qeyd: Yerli xalqların minillik məskunlaşması tək xəttli müasir köç marşrutu deyil; xəritədə Qviana Qalxanı və Aşağı Amazon regional yaşayış zonası vurğulanır.',
    summaryAz: 'Avropa müstəmləkəçiliyindən min illər əvvəl Lokono, Kari’na, Trio və Wayana xalqları Surinam çayları və sahillərində yaşayırdı.',
    historicalDetailAz:
      'Arxeoloji tapıntılar (məsələn, Hertenrits mədəniyyəti) b.e. I minilliyində sahil bataqlıqlarında mürəkkəb kənd təsərrüfatı və kurqan məskənlərinin olduğunu göstərir. Yerli xalqlar ovçuluq, balıqçılıq və manyok əkinçiliyi ilə davamlı meşə ekologiyası qurmuşdular.',
    statNoteAz: 'Təxminlərə görə Avropa təmasından əvvəl regionda on minlərlə yerli sakin yaşamışdır.',
  },
  {
    id: 'colonial_start',
    periodLabel: '1651 – 1667',
    titleAz: 'İngilis və Niderland müstəmləkəçiliyi',
    category: 'colonial',
    categoryLabelAz: 'Müstəmləkə məskunlaşması',
    originLatLon: [4.5, 52.1],
    destLatLon: [-55.2, 5.85],
    waypoints: [[-8.0, 46.0], [-28.0, 26.0]],
    secondaryRoute: {
      originLatLon: [-1.5, 51.4],
      destLatLon: [-55.2, 5.85],
      waypoints: [[-15.0, 42.0]],
      labelAz: 'İngilis plantatorları (1651, Barbados yolu ilə)',
    },
    originNameAz: 'Qərbi Avropa (Niderland və İngiltərə)',
    routeTypeNoteAz: 'Təxmini tarixi Atlantik dəniz marşrutu (sxematik təsvir).',
    summaryAz: '1651-ci ildə ingilis lordu Villobi plantasiyalar saldı; 1667-ci il Breda sülhü ilə Surinam Niderlandın hakimiyyətinə keçdi.',
    historicalDetailAz:
      '1667-ci ildə Niderland donanması Surinamı ələ keçirdi və Breda müqaviləsinə əsasən Şimali Amerikadakı Yeni Amsterdamı (bugünkü Nyu-Yorku) İngiltərəyə güzəştə gedərək Surinamı özündə saxladı. Şəkər və qəhvə plantasiyaları iqtisadiyyatı quruldu.',
    statNoteAz: 'XVII əsrdə Sefard (Portuqal) yəhudiləri də Braziliya və Avropadan gələrək Jodensavanne bölgəsində məskunlaşdı.',
  },
  {
    id: 'transatlantic_slavery',
    periodLabel: '1667 – 1830-cu illər',
    titleAz: 'Afrikalıların məcburi köçürülməsi və Maron cəmiyyətləri',
    category: 'forced',
    categoryLabelAz: 'Məcburi köç (Transatlantik qul ticarəti)',
    originLatLon: [-1.2, 5.1],
    destLatLon: [-55.2, 5.85],
    waypoints: [[-22.0, 4.5]],
    secondaryRoute: {
      originLatLon: [12.1, -4.8],
      destLatLon: [-55.2, 5.85],
      waypoints: [[-18.0, -3.5]],
      labelAz: 'Mərkəzi Afrika (Loango / Anqola sahilləri)',
    },
    originNameAz: 'Qərbi Afrika (Elmina / Qana–Benin) və Mərkəzi Afrika (Loango / Anqola)',
    routeTypeNoteAz: 'Transatlantik məcburi köçürmə marşrutları (Slave Voyages tarixi arxivinə əsasən təxmini istiqamətlər).',
    summaryAz: 'Yüz minlərlə afrikalı insan zorakılıqla gətirilərək plantasiya köləliyinə məcbur edildi; meşəyə qaçanlar müstəqil Maron dövlətləri qurdu.',
    historicalDetailAz:
      'Transatlantik qul ticarəti Surinam demoqrafiyasının ən faciəli səhifəsidir. Köləlikdən qaçan insanlar (Maronlar) Amazon meşələrinin dərinliklərində yaşayış məntəqələri yaratdı və 1760-cı illərdə Niderlandla imzalanan sülh müqavilələri ilə öz azadlıqlarını təsdiqlətdilər.',
    statNoteAz: 'Təxminən 210 000 – 220 000 afrikalı qulun Surinama gətirildiyi tədqiq olunmuşdur (Trans-Atlantic Slave Trade Database).',
  },
  {
    id: 'abolition_supervision',
    periodLabel: '1863 – 1873',
    titleAz: 'Köləliyin ləğvi (Keti Koti) və Dövlət Nəzarəti',
    category: 'political',
    categoryLabelAz: 'Hüquqi-sosial dönüşüm (Daxili proses)',
    originLatLon: [-55.2, 5.85],
    destLatLon: [-55.2, 5.85],
    isAreaRegion: true,
    regionPolygonLatLon: [
      [-57.2, 6.2],
      [-54.0, 6.1],
      [-54.1, 4.6],
      [-57.0, 4.7],
      [-57.2, 6.2],
    ],
    originNameAz: 'Surinam sahil plantasiyaları və Paramaribo',
    routeTypeNoteAz: 'Daxili hüquqi və sosial transformasiya dövrü (ölkə daxilində azadlıq sonrası şəhərləşmə).',
    summaryAz: '1 iyul 1863-cü ildə köləlik ləğv edildi, lakin azad edilmiş insanlar 1873-cü ilə qədər 10 il məcburi Dövlət Nəzarətində saxlanıldı.',
    historicalDetailAz:
      'Niderland parlamentinin qərarı ilə 33 000-ə yaxın kölə rəsmi olaraq azad edildi və kölə sahiblərinə hər köləyə görə 300 qulden kompensasiya ödənildi. "Staatstoezicht" dövrü başa çatdıqdan sonra keçmiş kölələrin əksəriyyəti plantasiyaları tərk etdi.',
    statNoteAz: '1 iyul "Keti Koti" (Zəncirlərin qırılması) günü kimi anılır.',
  },
  {
    id: 'chinese_indentured',
    periodLabel: '1853 – 1874',
    titleAz: 'Çinli müqaviləli işçilərin gəlişi',
    category: 'indentured',
    categoryLabelAz: 'Müqaviləli əmək miqrasiyası',
    originLatLon: [113.3, 22.9],
    destLatLon: [-55.2, 5.85],
    waypoints: [
      [105.0, 2.0],
      [62.0, -24.0],
      [18.4, -35.5],
      [-20.0, -14.0],
    ],
    secondaryRoute: {
      originLatLon: [106.8, -6.2],
      destLatLon: [-55.2, 5.85],
      waypoints: [[18.4, -35.5]],
      labelAz: '1853-cü il ilk qrup (Yava üzərindən)',
    },
    originNameAz: 'Cənubi Çin (Quanqdonq / Honkonq) və Yava',
    routeTypeNoteAz: 'Ümid Burnu (Cənubi Afrika) ətrafından keçən tarixi okean marşrutu (sxematik təsvir).',
    summaryAz: 'Köləliyin ləğvi ərəfəsində işçi çatışmazlığını aradan qaldırmaq üçün Çindən 2 500-dən çox müqaviləli işçi gətirildi.',
    historicalDetailAz:
      'İlk qrup 1853-cü ildə Yavadan, sonrakı gəmilər isə birbaşa Çinin cənubundan yola düşdü. Çətin plantasiya şərtlərindən sonra əksəriyyəti Paramariboda və regionlarda ticarət və dükançılıqla məşğul olmağa başladı.',
    statNoteAz: '1853–1874-cü illərdə təxminən 2 600 çinli işçi qeydiyyata alınmışdır.',
  },
  {
    id: 'indian_indentured',
    periodLabel: '1873 – 1916',
    titleAz: 'Britaniya Hindistanından müqaviləli əmək miqrasiyası',
    category: 'indentured',
    categoryLabelAz: 'Müqaviləli əmək miqrasiyası',
    originLatLon: [88.36, 22.57],
    destLatLon: [-55.2, 5.85],
    waypoints: [
      [78.0, 4.0],
      [52.0, -24.0],
      [18.4, -35.5],
      [-18.0, -14.0],
    ],
    originNameAz: 'Şimali Hindistan (Kəlküttə limanı · Lalla Rookh xətti)',
    routeTypeNoteAz: 'Hind və Atlantik okeanları üzərindən Ümid Burnu ətrafı tarixi dəniz yolu (təxmini sxematik xətt).',
    summaryAz: '5 iyun 1873-cü ildən başlayaraq 1916-cı ilədək 34 mindən çox hindistanlı işçi 5 illik müqavilə ilə Surinama gətirildi.',
    historicalDetailAz:
      'İşçilər ağır əmək şərtlərinə və aşağı maaşlara qarşı dəfələrlə etiraz etdilər (məsələn, 1884-cü il Zorg en Hoop və 1902-ci il Mariënburg üsyanları). Müqavilə bitdikdən sonra hökumətin torpaq ayırması nəticəsində təxminən üçdə ikisi Surinamda daimi məskunlaşdı.',
    statNoteAz: '1873–1916-cı illərdə təxminən 34 304 hindustanlı miqrant gəldi.',
  },
  {
    id: 'javanese_indentured',
    periodLabel: '1890 – 1939',
    titleAz: 'Yava adasından (İndoneziyadan) əmək miqrasiyası',
    category: 'indentured',
    categoryLabelAz: 'Müqaviləli əmək miqrasiyası',
    originLatLon: [110.4, -7.2],
    destLatLon: [-55.2, 5.85],
    waypoints: [
      [75.0, -18.0],
      [35.0, -34.0],
      [18.4, -35.5],
      [-18.0, -12.0],
    ],
    secondaryRoute: {
      originLatLon: [110.4, -7.2],
      destLatLon: [-55.2, 5.85],
      waypoints: [[48.0, 12.0], [32.3, 31.2], [4.9, 52.37]],
      labelAz: 'Süveyş və Amsterdam üzərindən tranzit xətti',
    },
    originNameAz: 'Yava adası (Niderland Şərqi Hindistanı · Semarang / Bataviya)',
    routeTypeNoteAz: 'Ümid Burnu və ya Süveyş–Niderland tranziti vasitəsilə tarixi dəniz yolları (sxematik təsvir).',
    summaryAz: 'Hindistan hökumətinin narazılıqları fonunda Niderland öz müstəmləkəsi Yavadan təxminən 33 000 işçini Surinama yönləndirdi.',
    historicalDetailAz:
      '1890-cı ildə ilk gəmi Mariënburg şəkər plantasiyasına çatdı. 1930-cu illərdə bütün ailələr kiçik kəndli təsərrüfatı qurmaq üçün köçürüldü. İkinci Dünya müharibəsi bu xətti dayandırdı.',
    statNoteAz: '1890–1939-cu illərdə 32 956 yavalı işçi Surinama gəlmişdir.',
  },
  {
    id: 'independence_modern',
    periodLabel: '1975 – Günümüz',
    titleAz: 'Müstəqillik (1975) və müasir miqrasiya axınları',
    category: 'voluntary',
    categoryLabelAz: 'Könüllü və siyasi müasir miqrasiya',
    originLatLon: [-55.2, 5.85],
    destLatLon: [4.9, 52.37],
    waypoints: [[-24.0, 32.0]],
    secondaryRoute: {
      originLatLon: [-47.9, -6.5],
      destLatLon: [-55.2, 5.85],
      labelAz: 'Braziliya, Qayana və yeni Çin miqrasiya axınları',
    },
    originNameAz: 'Surinam → Niderland · Braziliya, Qayana və Çindən yeni axınlar',
    routeTypeNoteAz: '1975-ci il müstəqillik ərəfəsi diaspor axını və XXI əsr regional əmək miqrasiyası.',
    summaryAz: '25 noyabr 1975-ci ildə müstəqillik elan edildi; iqtisadi-siyasi narahatlıqlar fonunda əhalinin böyük hissəsi Niderlanda köçdü.',
    historicalDetailAz:
      '1970-ci illərin ortalarında 100 mindən çox surinamlı Niderlanda miqrasiya etdi (bu gün Niderlandda ~360 min surinam mənşəli insan yaşayır). XXI əsrdə isə Surinama Braziliyadan (garimpeiro qızılaxtaranlar), Qayanadan, Haitidən, Kubadan və Çindən yeni könüllü əmək miqrasiyası müşahidə olunur.',
    statNoteAz: 'Müstəqillik tarixi: 25 noyabr 1975 · CBS Nederland & ABS Suriname məlumatları.',
  },
];

// ARTIFACT 05 — MİNİ DİL KİTABÇASI
export interface LanguageEntry {
  id: string;
  nameAz: string;
  nativeName: string;
  originAz: string;
  roleAz: string;
  speakersAz: string;
  everydayUsageAz: string;
  significanceAz: string;
  speechCode: string | null; // ONLY real supported Web Speech language code (e.g., 'nl-NL'), null when unsupported
  audioAvailabilityNoteAz: string;
  greetings: {
    phrase: string;
    pronunciationGuideAz: string;
    meaningAz: string;
  }[];
}

export const LANGUAGE_ENTRIES: LanguageEntry[] = [
  {
    id: 'dutch',
    nameAz: 'Niderland dili (Surinam variantı)',
    nativeName: 'Nederlands / Surinaams-Nederlands',
    originAz: 'German dil qrupuna aid olub XVII əsrdən Niderland müstəmləkə idarəçiliyi vasitəsilə daxil olmuşdur.',
    roleAz: 'Surinam Respublikasının yeganə rəsmi dövlət, qanunvericilik, məhkəmə və rəsmi təhsil dilidir.',
    speakersAz: 'Əhalinin təxminən 60%-i üçün əsas ev dili, əksəriyyət üçün ikinci dildir (2012 ABS məlumatları və Taalunie tədqiqatları).',
    everydayUsageAz: 'Rəsmi sənədlərdə, universitetlərdə, televiziyada və şəhər ailələrində geniş işlənir; Surinam leksikası ilə zənginləşmiş xüsusi yerli çaları var.',
    significanceAz: 'Surinam 2004-cü ildən Niderland Dil Birliyinin (Nederlandse Taalunie) tamhüquqlu üzvüdür.',
    speechCode: 'nl-NL',
    audioAvailabilityNoteAz: 'Brauzerin rəsmi Niderland dili (nl-NL) səs sintezi dəstəyi mövcuddur.',
    greetings: [
      { phrase: 'Goedemorgen, hoe gaat het met u?', pronunciationGuideAz: 'Xudəmoryən, hu xat ət mət ü?', meaningAz: 'Sabahınız xeyir, necəsiniz?' },
      { phrase: 'Welkom in Suriname!', pronunciationGuideAz: 'Velkom in Sürinamə!', meaningAz: 'Surinama xoş gəlmisiniz!' },
      { phrase: 'Dank u wel.', pronunciationGuideAz: 'Dank ü vel.', meaningAz: 'Çox sağ olun.' },
    ],
  },
  {
    id: 'sranan',
    nameAz: 'Sranan Tonqo',
    nativeName: 'Sranantongo',
    originAz: 'XVII–XVIII əsrlərdə plantasiyalarda ingilis əsaslı kreol dili kimi yaranmış, Qərbi Afrika qrammatikası, niderland və portuqal sözləri ilə formalaşmışdır.',
    roleAz: 'Bütün etnik icmaları birləşdirən əsas ümumxalq ünsiyyət dili (lingua franca).',
    speakersAz: 'Demək olar ki, bütün etnik qruplar — hindustanlı, yavalı, kreol, maron, yerli və çinlilər tərəfindən gündəlik ünsiyyətdə danışılır.',
    everydayUsageAz: 'Bazarlarda, küçələrdə, dostluq söhbətlərində, pop musiqidə və siyasi mitinqlərdə əsas dildir.',
    significanceAz: 'Rəsmi statusu olmasa da, Surinamın real milli birliyinin və sosial körpüsünün əsas simvoludur.',
    speechCode: null,
    audioAvailabilityNoteAz: 'Sranan Tonqo üçün standartlaşdırılmış sintetik səs mövcud olmadığından saxta tələffüz yerinə təsdiqlənmiş yazılı nümunələr və fonetik bələdçi təqdim olunur.',
    greetings: [
      { phrase: 'Fa waka?', pronunciationGuideAz: 'Fa vaka?', meaningAz: 'İşlər necədir? / Salam!' },
      { phrase: 'Mi de bun, tangi!', pronunciationGuideAz: 'Mi de bun, tangi!', meaningAz: 'Mən yaxşıyam, təşəkkür edirəm!' },
      { phrase: 'Mi lobi Sranan.', pronunciationGuideAz: 'Mi lobi Sranan.', meaningAz: 'Mən Surinamı sevirəm.' },
    ],
  },
  {
    id: 'sarnami',
    nameAz: 'Sarnami Hindustani',
    nativeName: 'Sarnámi Hindoestáni',
    originAz: '1873–1916-cı illərdə Şimali Hindistandan gələn müqaviləli işçilərin Bhojpuri, Awadhi və Magahi dialektlərinin Surinamda birləşməsindən yaranmış yeni dil formasıdır.',
    roleAz: 'Hindustanlı icmanın əsas mədəni kimlik dili və ailədaxili ünsiyyət vasitəsi.',
    speakersAz: 'Hindustanlı icmanın böyük hissəsi tərəfindən (xüsusən Nickerie, Saramacca və Paramaribo bölgələrində) istifadə olunur.',
    everydayUsageAz: 'Ailə məclislərində, radio verilişlərində, dini nəğmələrdə və baithak gana musiqisində işlənir.',
    significanceAz: 'Niderland və Sranan Tonqo sözlərini mənimsəyərək tamamilə Surinama məxsus unikal Hind-Ari dilinə çevrilmişdir.',
    speechCode: null,
    audioAvailabilityNoteAz: 'Sarnami Hindustani üçün etibarlı səs yazısı/sintezi olmadığına görə təsdiqlənmiş yazılı nümunə göstərilir.',
    greetings: [
      { phrase: 'Kaise ba?', pronunciationGuideAz: 'Kayse ba?', meaningAz: 'Necəsən?' },
      { phrase: 'Sab thiek ba.', pronunciationGuideAz: 'Sab tik ba.', meaningAz: 'Hər şey yaxşıdır.' },
      { phrase: 'Dhanyavaad / Shukriya.', pronunciationGuideAz: 'Dhanyavad / Şukriya.', meaningAz: 'Təşəkkür edirəm.' },
    ],
  },
  {
    id: 'javanese',
    nameAz: 'Surinam Yava dili',
    nativeName: 'Basa Jawa Suriname',
    originAz: '1890–1939-cu illərdə Yavadan gələn müqaviləli işçilərin dilidir; İndoneziyadakı müasir yava dilindən fərqli olaraq niderland və sranan sözləri mənimsəmişdir.',
    roleAz: 'Yavalı icmanın mədəni yaddaşının, musiqisinin və nəsillərarası əlaqəsinin əsas daşıyıcısı.',
    speakersAz: 'Surinam yavalıları arasında (xüsusən Commewijne və Paramariboda), lakin gənc nəsildə Niderland dilinə keçid müşahidə olunur.',
    everydayUsageAz: 'Ailədə, slametan mərasimlərində və icma tədbirlərində işlənir; hörmət dərəcələri (ngoko/krama) qismən qorunur.',
    significanceAz: 'Cənub-Şərqi Asiyadan uzaqda yaşayan ən böyük yavadilli diasporun canlı dil abidəsidir.',
    speechCode: null,
    audioAvailabilityNoteAz: 'Surinam Yava ləhcəsi üçün mövcud olmayan səs sintezi əvəzinə təsdiqlənmiş yazılı nümunələr təqdim edilir.',
    greetings: [
      { phrase: 'Piye kabare?', pronunciationGuideAz: 'Piye kabare?', meaningAz: 'Xəbərlər nədir? / Necəsən?' },
      { phrase: 'Apik-apik wae.', pronunciationGuideAz: 'Apik-apik vae.', meaningAz: 'Çox yaxşıyam.' },
      { phrase: 'Matur nuwun.', pronunciationGuideAz: 'Matur nuvun.', meaningAz: 'Təşəkkür edirəm.' },
    ],
  },
  {
    id: 'maroon',
    nameAz: 'Maron dilləri',
    nativeName: 'Saamaka (Saramaccan) · Okanisi (Ndyuka)',
    originAz: 'XVII–XVIII əsrlərdə meşələrdə yaranmış kreol dilləridir. Ndyuka ingilis əsaslıdır, Saramaccan isə ingilis, portuqal və Qərbi Afrika (Fon, Kikongo) sözlərindən ibarət tonal dildir.',
    roleAz: 'Daxili çay icmalarının özünüidarəetmə, məhkəmə, şifahi tarix və mərasim dilləri.',
    speakersAz: '100 mindən çox Maron vətəndaşı tərəfindən həm daxili bölgələrdə, həm də şəhər məhəllələrində aktiv danışılır.',
    everydayUsageAz: 'Kənd iclaslarında ("kuutu"), musiqi və gündəlik həyatda istifadə olunur.',
    significanceAz: 'Dünyada Afrika tonal xüsusiyyətlərini bu qədər güclü qorumuş nadir kreol dillərindəndir.',
    speechCode: null,
    audioAvailabilityNoteAz: 'Saamaka və Okanisi dilləri üçün avtomatik səs sintezi dəstəklənmədiyi üçün orijinal yazılı ifadələr verilir.',
    greetings: [
      { phrase: 'U weki oo! (Ndyuka)', pronunciationGuideAz: 'U veki oo!', meaningAz: 'Sabahınız xeyir! (Oyanmısınızmı?)' },
      { phrase: 'Un de bunu? (Saramaccan)', pronunciationGuideAz: 'Un de bunu?', meaningAz: 'Yaxşısınızmı?' },
      { phrase: 'Gaan tangi! (Ndyuka/Saramaccan)', pronunciationGuideAz: 'Qaan tanqi!', meaningAz: 'Böyük təşəkkür!' },
    ],
  },
  {
    id: 'indigenous',
    nameAz: 'Yerli xalqların dilləri',
    nativeName: 'Lokono · Kari’na · Trio · Wayana',
    originAz: 'Cənubi Amerikanın iki böyük yerli dil ailəsinə — Aravak (Lokono) və Karib (Kari’na, Trio, Wayana, Akurio) ailələrinə mənsubdur.',
    roleAz: 'Yerli xalqların ekoloji biliklərinin, şifahi ədəbiyyatının və kimliyinin əsasıdır.',
    speakersAz: 'Ümumilikdə bir neçə min nəfər danışır; UNESCO-nun Təhlükə Altında Olan Dillər Atlasına daxil edilmişdir.',
    everydayUsageAz: 'Daxili kəndlərdə (Trio, Wayana) gündəlik ünsiyyət güclü qalsa da, sahil bölgələrində (Lokono, Kari’na) Niderland və Sranan Tonqo əvəzləmə təzyiqi yaradır.',
    significanceAz: 'Ölkənin coğrafi adlarının və tropik flora-fauna terminlərinin mənbəyidir.',
    speechCode: null,
    audioAvailabilityNoteAz: 'Təsdiqlənmiş audio yazılar olmadığından yalnız etibarlı linqvistik nümunələr təqdim olunur.',
    greetings: [
      { phrase: 'Buiti binafa (Lokono)', pronunciationGuideAz: 'Buiti binafa', meaningAz: 'Sabahınız xeyir' },
      { phrase: 'Ero mo’ko (Kari’na)', pronunciationGuideAz: 'Ero moko', meaningAz: 'Salam / Budur mən buradayam' },
    ],
  },
  {
    id: 'chinese',
    nameAz: 'Çin dilləri',
    nativeName: 'Hakka (Kejia) · Kanton · Mandarin',
    originAz: '1853-cü ildən etibarən gəlmiş Hakka miqrantlarının dili və müasir dövrün Mandarin/Kanton dilləri.',
    roleAz: 'Çin-Surinam icmasının ailə, mədəni cəmiyyət və biznes şəbəkələrində işlədilir.',
    speakersAz: 'Surinamdakı köhnə Hakka nəsilləri ilə son illərdə gəlmiş yeni Mandarin dilli miqrantlar arasında fərq mövcuddur.',
    everydayUsageAz: 'Çin mətbuatında (məsələn, tarixi "Kong Ngie Tong Sang" qəzetləri), mədəni assosiasiyalarda və ticarətdə.',
    significanceAz: 'Surinam cəmiyyətində Asiya mədəniyyətinin çoxqatlı tarixini əks etdirir.',
    speechCode: 'zh-CN',
    audioAvailabilityNoteAz: 'Standart Mandarin (zh-CN) üçün brauzer səs sintezi dəstəyi aktivdir; tarixi Hakka ləhcəsi üçün yazılı nümunə verilir.',
    greetings: [
      { phrase: 'Nǐ hǎo (Mandarin)', pronunciationGuideAz: 'Ni hao', meaningAz: 'Salam' },
      { phrase: 'Ngai ho (Hakka)', pronunciationGuideAz: 'Nqay ho', meaningAz: 'Yaxşıyam / Salam' },
      { phrase: 'Xièxie (Mandarin)', pronunciationGuideAz: 'Şye-şye', meaningAz: 'Təşəkkür edirəm' },
    ],
  },
];
