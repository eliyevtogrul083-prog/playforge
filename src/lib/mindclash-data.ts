export type Bilingual = {
  az: string;
  en: string;
};

export interface Suspect {
  id: string;
  name: string;
  role: Bilingual;
  avatarColor: string;
  initials: string;
  statement: Bilingual;
  questionTime: Bilingual;
  questionDetail: Bilingual;
  isLiar: boolean;
}

export interface Clue {
  id: string;
  title: Bilingual;
  detail: Bilingual;
  tag: Bilingual;
}

export interface MindCase {
  id: string;
  title: Bilingual;
  difficulty: "easy" | "medium" | "hard";
  sceneType: "vault" | "studio" | "rooftop" | "custom";
  summary: Bilingual;
  liarCount: 1 | 2;
  clues: Clue[];
  suspects: Suspect[];
  solutionExplanation: Bilingual;
  isCustom?: boolean;
}

export const BUILTIN_CASES: MindCase[] = [
  {
    id: "midnight-vault",
    title: {
      az: "Gecəyarısı Saatı",
      en: "The Midnight Vault",
    },
    difficulty: "easy",
    sceneType: "vault",
    liarCount: 1,
    summary: {
      az: "Saat 23:40-da muzeyin şüşə vitrinindən qızıl kompas oğurlandı. İşıqlar 40 saniyəlik sönüb. Otaqdakı 6 nəfərdən 1-i yalançıdır!",
      en: "At 23:40, a golden compass vanished from the museum display. Lights went out for 40 seconds. Exactly 1 of the 6 people inside is lying!",
    },
    clues: [
      {
        id: "c1",
        tag: { az: "Kamera", en: "Camera" },
        title: { az: "Şimal Dəhlizi", en: "North Hallway" },
        detail: {
          az: "23:39-da yalnız yağışdan islanmış ayaq izləri şimal qapısından vitrinə doğru gedir.",
          en: "At 23:39, wet rainy footprints lead from the North Door straight toward the glass case.",
        },
      },
      {
        id: "c2",
        tag: { az: "Mühafizə", en: "Security" },
        title: { az: "Qırmızı Kart", en: "Keycard Log" },
        detail: {
          az: "23:40-da elektrik şkafı yalnız texniki və ya mühafizə kartı ilə açılıb.",
          en: "At 23:40, the breaker box was opened using a Technician or Security badge.",
        },
      },
      {
        id: "c3",
        tag: { az: "Əşya", en: "Evidence" },
        title: { az: "Vitrin Şüşəsi", en: "Display Glass" },
        detail: {
          az: "Şüşənin kənarında mavi rezin əlcək parçası və yağlı barmaq izi qalıb.",
          en: "A torn bit of blue latex glove and an oily smudge were left on the glass edge.",
        },
      },
    ],
    suspects: [
      {
        id: "s1",
        name: "Aysel",
        role: { az: "Kurator", en: "Curator" },
        avatarColor: "from-violet-500 to-fuchsia-500",
        initials: "AY",
        statement: {
          az: "İşıqlar sönəndə cənub divarındakı rəsmin yanında idim, heç yerə tərpənmədim.",
          en: "When the lights died, I stayed beside the painting on the south wall.",
        },
        questionTime: {
          az: "23:35-dən bəri cənub zalındaydım, yanımda bələdçi Murad da var idi.",
          en: "I was in the south gallery since 23:35; Murad the guide was right nearby.",
        },
        questionDetail: {
          az: "Çantamda yalnız qeyd dəftəri və eynək var, əlcək geyinməmişəm.",
          en: "Only my notebook and glasses are in my bag. No gloves.",
        },
        isLiar: false,
      },
      {
        id: "s2",
        name: "Murad",
        role: { az: "Bələdçi", en: "Guide" },
        avatarColor: "from-sky-500 to-blue-600",
        initials: "MU",
        statement: {
          az: "Aysellə birlikdə cənub zalında idik. İşıq gələn kimi zəngi basdım.",
          en: "I was in the south gallery with Aysel. I hit the alarm once power returned.",
        },
        questionTime: {
          az: "Saat 23:40-da fənərimi yandırdım, Aysel yerində dayanmışdı.",
          en: "At 23:40 I turned on my flashlight and saw Aysel standing right there.",
        },
        questionDetail: {
          az: "Ayaqqabılarım tamamilə qurudur, axşamdan muzeydən çıxmamışam.",
          en: "My shoes are completely dry; I haven't stepped outside all evening.",
        },
        isLiar: false,
      },
      {
        id: "s3",
        name: "Kamran",
        role: { az: "Texnik", en: "Technician" },
        avatarColor: "from-rose-500 to-orange-500",
        initials: "KA",
        statement: {
          az: "Elektrik şkafına ümumiyyətlə toxunmadım! Saat 23:38-dən qəhvə otağındaydım.",
          en: "I never touched the breaker box! I was in the break room since 23:38.",
        },
        questionTime: {
          az: "Qəhvə otağı şimal dəhlizinin arxasındadır, amma mən yağışda çölə çıxmamışam.",
          en: "The break room is past the north hall, yet I swear I never went out in the rain.",
        },
        questionDetail: {
          az: "Məndə yağ ləkəsi normaldır, alətlərlə işləyirəm. Mavi əlcəyi isə itirmişəm!",
          en: "Oil smudges are normal for my tools. Oh, and I think I misplaced my blue gloves!",
        },
        isLiar: true,
      },
      {
        id: "s4",
        name: "Leyla",
        role: { az: "Fotoqraf", en: "Photographer" },
        avatarColor: "from-emerald-500 to-teal-500",
        initials: "LE",
        statement: {
          az: "Mən qərb pəncərəsindən yağışın şəklini çəkirdim. Qaranlıqda heç nə görmədim.",
          en: "I was photographing the rain from the west window and saw nothing in the dark.",
        },
        questionTime: {
          az: "Kameramda 23:40-a aid qaranlıq kadrlar var, şkaf tərəfə getmədim.",
          en: "My camera timestamps dark frames at 23:40. I stayed away from the breaker.",
        },
        questionDetail: {
          az: "Məndə giriş kartı yoxdur, qonaq buraxılışı ilə buradayam.",
          en: "I don't even have a staff keycard — just a visitor pass.",
        },
        isLiar: false,
      },
      {
        id: "s5",
        name: "Tural",
        role: { az: "Mühafizəçi", en: "Security" },
        avatarColor: "from-amber-500 to-yellow-500",
        initials: "TU",
        statement: {
          az: "23:39-da şimal qapısında kimsəyə baxırdım, içəri keçəndə qaranlıq düşdü.",
          en: "I was checking the north door lock at 23:39 when the room went dark.",
        },
        questionTime: {
          az: "Şimal qapısını bağlamaq üçün bir addım çölə çıxdım, ona görə ayaqqabım nəmdir.",
          en: "I stepped outside briefly to latch the north door, which explains my damp boots.",
        },
        questionDetail: {
          az: "Mənim kartım vitrin alarmı sistemini açmır, yalnız çöl qapısını açır. Əlcəyim qaradır.",
          en: "My badge only unlocks the outer gate, not the breaker box. My gloves are black.",
        },
        isLiar: false,
      },
      {
        id: "s6",
        name: "Nigar",
        role: { az: "Restavrator", en: "Restorer" },
        avatarColor: "from-indigo-500 to-purple-600",
        initials: "NI",
        statement: {
          az: "Masamda heykəl təmizləyirdim. Vitrinə yaxınlaşmaq üçün səbəbim yoxdur.",
          en: "I was cleaning a sculpture at my desk. I had no reason to go near the case.",
        },
        questionTime: {
          az: "23:40-da əlimdəki fırçanı yerə qoyub sakit dayandım.",
          en: "At 23:40 I simply set my brush down and waited for the lights.",
        },
        questionDetail: {
          az: "Mən ağ pambıq əlcək istifadə edirəm, rezin əlcək yox.",
          en: "I wear white cotton gloves, never blue latex.",
        },
        isLiar: false,
      },
    ],
    solutionExplanation: {
      az: "Kamran yalançıdır! Elektrik şkafını açmaq üçün texniki kart istifadə olunub, vitrində yağ ləkəsi və mavi rezin əlcək parçası tapılıb — Kamran isə məhz mavi əlcəyini 'itirdiyini' dedi!",
      en: "Kamran is the liar! The breaker box required a Technician/Security badge, and the glass had an oily smudge plus blue latex — Kamran accidentally admitted he 'lost' his blue gloves!",
    },
  },
  {
    id: "studio-blackout",
    title: {
      az: "Canlı Yayım Sabotajı",
      en: "Studio Blackout",
    },
    difficulty: "medium",
    sceneType: "studio",
    liarCount: 2,
    summary: {
      az: "Final efirinə 2 dəqiqə qalmış əsas mikrofon kabeli kəsildi və səs faylı silindi. Bu dəfə içəridə 2 nəfər əlbir olub yalan danışır!",
      en: "Two minutes before the live finale, the main mic cable was cut and the audio track deleted. This time, 2 players are working together and lying!",
    },
    clues: [
      {
        id: "b1",
        tag: { az: "Log", en: "Log" },
        title: { az: "Kompüter Tarixçəsi", en: "PC Access Log" },
        detail: {
          az: "Səs faylı 20:14-də 'GUEST_ADMIN' şifrəsi ilə silinib.",
          en: "The track was deleted at 20:14 using the 'GUEST_ADMIN' shortcut.",
        },
      },
      {
        id: "b2",
        tag: { az: "Cihaz", en: "Tool" },
        title: { az: "Qayçı İzi", en: "Cable Cut" },
        detail: {
          az: "Kabel düz yox, solaxay kəsim kimi əyri kəsilib və üstündə qırmızı boya izi var.",
          en: "The cable shows a jagged cut with tiny specks of red nail polish or red tape.",
        },
      },
      {
        id: "b3",
        tag: { az: "Zaman", en: "Timing" },
        title: { az: "Lift Kamerası", en: "Elevator Cam" },
        detail: {
          az: "20:12–20:16 arası heç kim 4-cü mərtəbədən düşməyib — hamı studiyada olub.",
          en: "Nobody left the 4th floor between 20:12 and 20:16 — all suspects stayed on set.",
        },
      },
    ],
    suspects: [
      {
        id: "st1",
        name: "Rəşad",
        role: { az: "DJ", en: "DJ" },
        avatarColor: "from-cyan-500 to-blue-600",
        initials: "RƏ",
        statement: {
          az: "20:14-də mən artıq 1-ci mərtəbədə su alırdım, efirə hazırlaşmamışdım.",
          en: "At 20:14 I was already downstairs on the 1st floor grabbing water.",
        },
        questionTime: {
          az: "Liftlə 20:13-də düşdüm, bir də 20:17-də qayıtdım.",
          en: "I took the elevator down at 20:13 and came back at 20:17.",
        },
        questionDetail: {
          az: "Kompüterin şifrəsini bilmirəm, yalnız mikşerdən istifadə edirəm.",
          en: "I don't know the PC password — I only touch the mixer.",
        },
        isLiar: true,
      },
      {
        id: "st2",
        name: "Səbinə",
        role: { az: "Prodüser", en: "Producer" },
        avatarColor: "from-pink-500 to-rose-600",
        initials: "SƏ",
        statement: {
          az: "Səhnə arxasında qırmızı lentlə işarələr vururdum. Kompüterə yaxınlaşmadım.",
          en: "I was marking spots backstage with red tape. I never went near the PC.",
        },
        questionTime: {
          az: "20:14-də dəhlizdə Rəşadı görmədim, amma o özü dedi ki, aşağı gedib.",
          en: "I didn't see Rashad at 20:14, though he told me he went downstairs.",
        },
        questionDetail: {
          az: "Əlimdə qayçı var idi, amma yalnız qırmızı lent kəsmək üçün!",
          en: "Yes I had scissors, strictly for cutting the red stage tape!",
        },
        isLiar: true,
      },
      {
        id: "st3",
        name: "Elvin",
        role: { az: "Aparıcı", en: "Host" },
        avatarColor: "from-amber-500 to-orange-500",
        initials: "EL",
        statement: {
          az: "Mən qrim otağında mətnimi oxuyurdum, yanımda stilist Günay vardı.",
          en: "I was rehearsing lines in makeup with Gunay right beside me.",
        },
        questionTime: {
          az: "20:10-dan 20:16-a kimi güzgünün qabağından tərpənmədim.",
          en: "I didn't leave the makeup mirror from 20:10 to 20:16.",
        },
        questionDetail: {
          az: "Qayçı və ya kabel işlərindən başım çıxmır.",
          en: "I know nothing about cables or editing PCs.",
        },
        isLiar: false,
      },
      {
        id: "st4",
        name: "Günay",
        role: { az: "Stilist", en: "Stylist" },
        avatarColor: "from-emerald-500 to-teal-500",
        initials: "GÜ",
        statement: {
          az: "Elvinin pencəyini düzəldirdim. Heç nə eşitmədik.",
          en: "I was adjusting Elvin's jacket. Neither of us heard anything.",
        },
        questionTime: {
          az: "Səbinə bir ara qrim otağına gəlib 'qırmızı lent' axtardı.",
          en: "Sabina popped in briefly asking for red tape.",
        },
        questionDetail: {
          az: "Mənim fırçam və spreyim var, qayçım isə qırmızı deyil.",
          en: "I only carried brushes and hairspray.",
        },
        isLiar: false,
      },
      {
        id: "st5",
        name: "Orxan",
        role: { az: "Operator", en: "Cameraman" },
        avatarColor: "from-violet-500 to-purple-600",
        initials: "OR",
        statement: {
          az: "Kameranın fokusunu tənzimləyirdim. 20:14-də Rəşadın kölgəsini kompüterdə gördüm.",
          en: "I was checking focus. At 20:14 I spotted someone wearing headphones near the PC.",
        },
        questionTime: {
          az: "Saat 20:12-dən sonra kameranı tərk etmədim.",
          en: "I stayed behind Camera 2 after 20:12.",
        },
        questionDetail: {
          az: "Kompüterə toxunmaq mənim işim deyil.",
          en: "Audio files are outside my job.",
        },
        isLiar: false,
      },
      {
        id: "st6",
        name: "Fidan",
        role: { az: "İşıqçı", en: "Lighting" },
        avatarColor: "from-indigo-400 to-sky-500",
        initials: "Fİ",
        statement: {
          az: "Yuxarı balkonda proyektorları yoxlayırdım, aşağıdan heç nəyə əl vurmadım.",
          en: "I was up on the lighting rig testing spotlights the entire time.",
        },
        questionTime: {
          az: "20:14-də səhnənin üstündə idim, kabeli kəsə bilməzdim.",
          en: "I was physically above the stage at 20:14.",
        },
        questionDetail: {
          az: "Əlimdə yalnız işıq pultu var idi.",
          en: "I only held the DMX lighting controller.",
        },
        isLiar: false,
      },
    ],
    solutionExplanation: {
      az: "Rəşad və Səbinə əlbir olub! Lift kamerası 20:12–20:16 arası heç kimin aşağı düşmədiyini sübut edir (Rəşad yalan danışır), Səbinə isə məhz kabeldə izi qalan qırmızı lent və qayçı ilə işləyirdi!",
      en: "Rashad and Sabina worked together! The elevator cam proves nobody left the 4th floor between 20:12–20:16 (catching Rashad's lie), and Sabina used the exact red tape and scissors matched to the cut cable!",
    },
  },
  {
    id: "rooftop-drone",
    title: {
      az: "Damdakı Dron",
      en: "The Rooftop Drone",
    },
    difficulty: "hard",
    sceneType: "rooftop",
    liarCount: 1,
    summary: {
      az: "Yeni prototip dronun yaddaş kartı sınaq zamanı damdan yoxa çıxdı. Külək şərqə əsirdi. 6 nəfərdən 1-i yalan danışır!",
      en: "The memory card of a prototype drone vanished during a rooftop test. Wind blew eastward. Only 1 of the 6 people is lying!",
    },
    clues: [
      {
        id: "r1",
        tag: { az: "Hava", en: "Weather" },
        title: { az: "Külək İstiqaməti", en: "Wind Log" },
        detail: {
          az: "21:00–21:10 arası güclü külək şərqdən qərbə əsirdi və qum/toz yaratmışdı.",
          en: "Strong gusts blew dust straight from East to West between 21:00 and 21:10.",
        },
      },
      {
        id: "r2",
        tag: { az: "Dron", en: "Drone" },
        title: { az: "GPS İzi", en: "Last Ping" },
        detail: {
          az: "Yaddaş kartı saat 21:06-da dronun soyuducu dəliyindən çıxarılıb.",
          en: "The card was ejected at 21:06 right while the motors were still warm.",
        },
      },
      {
        id: "r3",
        tag: { az: "Əşya", en: "Evidence" },
        title: { az: "Kiçik Qıfıl İzi", en: "Thermal Mark" },
        detail: {
          az: "Kartı çıxaran şəxsin sağ baş barmağında yüngül istilik qızartısı olmalıdır.",
          en: "Whoever grabbed the card got a slight heat mark on their right thumb.",
        },
      },
    ],
    suspects: [
      {
        id: "d1",
        name: "Cavid",
        role: { az: "Pilot", en: "Pilot" },
        avatarColor: "from-sky-500 to-cyan-400",
        initials: "CA",
        statement: {
          az: "21:05-də dronu endirdim və pultu masaya qoydum.",
          en: "I landed the drone at 21:05 and placed the controller on the table.",
        },
        questionTime: {
          az: "Sonra kənarla danışırdım, sol əlimlə pultu saxlayırdım.",
          en: "I stood back chatting with the investor right after landing.",
        },
        questionDetail: {
          az: "Barmaqlarımda heç bir yanma yoxdur, ikisi də təmizdir.",
          en: "Both my hands are completely fine — no burn marks.",
        },
        isLiar: false,
      },
      {
        id: "d2",
        name: "Zəhra",
        role: { az: "Proqramçı", en: "Coder" },
        avatarColor: "from-violet-500 to-indigo-500",
        initials: "ZƏ",
        statement: {
          az: "Noutbukda kodu izləyirdim. Külək şərqdən əsdiyi üçün ekranıma toz doldu.",
          en: "I watched telemetry on my laptop. Dust from the east coated my screen.",
        },
        questionTime: {
          az: "21:06-da loglarda 'CARD_REMOVED' xətasını gördüm.",
          en: "I saw the 'CARD_REMOVED' alert pop up at 21:06.",
        },
        questionDetail: {
          az: "Klaviatura ilə yazırdım, drona yaxınlaşmadım.",
          en: "I never stepped away from my laptop.",
        },
        isLiar: false,
      },
      {
        id: "d3",
        name: "Bəxtiyar",
        role: { az: "Sponsor", en: "Investor" },
        avatarColor: "from-amber-400 to-orange-500",
        initials: "BƏ",
        statement: {
          az: "Cavidlə danışırdım, dronun hissələrinə toxunmaq mənlik deyil.",
          en: "I was talking with Cavid; I don't even know where the card slot is.",
        },
        questionTime: {
          az: "21:06-da çay içirdim.",
          en: "I was sipping tea at 21:06.",
        },
        questionDetail: {
          az: "Mən sağ əlimdə stəkan tuturdum, istilik izi yoxdur.",
          en: "Only warm tea in my hand — zero burn marks on my thumb.",
        },
        isLiar: false,
      },
      {
        id: "d4",
        name: "Aydan",
        role: { az: "Dizayner", en: "Designer" },
        avatarColor: "from-pink-500 to-rose-500",
        initials: "AY",
        statement: {
          az: "Mən şərq küncündə dronun korpusunu çəkirdim, üzüm qərbə baxırdı.",
          en: "I was sketching the drone frame from the east corner facing west.",
        },
        questionTime: {
          az: "21:06-da bir anlıq qələmim düşdü.",
          en: "I dropped my stylus around 21:06.",
        },
        questionDetail: {
          az: "Barmağımdakı yara yox, mürəkkəb ləkəsidir.",
          en: "That's just black ink on my finger, not a burn.",
        },
        isLiar: false,
      },
      {
        id: "d5",
        name: "Samir",
        role: { az: "Mühəndis", en: "Engineer" },
        avatarColor: "from-rose-600 to-red-500",
        initials: "SA",
        statement: {
          az: "21:06-da dronun yanında deyildim! Qərb kənarında heç toz yox idi, sakit durmuşdum.",
          en: "I wasn't near the drone at 21:06! It was completely calm with no dust on the west edge.",
        },
        questionTime: {
          az: "Matorlar artıq buz kimi idi, ona görə toxunmağa dəyməzdi.",
          en: "Besides, the motors were already ice cold anyway.",
        },
        questionDetail: {
          az: "Sağ baş barmağımdakı qızartı bayaqkı lehimdən qalıb, yaddaş kartından yox!",
          en: "Oh, this red mark on my right thumb? Definitely from soldering earlier, not the drone!",
        },
        isLiar: true,
      },
      {
        id: "d6",
        name: "Rəna",
        role: { az: "Videoçəkən", en: "Videographer" },
        avatarColor: "from-emerald-500 to-green-600",
        initials: "RƏ",
        statement: {
          az: "Ştativin arxasında idim, obyektiv tozlandığı üçün 21:05-də sildim.",
          en: "I was behind the tripod wiping dust off my lens at 21:05.",
        },
        questionTime: {
          az: "Qaynar matora toxunmamaq üçün məsafə saxlayırdım.",
          en: "I kept my distance from the hot motors.",
        },
        questionDetail: {
          az: "Mənim kartlarım kamera çantasındadır.",
          en: "My own SD cards never left my camera bag.",
        },
        isLiar: false,
      },
    ],
    solutionExplanation: {
      az: "Samir yalançıdır! Həm külək logu şərqdən qərbə toz gətirdiyini deyir, həm dronun motoru isti idi — Samirin isə sağ baş barmağında məhz istilik qızartısı var!",
      en: "Samir is the liar! The wind blew heavy dust right onto the west edge, the motors were still hot at 21:06, and Samir has the exact heat mark on his right thumb!",
    },
  },
];
