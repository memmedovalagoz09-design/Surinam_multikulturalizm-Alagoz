import type { BibliographyEntry } from '../types/artifacts';
import { ASSET_IMAGES } from './surinameData';

// ARTIFACT 06 — DİNİ ABİDƏLƏRİN AÇIQCALARI
export interface ReligiousPostcard {
  id: string;
  faithAz: string;
  landmarkNameAz: string;
  locationAz: string;
  imageUrl: string;
  attributionAz?: string;
  motifColor: string;
  share2012Note: string;
  frontCaptionAz: string;
  historyAz: string;
  coexistenceSignificanceAz: string;
  criticalNoteAz: string;
}

export const RELIGIOUS_POSTCARDS: ReligiousPostcard[] = [
  {
    id: 'islam_judaism',
    faithAz: 'İslam və İudaizm · Keyzerstraat qonşuluğu',
    landmarkNameAz: 'Keyzerstraat Məscidi və Neveh Shalom Sinaqoqu',
    locationAz: 'Keyzerstraat, Paramaribo',
    imageUrl: ASSET_IMAGES.mosqueSynagogue,
    motifColor: '#1f4e3d',
    share2012Note: 'İslam: 13,9% (ABS 2012) · İudaizm: kiçik tarixi icma (~200 nəfər)',
    frontCaptionAz: 'Eyni küçədə yan-yana dayanan məscid və sinaqoq — dünya miqyasında nadir dinlərarası qonşuluq nümunəsi.',
    historyAz:
      'Neveh Shalom (Aşkenazi) Sinaqoqu 1723-cü ildə əsası qoyulmuş və bugünkü ağac binası 1835–1837-ci illərdə tikilmişdir (döşəməsi ənənəvi olaraq ağ qumla örtülüdür). Onun düz qonşuluğunda yerləşən Keyzerstraat Məscidi (Surinam İslam Assosiasiyası) XX əsrin əvvəlindən ibadət məkanı kimi fəaliyyət göstərir, mövcud ağ və qızılı minarəli binası isə 1984-cü ildə ucaldılmışdır.',
    coexistenceSignificanceAz:
      'İki ibadət evi sadəcə fiziki olaraq yan-yana deyil, həm də praktiki əməkdaşlıq edir: böyük bayramlarda avtomobil dayanacaqlarını paylaşır, icma liderləri qarşılıqlı təbriklərdə və Dinlərarası Şurada (IRIS — Interreligieuze Raad in Suriname) birgə iştirak edirlər.',
    criticalNoteAz:
      'Qanunvericiliklə (1987 Konstitusiyası, Maddə 18) dini azadlıq tam təmin olunsa da, dini icmalar arasında tarixi siyasi rəqabət epizodları və qlobal münaqişələrin yaratdığı həssaslıqlar dialoq yolu ilə idarə olunur.',
  },
  {
    id: 'christianity',
    faithAz: 'Xristianlıq',
    landmarkNameAz: 'Müqəddəs Pyotr və Pavel Kafedralı',
    locationAz: 'Henck Arronstraat, Paramaribo',
    imageUrl: ASSET_IMAGES.cathedral,
    motifColor: '#8b2635',
    share2012Note: 'Xristianlıq: 48,4% (26,8% Protestant/digər · 21,6% Katolik · ABS 2012)',
    frontCaptionAz: '1885-ci ildə təqdis edilmiş və Qərb yarımkürəsinin ən böyük taxta kilsələrindən biri sayılan neo-qotik kafedral.',
    historyAz:
      'Tamamilə yerli Surinam sidr və tropik sərt ağaclarından inşa edilmiş kafedral 1885-ci ildə açılmışdır. XVIII əsrdən etibarən Moraviya Qardaşlığı (EBG) və Katolik missiyaları həm kreol, həm də daxili maron və yerli kəndlərdə məktəblər və kilsələr yaratmışdır.',
    coexistenceSignificanceAz:
      'Müxtəlif xristian məzhəbləri (Katolik, Moraviya, Lüteran, Pentekostal) ölkənin təhsil və sosial xidmət şəbəkəsinin mühüm hissəsini təşkil edir.',
    criticalNoteAz:
      'Tarixən xristian missioner təhsili yerli və afrikalı inanclara münasibətdə assimilyasiya təzyiqi yaratmışdır; müasir dövrdə isə yeni evangelist cərəyanların sürətli yayılması ənənəvi icmadaxili balansları dəyişir.',
  },
  {
    id: 'hinduism',
    faithAz: 'Hinduizm',
    landmarkNameAz: 'Arya Dewaker Məbədi və Sanatana Dharma Mandirləri',
    locationAz: 'Johan Adolf Pengelstraat, Paramaribo',
    imageUrl: ASSET_IMAGES.aryaDewaker,
    attributionAz: 'Foto: Mark Ahsmann · Wikimedia Commons (CC BY-SA 3.0)',
    motifColor: '#c06c28',
    share2012Note: 'Hinduizm: 22,3% (ABS 2012)',
    frontCaptionAz: 'Səkkizbucaqlı memarlığı ilə seçilən Arya Dewaker Məbədi (2001) və ölkə boyu yayılan mandirlər.',
    historyAz:
      '1873-cü ildən Hindistandan gələn müqaviləli işçilərlə birlikdə Surinamda Hinduizm iki əsas istiqamətdə inkişaf etdi: ənənəvi Sanatana Dharma (təxminən 80%) və islahatçı Arya Samaj (~16–20%). 2001-ci ildə açılan Arya Dewaker məbədi bütlərsiz, hamı üçün açıq səkkizguşəli zalı ilə tanınır.',
    coexistenceSignificanceAz:
      'Hindu bayramları olan Phagwa və Diwali 1970–1980-ci illərdən etibarən bütün ölkə üzrə rəsmi dövlət bayramı statusu almışdır.',
    criticalNoteAz:
      'Surinamda kasta sistemi Hindistandakı qədər sərt qalmasa da, sosial-mədəni institutların və dövlət subsidiyalarının məzhəblərarası bölgüsü zamanı debatlar yaşanır.',
  },
  {
    id: 'indigenous_maroon',
    faithAz: 'Yerli və Maron ruhani ənənələri (Winti və Piai)',
    landmarkNameAz: 'Meşə, çay və əcdad ruhani irsi',
    locationAz: 'Daxili bölgələr və Paramaribo',
    imageUrl: ASSET_IMAGES.crafts,
    motifColor: '#2f5d42',
    share2012Note: 'Rəsmi qeyd: ~1,8–2,1% (lakin praktikada xristian icmalarda da sintez şəklində yaşanır)',
    frontCaptionAz: 'Təbiətə, əcdadlara və mənəvi tarazlığa söykənən köklü ruhani sistemlər.',
    historyAz:
      'Winti — Qərbi Afrika inanclarından qaynaqlanan, təbiət ruhları ("winti") və əcdadlarla harmoniyanı əsas tutan Afro-Surinam ruhani fəlsəfəsidir. Yerli Piai (şaman) ənənəsi isə Amazon meşəsinin canlı mənəvi ekologiyasına söykənir.',
    coexistenceSignificanceAz:
      'Winti rəsmi siyahıyaalmalarda kiçik faiz görünsə də, Surinam musiqisi, dili, xalq təbabəti və mədəni kimliyində dərin yer tutur.',
    criticalNoteAz:
      'Hüquqi reallıq və sosial gerçəklik fərqi: Müstəmləkə qanunvericiliyi Winti mərasimlərini ("afgoderij" adı ilə) 1970-ci illərədək qadağan etmişdi. Bu gün konstitusiya azadlıq versə də, əsas dinlərdən fərqli olaraq Winti və yerli inanclar hələ də bəzən sosial stiqma ilə üzləşir və dövlət tərəfindən bərabər maliyyə/institusional dəstək almır.',
  },
];

export const RELIGIOUS_OVERVIEW = {
  legalVsRealityAz:
    'Surinamın 1987-ci il Konstitusiyasının 18-ci maddəsi din və etiqad azadlığını təmin edir. Xristian, Hindu və İslam bayramlarının rəsmi dövlət tətilinə çevrilməsi qanuni bərabərliyin mühüm nailiyyətidir. Lakin gündəlik sosial reallıqda iki məsələ diqqət çəkir: (1) rəsmi siyahıyaalmada tək seçimli sual ikili/sinkretik inancları tam əks etdirmir; (2) Winti və yerli ruhani ənənələr tarixi qadağaların yaratdığı ictimai ön mühakimələrdən hələ tam azad deyil.',
  sources: [
    'ABS Suriname (2012), Siyahıyaalma — Dini mənsubiyyət cədvəlləri.',
    'Constitutie van de Republiek Suriname (1987), Maddə 8 və Maddə 18.',
    'U.S. Department of State, International Religious Freedom Report: Suriname (2022–2023).',
    'Wikimedia Commons — Mark Ahsmann (CC BY-SA 3.0): "Paramaribo, Arya Dewaker Hindu Temple1.JPG".',
  ],
};

// ARTIFACT 07 — FESTİVAL DƏVƏTNAMƏLƏRİ
export interface FestivalInvitation {
  id: string;
  nameAz: string;
  communityAz: string;
  dateRuleAz: string;
  colorScheme: { bg: string; accent: string; ink: string };
  originsAz: string;
  meaningAz: string;
  traditionsAz: string;
  attireFoodMusicAz: string;
  societalRoleAz: string;
}

export const FESTIVAL_INVITATIONS: FestivalInvitation[] = [
  {
    id: 'phagwa',
    nameAz: 'Phagwa (Holi)',
    communityAz: 'Hindustanlı icma və bütün ölkə',
    dateRuleAz: 'Fevral–Mart (Ay təqvimi) · Rəsmi milli bayram',
    colorScheme: { bg: '#fff5ee', accent: '#c93b6e', ink: '#3b1525' },
    originsAz: 'Şimali Hindistandan 1873-cü ildən gələn müqaviləli işçilərin gətirdiyi qədim bahar və bərabərlik festivalıdır.',
    meaningAz: 'Yaxşılığın şər üzərində qələbəsi, baharın gəlişi və insanlar arasındakı sosial fərqlərin rənglər altında silinməsini ifadə edir.',
    traditionsAz: 'Meydanlarda ("Palmentuin" və məhəllələrdə) insanlar bir-birinin üzərinə rəngli toz ("abir"/"gulal") və ətirli su səpirlər.',
    attireFoodMusicAz: 'Ağ pambıq geyimlər (rənglərin aydın görünməsi üçün), qulab camun və barra şirniyyatları, chowtal xor nəğmələri və dholak ritmləri.',
    societalRoleAz: '1970-ci ildən milli bayramdır; bu gün kreollar, yavalılar, maronlar və çinlilər də küçələrdə aktiv iştirak edir.',
  },
  {
    id: 'keti_koti',
    nameAz: 'Keti Koti (1 İyul — Azadlıq Günü)',
    communityAz: 'Kreol və Maron icmaları · Ümummilli anım',
    dateRuleAz: '1 İyul (1863-cü il köləliyin ləğvi şərəfinə) · Rəsmi milli bayram',
    colorScheme: { bg: '#fbf6ec', accent: '#1f4e3d', ink: '#14261c' },
    originsAz: 'Sranan Tonqo dilində "zəncirlərin qırılması" deməkdir; 1 iyul 1863-cü ildə köləliyin rəsmi ləğvini anır.',
    meaningAz: 'İnsan ləyaqəti, azadlıq mübarizəsi və əcdadların xatirəsinə ehtiram günüdür.',
    traditionsAz: 'Paramariboda "Kwakoe" heykəli qarşısında mərasimlər, tarixi yürüşlər və azadlıq sərgiləri keçirilir.',
    attireFoodMusicAz: 'Rəngarəng ənənəvi "koto" paltarları və mənalı "angisa" baş örtükləri, "pangi" parçaları, Heri Heri yeməyi (yer kökü, banan, duzlu balıq), kaseko musiqisi.',
    societalRoleAz: 'Tarixi ədalət və kolonial yaddaşla üzləşmə baxımından ölkənin ən əhəmiyyətli vətəndaş günüdür.',
  },
  {
    id: 'diwali',
    nameAz: 'Diwali (İşıqlar Bayramı)',
    communityAz: 'Hindu icması',
    dateRuleAz: 'Oktyabr–Noyabr (Kartik ayı) · Rəsmi milli bayram',
    colorScheme: { bg: '#fcf6e6', accent: '#b87614', ink: '#332208' },
    originsAz: 'Hindistan mənşəli icmanın əsrlərlə yaşatdığı ən mühüm işıq və yenilənmə bayramıdır.',
    meaningAz: 'İşığın qaranlıq, biliyin cəhalət üzərində zəfərini simvolizə edir.',
    traditionsAz: 'Evlərin eyvanlarında, pilləkənlərdə və Paramaribonun Müstəqillik meydanında minlərlə gil çıraq ("diya") yandırılır.',
    attireFoodMusicAz: 'Sari və kurta geyimləri, vegetarian bayram süfrəsi və parsad şirniyyatları, klassik bhajan ilahiləri.',
    societalRoleAz: '2010-cu illərdən paytaxt meydanında ucaldılan nəhəng "Diva" çırağı bütün icmaların ziyarət etdiyi ortaq şəhər mənzərəsinə çevrilib.',
  },
  {
    id: 'eid',
    nameAz: 'Ramazan Bayramı (Eid al-Fitr)',
    communityAz: 'Yavalı və Hindustanlı müsəlmanlar',
    dateRuleAz: 'Hicri Şəvval ayının 1-i · Rəsmi milli bayram',
    colorScheme: { bg: '#f2f7f4', accent: '#256047', ink: '#10291e' },
    originsAz: 'Surinamın həm Yava, həm də Hindistan mənşəli müsəlman icmaları tərəfindən yaşadılan müqəddəs bayramdır.',
    meaningAz: 'Orucluq ayının tamamlanması, bağışlama ("maaf lahir batin"), paylaşma və qonşuluq həmrəyliyi.',
    traditionsAz: 'Səhər bayram namazı, yaşlıları ziyarət, qonşulara — etnik və dini mənsubiyyətindən asılı olmayaraq — bayram payı göndərmək.',
    attireFoodMusicAz: 'Ənənəvi ağ və bayram geyimləri (baju koko, kebaya, şalvar-kamiz), sawine (şirin vermişel deserti), satay və roti.',
    societalRoleAz: 'Müsəlman qonşuların qeyri-müsəlman dostları ilə süfrə paylaşması Surinam multikulturalizminin gündəlik bağını gücləndirir.',
  },
  {
    id: 'christmas',
    nameAz: 'Milad (Kerstfeest) və Köhnə İl Gecəsi (Owru Yari)',
    communityAz: 'Xristian icmalar və bütün şəhər əhalisi',
    dateRuleAz: '25–26 Dekabr və 31 Dekabr · Rəsmi milli bayram',
    colorScheme: { bg: '#fbf3f3', accent: '#8b2635', ink: '#2d0c12' },
    originsAz: 'Xristian ənənəsi ilə tropik Surinam şəhər mədəniyyətinin qovuşması.',
    meaningAz: 'Sülh, ailə birliyi və köhnə ilin pisliklərindən təmizlənmə.',
    traditionsAz: '31 dekabrda Paramaribo mərkəzində "Pagara Estafette" — qırmızı atəşfəşanlıq zolaqları ilə pis ruhların qovulması ənənəsi Çin və Kreol mədəniyyətlərinin birgə sintezidir.',
    attireFoodMusicAz: 'Şəhər bayram geyimləri, sobada bişirilmiş "Pom" və "Pastei", kaseko və gospel musiqisi.',
    societalRoleAz: '"Owru Yari" günü ölkənin ən böyük ictimai birgə şənliyinə çevrilir.',
  },
  {
    id: 'chinese_new_year',
    nameAz: 'Çin Yeni İli (Ay Təqvimi)',
    communityAz: 'Çin-Surinam icması və ümummilli qeyd',
    dateRuleAz: 'Yanvar–Fevral (Ay təqvimi) · 2014-dən rəsmi milli bayram',
    colorScheme: { bg: '#fdf4f0', accent: '#a82828', ink: '#330d0d' },
    originsAz: '1853-cü ildən Surinama gəlmiş Çin icmasının mədəni irsi.',
    meaningAz: 'Uğur, bərəkət, ailə ahəngi və yeni başlanğıc.',
    traditionsAz: 'Şir və əjdaha rəqsləri, qırmızı zərflər ("hongbao") və fənər bəzəkləri.',
    attireFoodMusicAz: 'Qırmızı və qızılı ənənəvi geyimlər, nian gao (düyü tortu), bami və dim sum, ənənəvi zərb və sinc musiqisi.',
    societalRoleAz: '2014-cü ildən rəsmi dövlət bayramı kimi tanınması kiçik icmaların dövlət səviyyəsində hörmət gördüyünü göstərir.',
  },
  {
    id: 'marowijne_indigenous',
    nameAz: 'Yerli Xalqlar Günü və Yava Bado / Maron Günü',
    communityAz: 'Yerli xalqlar, Maronlar və Yavalılar',
    dateRuleAz: '9 Avqust (Yerli Xalqlar Günü) · 10 Oktyabr (Maron Günü) · İyul-Avqust (Bado)',
    colorScheme: { bg: '#f3f7f2', accent: '#3d5a3b', ink: '#182417' },
    originsAz: '9 avqust BMT-nin Beynəlxalq Yerli Xalqlar Günü, 10 oktyabr isə 1760-cı il Ndyuka sülh müqaviləsinin ildönümüdür.',
    meaningAz: 'Müstəqil tarixin, meşə mədəniyyətinin, Yava gəlişinin (9 avqust həm də ilk Yava gəmisinin gəliş günüdür) və hüquqi bərabərliyin tanıdılması.',
    traditionsAz: 'Qamelan konsertləri, Maron mədəni yürüşləri, yerli xalqların səbətçilik, oxatma və ənənəvi rəqs festivalları.',
    attireFoodMusicAz: 'Loincloth/kweyu və panqi geyimləri, kasava çörəyi, saoto və afingi şorbaları, apinti barabanı və qamelan.',
    societalRoleAz: 'Bu günlər tarixən marginallaşdırılmış daxili icmaların səslərinin paytaxtda eşidilməsinə xidmət edir.',
  },
];

// ARTIFACT 08 — MİLLİ MƏTBƏX RESEPT KARTLARI
export interface RecipeCard {
  id: string;
  dishNameAz: string;
  originTagAz: string;
  prepTimeAz: string;
  ingredientsAz: string[];
  methodAz: string;
  historyAz: string;
  multiculturalLinkAz: string;
}

export const RECIPE_CARDS: RecipeCard[] = [
  {
    id: 'roti',
    dishNameAz: 'Surinam Rotisi (Dahlpuri & Masala)',
    originTagAz: 'Hindustanlı mənşəli · Ümummilli mətbəx tacı',
    prepTimeAz: '60 dəq',
    ingredientsAz: [
      'Ələnmiş buğda unu, sarı mərcimək (split peas), cirə və sarımsaq (Roti lavaşı üçün)',
      'Toyuq və ya ördək əti, kartof, uzun lobya (kousenband)',
      'Surinam garam masala ədviyyat qarışığı, zərdəçal, soğan, Madame Jeanette istiotu',
    ],
    methodAz:
      'Qaynadılıb əzilmiş sarı mərcimək və cirə ilə doldurulmuş xəmir nazik yayılaraq tava ("tawa") üzərində yağlanıb bişirilir. Yanında masala ədviyyatında qovrulmuş toyuq, kartof və lobya ilə süfrəyə verilir; ənənəvi olaraq əllə yeyilir.',
    historyAz:
      '1873-cü ildən Hindistanın Bhojpuri bölgəsindən gətirilmiş "dahlpuri roti" resepti Surinamda yerli tərəvəzlər (kousenband lobyası) və yerli acı bibər (Madame Jeanette) ilə sintez olunaraq unikallaşmışdır.',
    multiculturalLinkAz:
      'Bu gün Paramaribonun istənilən küçəsində həm hindustanlı, həm kreol, həm də yavalı ailələrin ən çox sifariş etdiyi ortaq yeməkdir.',
  },
  {
    id: 'pom',
    dishNameAz: 'Pom (Surinamın Ziyafət Yeməyi)',
    originTagAz: 'Portuqal-Yəhudi və Kreol kulinariya sintezi',
    prepTimeAz: '90 dəq',
    ingredientsAz: [
      'Rəndələnmiş pomtayer kökü (Xanthosoma sagittifolium)',
      'Marine edilmiş toyuq əti, təzə portağal və limon şirəsi',
      'Pomidor, soğan, kərəviz, qara istiot və pikkalilli sousu',
    ],
    methodAz:
      'Limon və portağal şirəsi ilə turşulandırılmış rəndələnmiş pomtayer kökü qovrulmuş ədviyyatlı toyuğun üzərinə və altına qat-qat düzülür, sobada üstü qızılı qabıq bağlayana qədər bişirilir.',
    historyAz:
      'XVII–XVIII əsrlərdə Portuqal-Yəhudi plantasiya ailələrinin kartof əvəzinə yerli "tayer" kökündən hazırladığı reseptin afro-surinamlı aşpazlar tərəfindən təkmilləşdirilməsi ilə yaranmışdır.',
    multiculturalLinkAz:
      'Yəhudi kulinariya texnikası, yerli tropik kök bitkisi və Kreol ədviyyat zövqünün bir nimçədə birləşməsidir; ad günü və Milad süfrələrinin əvəzolunmazıdır.',
  },
  {
    id: 'saoto',
    dishNameAz: 'Saoto Şorbası (Soto)',
    originTagAz: 'Yava-Surinam mətbəxi',
    prepTimeAz: '50 dəq',
    ingredientsAz: [
      'Toyuq bulyonu, zəncəfil, laos (qalanqal), limon otu (sereh), salam yarpağı',
      'Didilmiş toyuq əti, qaynadılmış yumurta, soya cücərtisi (tauge)',
      'Qızardılmış nazik kartof çöpü, qızardılmış vermişel, ketjap manis (şirin soya sousu)',
    ],
    methodAz:
      'Ətirli zəncəfil və limon otu bulyonu qaynadılır. Kasalara əvvəlcə soya cücərtisi, xırtıldayan kartof, toyuq və yumurta qoyulur, üzərinə qaynar bulyon tökülür və sambal ilə verilir.',
    historyAz:
      'İndoneziyanın "Soto Ayam" şorbasının Surinam yavalıları tərəfindən yerli inqrediyentlərlə — xüsusən xırtıldayan qızardılmış kartof əlavəsi ilə yenidən yaradılmış formasıdır.',
    multiculturalLinkAz:
      'Paramaribo və Niderlanddakı "warung" (Yava ailə restoranları) şəbəkəsi vasitəsilə bütün Surinam vətəndaşlarının sevimli şorbasına çevrilmişdir.',
  },
  {
    id: 'moksi_alesi',
    dishNameAz: 'Moksi Alesi (Qarışıq Düyü)',
    originTagAz: 'Kreol və Maron mətbəxi · "Birlikdə bişən düyü"',
    prepTimeAz: '45 dəq',
    ingredientsAz: [
      'Uzundənəli düyü, qara gözlü lobya (black-eyed peas) və ya sarı/qırmızı lobya',
      'Duzlu mal əti və ya hisə verilmiş balıq, hindqozu südü',
      'Kəklikotu, ətirli istiot, soğan və tomat',
    ],
    methodAz:
      'Lobya və hisə verilmiş balıq/ət ədviyyatlarla qovrulur, üzərinə düyü və hindqozu südü əlavə olunaraq vam odda birlikdə dəmlənir.',
    historyAz:
      'Adı Sranan Tonqoda hərfi olaraq "qarışıq düyü" deməkdir; plantasiya dövründə əldə olan müxtəlif ərzaqların bir qazanda ahəngdar bişirilməsindən yaranıb.',
    multiculturalLinkAz:
      'Tez-tez "Surinam multikulturalizminin kulinariya metaforası" kimi təsvir olunur: hər inqrediyent öz dadını qoruyur, amma birlikdə yeni bir dad yaradır.',
  },
  {
    id: 'nasi_bami',
    dishNameAz: 'Nasi Goreng və Surinam Bamisi',
    originTagAz: 'Yava-Çin-Surinam sintezi',
    prepTimeAz: '35 dəq',
    ingredientsAz: [
      'Soyumuş bişmiş düyü (Nasi) və ya yumurta əriştəsi (Bami)',
      'Ketjap manis (şirin soya sousu), sarımsaq, soğan, trassi (krevet pastası)',
      'Qovrulmuş toyuq, xiyar turşusu (zuurgoed) və qızardılmış banan (bakabana)',
    ],
    methodAz:
      'Yüksək odda sarımsaq və ədviyyatlarla qovrulmuş düyü və ya əriştə şirin soya sousu ilə rənglənir, yanında ədviyyatlı toyuq və turşuya qoyulmuş xiyar ilə verilir.',
    historyAz:
      'Çin əriştə ənənəsi ilə Yava ədviyyatlarının Surinam mətbəxində kəsişməsindən doğmuşdur; bu gün evlərdə və küçə kafelərində gündəlik əsas yeməklərdəndir.',
    multiculturalLinkAz:
      'Xiyar turşusu (zuurgoed) və sambal əlavələri Yava, Çin və Kreol zövqlərinin birgə məhsuludur.',
  },
  {
    id: 'bara_pastei',
    dishNameAz: 'Bara və Pastei',
    originTagAz: 'Hindustanlı (Bara) & Kreol-Avropa (Pastei)',
    prepTimeAz: '40 dəq',
    ingredientsAz: [
      'Bara: maş lobyası (urdi), un, tayer yarpağı (tajerblad), cirə, sarımsaq',
      'Pastei: kövrək xəmir qabığı, didilmiş toyuq, yaşıl noxud, turşu (kapri/zeytun)',
    ],
    methodAz:
      'Bara xəmiri ədviyyatlar və xırda doğranmış tayer yarpağı ilə yoğrulub qızmar yağda qızardılır. Pastei isə kərə yağlı kövrək xəmir içində turşulu toyuq içliyi ilə sobada bişirilir.',
    historyAz:
      'Bara Hindistanın "vada" qəlyanaltısının Surinam tayer yarpağı ilə yerliləşdirilmiş formasıdır; Pastei isə Niderland/Portuqal piroqunun Kreol bayram mətbəxinə uyğunlaşdırılmış variantıdır.',
    multiculturalLinkAz:
      'Hər iki qəlyanaltı Paramariboda eyni süfrədə yan-yana təqdim olunur — biri Hindistan, digəri Avropa-Kreol xəttindən gələn ortaq ləzzətdir.',
  },
];

// ARTIFACT 09 — SURİNAM DOLLARI (SRD)
export const CURRENCY_CONTENT = {
  disclaimerBannerAz: 'SUVERENİR — ÖDƏNİŞ VASİTƏSİ DEYİL',
  currencyNameAz: 'Surinam Dolları (SRD · ISO kodu: SRD)',
  introducedAz: '1 yanvar 2004-cü ildə Surinam quldeninin (SRG) əvəzinə 1:1000 nisbəti ilə dövriyyəyə buraxılmışdır.',
  issuerAz: 'Centrale Bank van Suriname (CBvS — Surinam Mərkəzi Bankı).',
  verifiedDesignFactsAz:
    'CBvS tərəfindən buraxılmış real Surinam əskinasları (2004–2019 seriyası və 2024 yeni nəsil seriyası) konkret bir etnik qrupun deyil, bütün vətəndaşların ortaq dəyərlərini — Surinamın tarixi Paramaribo memarlığını (Prezident Sarayı, Mərkəzi Bank binası), tropik flora və faunasını (milli orkideyalar, tukansayağı quşlar, kəpənəklər) təsvir edir. Aşağıda gördüyünüz 3D model real pulun surəti deyil, bu rəmzi yanaşmanı izah edən tədris suveniridir.',
  symbolismPointsAz: [
    {
      titleAz: 'Neytral coğrafi və təbii rəmzlər',
      bodyAz:
        'Çoxetnikli cəmiyyətlərdə milli valyuta tez-tez mübahisə mövzusuna çevrilə bilər. Surinam Mərkəzi Bankı hər hansı bir etnik qrupun siyasi liderini önə çıxarmaq əvəzinə, ölkənin ortaq ekoloji irsini (Amazon meşələri, nadir orkideyalar, tropik quşlar) və bütün icmaların yaratdığı tarixi şəhər irsini əsas simvol seçmişdir.',
    },
    {
      titleAz: 'Dövlət gerbi və şüar',
      bodyAz:
        'Əskinas və sikkələrdə əks olunan Surinam Gerbinin mərkəzindəki qızıl ulduz beş qitədən gələn xalqları, gəmi ticarət və tarixi yolu, iki yerli əsgər/vətəndaş fiquru isə birliyi təmsil edir. Latınca şüar: "Justitia – Pietas – Fides" (Ədalət – Mərhəmət – Sədaqət).',
    },
    {
      titleAz: 'Sikkə dəsti (Sent və Dollar)',
      bodyAz:
        '1, 5, 10, 25, 100 və 250 sentlik (1 SRD = 100 sent) sikkələrdə Surinamın kənd təsərrüfatı və dövlət gerbi motivləri yer alır. 2020-ci illərin inflyasiyası fonunda kiçik nominallı sikkələr gündəlik dövriyyədə nadir istifadə edilsə də, tarixi əhəmiyyətini saxlayır.',
    },
  ],
  sources: [
    'Centrale Bank van Suriname (CBvS), Banknotes & Coins of Suriname rəsmi arxiv məlumatları (2004–2024).',
    'Suriname Coat of Arms & National Symbols — Government of the Republic of Suriname.',
  ],
};

// ARTIFACT 10 — MƏXFİ DOSYE (MULTİKULTURALİZMİN GÖRÜNMƏYƏN TƏRƏFİ)
export interface DossierDocument {
  id: string;
  numberLabel: string;
  titleAz: string;
  keyTopicsAz: string[];
  paragraphsAz: string[];
  evidenceBoxAz?: string;
}

export const DOSSIER_CONTENT = {
  stampText: 'MƏXFİ DOSYE',
  subtitleAz: 'Multikulturalizmin görünməyən tərəfi — Tənqidi akademik təhlil',
  documents: [
    {
      id: 'constitution_equality',
      numberLabel: 'SƏNƏD A · HÜQUQ VƏ DÖVLƏT',
      titleAz: 'Konstitusiya çərçivəsi, dini azadlıq və bərabərlik',
      keyTopicsAz: ['1987 Konstitusiyası', 'Maddə 8 (Qeyri-diskriminasiya)', 'Maddə 18 (Din azadlığı)'],
      paragraphsAz: [
        'Surinam Respublikasının 1987-ci il Konstitusiyasının 8-ci maddəsi bütün şəxslərin qanun qarşısında bərabərliyini və doğum, cins, irq, dil, din, təhsil, siyasi baxış və ya sosial mənşəyə görə hər cür ayrı-seçkiliyin qadağan edildiyini birmənalı şəkildə bəyan edir. 18-ci maddə isə din və etiqad azadlığını təmin edir.',
        'Hüquqi-normativ müstəvidə Surinam multietnik harmoniyanı dövlət siyasətinin əsas dayağı kimi qəbul edib: əsas dini bayramların milli tətil elan edilməsi və parlamentdə heç bir etnik qrupa rəsmi kvota tətbiq edilmədən ümumi seçki hüququnun qorunması müsbət addımlardır. Lakin qanun mətnləri ilə daxili bölgələrdə yaşayan vətəndaşların praktik hüquqa çıxışı arasında ciddi institusional boşluqlar mövcuddur.',
      ],
      evidenceBoxAz:
        'Hüquqi təsbit: Surinam 1966-cı il BMT İrqi Ayrı-seçkiliyin Bütün Formalarının Ləğvi haqqında Konvensiyasının (ICERD) və Amerika İnsan Hüquqları Konvensiyasının tərəfdaşıdır.',
    },
    {
      id: 'language_education',
      numberLabel: 'SƏNƏD B · DİL VƏ TƏHSİL',
      titleAz: 'Dil siyasəti, təhsildə bərabərsizlik və mədəni qorunma',
      keyTopicsAz: ['Təkdilli təhsil', 'Daxili məktəb tərki', 'Yerli dillərin itmə riski'],
      paragraphsAz: [
        'Ölkədə iyirmidən artıq dil danışılsa da, məktəblərdə və ali təhsildə yeganə rəsmi tədris dili Niderland dilidir. Paramaribo orta sinif ailələrində uşaqlar evdə Niderland dilini eşidərək məktəbə hazır gəlirlər. Əksinə, Sipalivini, Brokopondo və Maroveyne kimi daxili bölgələrdə uşaqların ilk dili Saramaccan, Ndyuka, Trio, Wayana və ya kəndlərdə Sarnami/Yava dilidir.',
        'Birinci sinifdən etibarən ana dilində olmayan Niderland dilində təhsil almaq məcburiyyəti daxili bölgələrdə oxuyub-anlama çətinliklərinə, aşağı imtahan nəticələrinə və məktəbi erkən tərketmə hallarının artmasına səbəb olur. UNESCO-nun məlumatına əsasən, Lokono və Kari’na kimi yerli dillər nəsildən-nəslə ötürülmə zəiflədiyinə görə nəsli kəsilmə təhlükəsi altındadır. İkidilli (ana dili + Niderland dili) pilot proqramlar mövcud olsa da, hələ ölkə miqyasında sistemləşdirilməyib.',
      ],
      evidenceBoxAz:
        'Mənbə qeydi: UNICEF və Surinam Təhsil Nazirliyinin hesabatları paytaxt ilə daxili ərazilər arasında təhsil nailiyyətləri və müəllim təminatı üzrə kəskin fərq olduğunu təsdiqləyir.',
    },
    {
      id: 'politics_ethnic',
      numberLabel: 'SƏNƏD C · SİYASƏT VƏ İCMA MÜNASİBƏTLƏRİ',
      titleAz: 'Siyasi təmsilçilik, etnik partiyalar və inteqrasiya',
      keyTopicsAz: ['Verbroederingspolitiek', 'Etnik patronaj', 'Vətəndaş inteqrasiyası'],
      paragraphsAz: [
        '1940–1950-ci illərdən etibarən Surinam siyasəti etnik əsaslı partiyalar (kreol mərkəzli NPS, hindustanlı mərkəzli VHP, yavalı mərkəzli KTPI/PL, sonralar isə maron mərkəzli ABOP və BEP) üzərində qurulmuşdur. "Verbroederingspolitiek" (qardaşlaşma siyasəti) adlanan koalisiya modeli müstəqillikdən əvvəl və sonra etnik qruplar arasında kəskin vətəndaş müharibəsinin qarşısını almaqda mühüm rol oynamışdır (1986–1992-ci illər Daxili Müharibə istisna olmaqla, hansı ki, böyük ölçüdə hərbi rejimlə Maron partizanları arasında baş vermişdi).',
        'Bununla belə, bu modelin tənqidçiləri qeyd edirlər ki, etnik koalisiyalar dövlət aparatında "etnik patronaj" (vəzifələrin və resursların icma mənsubiyyətinə görə bölüşdürülməsi) ənənəsini möhkəmləndirmiş, sosial-iqtisadi problemlərin sinfi və institusional həllini kölgədə qoymuşdur. Eyni zamanda, seçki kampaniyalarında etnik həmrəyliyə çağırışlar bəzən cəmiyyətdəki gizli stereotipləri yenidən canlandırır.',
      ],
    },
    {
      id: 'land_rights',
      numberLabel: 'SƏNƏD D · TORPAQ HÜQUQLARI VƏ EKOLOGİYA',
      titleAz: 'Yerli xalqların və Maronların kollektiv torpaq hüquqları',
      keyTopicsAz: ['Kollektiv torpaq mülkiyyəti', 'IACHR qərarları', 'Qızıl mədənləri və civə'],
      paragraphsAz: [
        'Surinam Qərb yarımkürəsində yerli və Maron icmalarının kollektiv torpaq hüquqlarını milli qanunvericilikdə hələ də tam tanımayan nadir dövlətlərdən biridir. Qanuna görə, rəsmi fərdi sənədi olmayan bütün torpaqlar "dövlət torpağı" (domeingrond) sayılır. Bu səbəbdən hökumətlər meşəqırma və qızıl/boksit mədən konsessiyalarını yerli icmaların azad, əvvəlcədən və məlumatlı razılığı (FPIC) olmadan xarici və yerli şirkətlərə verə bilmişdir.',
        'Amerikalararası İnsan Hüquqları Məhkəməsi (IACHR) 2005-ci ildə "Moiwana İcması Surinama qarşı", 2007-ci ildə "Saramaka Xalqı Surinama qarşı" və 2015-ci ildə "Kaliña və Lokono Xalqları Surinama qarşı" işlərində Surinam dövlətini kollektiv ərazi hüquqlarını tanımağa məhkum etmişdir. 2020-ci illərdə parlamentdə "Kollektiv Hüquqlar haqqında Qanun layihəsi" müzakirə edilsə də, onun tam qəbulu və tətbiqi hələ də yubanır.',
      ],
      evidenceBoxAz:
        'Fakt: Daxili bölgələrdə qeyri-formal və iri qızıl hasilatında istifadə olunan civə çay balıqlarını zəhərləyir, bu isə çay suyundan və balıqdan qidalanan yerli və Maron icmalarında ağır sağlamlıq riskləri yaradır (ILO & WHO/PAHO qiymətləndirmələri).',
    },
    {
      id: 'inequality_geography',
      numberLabel: 'SƏNƏD E · SOSİAL-İQTİSADİ VƏ COĞRAFİ BƏRABƏRSİZLİK',
      titleAz: 'Paramaribo ilə daxili bölgələr arasındakı uçurum',
      keyTopicsAz: ['Regional yoxsulluq', 'İnfrastruktur fərqi', '2020–2024 iqtisadi böhranı'],
      paragraphsAz: [
        'Surinamda multikulturalizm yalnız etnik rəngarənglikdən ibarət deyil — o, həm də kəskin coğrafi və iqtisadi bərabərsizliklə kəsişir. Sahil zolağında (Paramaribo, Wanica, Nickerie) elektrik, təmiz su, internet, xəstəxana və ali məktəb infrastrukturu cəmləndiyi halda, ölkə ərazisinin 80%-ni əhatə edən Sipalivini və daxili ərazilərdə bir çox kəndlər hələ də günəş panelləri və yağış suyundan asılıdır.',
        'Dünya Bankı və BMT İnkişaf Proqramının (UNDP) çoxölçülü yoxsulluq təhlilləri göstərir ki, daxili bölgələrdə — əsasən Maron və yerli xalqların yaşadığı rayonlarda — yoxsulluq səviyyəsi, ana-uşaq sağlamlığı riskləri və işsizlik göstəriciləri paytaxtdan qat-qat yüksəkdir. 2020-ci illərdə baş verən yüksək inflyasiya və borc böhranı sosial müdafiəyə ehtiyacı olan bu qrupları daha da həssas vəziyyətə salmışdır.',
      ],
    },
    {
      id: 'critical_evaluation',
      numberLabel: 'SƏNƏD F · NAİLİYYƏTLƏR, ÇAĞIRIŞLAR VƏ NƏTİCƏ',
      titleAz: 'Surinam multikulturalizminin tənqidi qiymətləndirilməsi və nəticə',
      keyTopicsAz: ['Müsbət nailiyyətlər', 'Struktur problemlər', 'Auditoriya müzakirə sualları'],
      paragraphsAz: [
        'NAİLİYYƏTLƏR: (1) Müstəmləkəçilik, köləlik və müqaviləli əmək travmalarından sonra dünyanın ən müxtəlif cəmiyyətlərindən birində dinc gündəlik yanaşı yaşama mədəniyyətinin qurulması; (2) Paramariboda məscid, sinaqoq, kilsə və hindu məbədlərinin bir-birinə hörmətlə qonşuluq etməsi; (3) Müxtəlif dinlərin əsas bayramlarının dövlət səviyyəsində tanınması; (4) Sranan Tonqonun bütün icmaları birləşdirən canlı dil körpüsünə çevrilməsi və milli mətbəxdə səmimi mədəni sintezin yaranması.',
        'MÜASİR ÇAĞIRIŞLAR: (1) Yerli və Maron icmalarının kollektiv torpaq hüquqlarının hüquqi təminatının gecikməsi; (2) Rəsmi təkdilli Niderland təhsilinin daxili uşaqlar üçün struktur maneə yaratması; (3) Sahil və daxili ərazilər arasında dərin sosial-iqtisadi və infrastruktur uçurumu; (4) Siyasi partiyaların hələ də etnik səfərbərlik və patronaj üzərindən fəaliyyət göstərməsi; (5) Winti və yerli inanclara qarşı tarixi stiqmanın tam aradan qalxmaması.',
        'ANALİTİK NƏTİCƏ: Surinam modeli nə "qüsursuz tropik cənnət"dir, nə də uğursuz təcrübədir. O, sübut edir ki, mədəni tolerantlıq və dinc məişət qonşuluğu (Keyzerstraat nümunəsi) böyük tarixi nailiyyətdir; lakin ədalətli multikulturalizm yalnız mədəni bayramların tanınması ilə deyil, həm də daxili icmaların torpaq, dil, təhsil və iqtisadi bərabərlik hüquqlarının real təminatı ilə mümkündür.',
      ],
      evidenceBoxAz:
        'Təqdimat üçün yekun dərs: Mədəniyyətlərin yanaşı yaşaması başlanğıcdır; onları bərabər hüquqlu gələcəkdə birləşdirmək isə davamlı dövlət və vətəndaş məsuliyyətidir.',
    },
  ] as DossierDocument[],
  discussionQuestionsAz: [
    'Surinamda Phagwa, Keti Koti, Diwali, Ramazan və Çin Yeni ilinin dövlət bayramı kimi tanınması multikulturalizmin hansı səviyyəsini göstərir — simvolik tanınmanı, yoxsa struktur bərabərliyi?',
    'Niderland dilinin yeganə rəsmi tədris dili olması ölkənin birliyinə xidmət edir, yoxsa daxili bölgələrdə yaşayan Maron və yerli uşaqlar üçün bərabərsizliyi dərinləşdirir? İkidilli təhsil modeli necə qurulmalıdır?',
    'Keyzerstraat küçəsində məscid və sinaqoqun yan-yana olması faktı ilə daxili meşələrdəki kollektiv torpaq hüquqları münaqişəsini necə uzlaşdırıb izah etmək olar?',
    'Siyasi partiyaların etnik kimliklər üzərindən koalisiya qurması (verbroederingspolitiek) sabitlik yaradır, yoxsa etnik parçalanmanı daim diri saxlayır?',
    'Azərbaycanın multikulturalizm təcrübəsi ilə Surinamın multikulturalizm təcrübəsi arasında hansı oxşar və fərqli tarixi cəhətlər görürsünüz?',
  ],
  sources: [
    'Inter-American Court of Human Rights (IACHR): Moiwana Community v. Suriname (2005); Saramaka People v. Suriname (2007); Kaliña and Lokono Peoples v. Suriname (2015).',
    'Constitutie van de Republiek Suriname (1987).',
    'UNESCO World Heritage & Atlas of the World’s Languages in Danger; UNICEF Suriname Country Reports.',
    'International Labour Organization (ILO) & World Bank Suriname Economic and Poverty Assessments.',
    'Hoefte, Rosemarijn (2014). Suriname in the Long Twentieth Century: Domination, Contestation, Globalization. Palgrave Macmillan.',
  ],
};

// TAM ƏDƏBİYYAT SİYAHISI (FINAL SƏHNƏ VƏ ÜMUMİ İSTİNADLAR)
export const COMPLETE_BIBLIOGRAPHY: BibliographyEntry[] = [
  {
    id: 'abs2012',
    authorOrOrg: 'Algemeen Bureau voor de Statistiek in Suriname (ABS)',
    year: '2013',
    title: 'Resultaten Achtste (8e) Volks- en Woningtelling in Suriname (2012)',
    publicationOrPublisher: 'Paramaribo: ABS Suriname',
    noteAz: '2012-ci il rəsmi əhali, etnik mənsubiyyət, dini və dil statistikası (son rəsmi siyahıyaalma).',
  },
  {
    id: 'wb_un_2024',
    authorOrOrg: 'World Bank & UN DESA Population Division',
    year: '2023–2024',
    title: 'World Development Indicators & World Population Prospects: Suriname',
    publicationOrPublisher: 'Washington, D.C. / New York',
    noteAz: '2023–2024-cü illər üzrə cari əhali sayı (~623–634 min), meşə örtüyü (>90%) və sosial-iqtisadi göstəricilər.',
  },
  {
    id: 'constitution1987',
    authorOrOrg: 'De Nationale Assemblée van de Republiek Suriname',
    year: '1987',
    title: 'Grondwet van de Republiek Suriname (Surinam Respublikasının Konstitusiyası)',
    publicationOrPublisher: 'Paramaribo: Staatsblad van de Republiek Suriname',
    noteAz: 'Maddə 8 (bərabərlik və ayrı-seçkiliyə qadağa) və Maddə 18 (din və etiqad azadlığı).',
  },
  {
    id: 'unesco2002',
    authorOrOrg: 'UNESCO World Heritage Centre',
    year: '2002 / 2023',
    title: 'Historic Inner City of Paramaribo & Jodensavanne Archaeological Site',
    publicationOrPublisher: 'UNESCO',
    noteAz: 'Paramaribonun taxta memarlıq irsi, Jodensavanne və təhlükə altındakı yerli dillər atlası.',
  },
  {
    id: 'iachr',
    authorOrOrg: 'Inter-American Court of Human Rights (IACHR)',
    year: '2005 / 2007 / 2015',
    title: 'Moiwana Community v. Suriname (2005); Saramaka People v. Suriname (2007); Kaliña and Lokono Peoples v. Suriname (2015)',
    publicationOrPublisher: 'San José, Costa Rica: OAS',
    noteAz: 'Yerli xalqların və Maron icmalarının kollektiv torpaq və əvvəlcədən məlumatlı razılıq hüquqları üzrə qərarlar.',
  },
  {
    id: 'hoefte2014',
    authorOrOrg: 'Hoefte, Rosemarijn',
    year: '2014',
    title: 'Suriname in the Long Twentieth Century: Domination, Contestation, Globalization',
    publicationOrPublisher: 'New York: Palgrave Macmillan',
    noteAz: 'Müqaviləli əmək tarixi, etnik koalisiya siyasəti (verbroedering), 1975 müstəqilliyi və sosial transformasiyalar.',
  },
  {
    id: 'price2011',
    authorOrOrg: 'Price, Richard',
    year: '2011',
    title: 'Rainforest Warriors: Human Rights on Trial',
    publicationOrPublisher: 'Philadelphia: University of Pennsylvania Press',
    noteAz: 'Saramaka Maron cəmiyyəti, 1762 sülh müqaviləsi və kollektiv torpaq hüququ mübarizəsi.',
  },
  {
    id: 'carlin2014',
    authorOrOrg: 'Carlin, Eithne B., Léglise, I., Migge, B. & Tjon Sie Fat, P. (Eds.)',
    year: '2014',
    title: 'In and Out of Suriname: Language, Mobility and Identity',
    publicationOrPublisher: 'Leiden: Brill',
    noteAz: 'Sranan Tonqo, Sarnami, Maron dilləri, yerli dillər, Çin miqrasiyası və çoxdillilik.',
  },
  {
    id: 'cbvs',
    authorOrOrg: 'Centrale Bank van Suriname (CBvS)',
    year: '2004–2024',
    title: 'Banknotes and Coins of the Surinamese Dollar (SRD)',
    publicationOrPublisher: 'Paramaribo: CBvS',
    noteAz: 'SRD pul vahidinin tətbiqi və rəsmi dizayn simvolikası.',
  },
  {
    id: 'ilo_unicef',
    authorOrOrg: 'International Labour Organization (ILO) & UNICEF Suriname',
    year: '2019–2023',
    title: 'Situation Analysis of Children & Indigenous/Tribal Peoples Rights in Suriname',
    publicationOrPublisher: 'Geneva / Paramaribo',
    noteAz: 'Daxili bölgələrdə təhsil dili maneələri, infrastruktur bərabərsizliyi və ətraf mühit riskləri.',
  },
  {
    id: 'natural_earth_commons',
    authorOrOrg: 'Natural Earth & Wikimedia Commons (Mark Ahsmann)',
    year: '2012 / 2024',
    title: 'Natural Earth 1:50m Cultural Vectors & Paramaribo Arya Dewaker Temple Photograph (CC BY-SA 3.0)',
    publicationOrPublisher: 'Natural Earth / Wikimedia Commons',
    noteAz: 'Tarixi miqrasiya xəritəsinin coğrafi konturları və Arya Dewaker Hindu Məbədinin sənədli fotoşəkli.',
  },
];
