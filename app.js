/* ============================
   SBC ULTIMATE — APP LOGIC
   ============================ */

const DB = {
  "meta": {
    "season": "2026A",
    "last_update": "2026-05-11",
    "app_name": "SBC Ultimate"
  },
  "series": [
    "Ultimate",
    "Direct",
    "Graduate",
    "Unofficial"
  ],
  "teams": [
    {
      "id": "pegas",
      "name": "PEGAS",
      "tag": "PEGAS",
      "series": "Ultimate",
      "sponsors": [
        "Red Bull",
        "Shell"
      ],
      "avgRating": 1.41,
      "homeMap": "Noridge Arena",
      "worstMap": "Antalya, Portu",
      "bestMaps": [
        "Noridge",
        "Poland Arena"
      ],
      "worstMaps": [
        "Antalya",
        "Portu"
      ],
      "founded": 2021,
      "region": "EU/CIS",
      "budget": 22.1,
      "prizeWinnings": 5.8,
      "style": "Elite macro dynasty",
      "philosophy": "Самые сильный колы сцены, одна из лучших механичек",
      "strengths": [
        "Идеальные retake setups",
        "Сильнейшие mid-round calls",
        "Лучшая инфраструктура",
        "Academy pipeline"
      ],
      "weaknesses": [
        "Иногда слишком осторожны",
        "Struggle против hyper-aggression"
      ],
      "rival": "Aurora / Falcade / Tornado",
      "players": [
        "jays",
        "dev1ce",
        "blaze",
        "kix",
        "toronto",
        "zykkis",
        "zalgo",
        "yn3ro",
        "universe",
        "maru",
        "crown",
        "tian",
        "ppy",
        "lecia",
        "jerax"
      ],
      "desc": "Доминирующая организация после SBC 2024A. Первыми построили полноценную аналитическую систему.",
      "form": "WWWWW",
      "trend": "↓"
    },
    {
      "id": "falc",
      "name": "Falcade",
      "tag": "FALC",
      "series": "Ultimate",
      "sponsors": [
        "Puma"
      ],
      "avgRating": 1.39,
      "homeMap": "Shtugart Arena",
      "worstMap": "Oslo, Poland",
      "bestMaps": [
        "Shtugart",
        "Portu"
      ],
      "worstMaps": [
        "Oslo",
        "Poland"
      ],
      "founded": 2020,
      "region": "EU",
      "budget": 15.2,
      "prizeWinnings": 4.1,
      "style": "Controlled chaos",
      "philosophy": "2ая лучшая механичка на сцене, весьма сильные колы",
      "strengths": [
        "Clutch rounds",
        "Explosive entries",
        "Сильная игра на маленьких конфигурациях"
      ],
      "weaknesses": [
        "Плохая дисциплина",
        "Эмоциональная составляющая"
      ],
      "rival": "PEGAS",
      "players": [
        "imffy",
        "blad3",
        "blink",
        "1z",
        "ille",
        "oski",
        "yjely",
        "m0net",
        "ace",
        "claw",
        "flacko",
        "kizzi",
        "nexius",
        "raizen",
        "fluki"
      ],
      "desc": "Начали как нестабильный микс. Быстро стали tier-1 благодаря firepower.",
      "form": "WWLWW",
      "trend": "↑"
    },
    {
      "id": "aur",
      "name": "Aurora",
      "tag": "AUR",
      "series": "Ultimate",
      "sponsors": [
        "MasterCard",
        "Logitech"
      ],
      "avgRating": 1.38,
      "homeMap": "Tourin Arena",
      "worstMap": "Vegas, Antalya",
      "bestMaps": [
        "Tourin",
        "Latvia"
      ],
      "worstMaps": [
        "Vegas",
        "Antalya"
      ],
      "founded": 2023,
      "region": "CIS/EU",
      "budget": 14.9,
      "prizeWinnings": 3.9,
      "style": "Rising aggressive powerhouse",
      "philosophy": "Максимально быстрый геймплей, максимум entry frags",
      "strengths": [
        "Aggressive setups",
        "Academy development",
        "Fast-paced gameplay"
      ],
      "weaknesses": [
        "Эмоциональные серии",
        "Нестабильные long BO5"
      ],
      "rival": "PEGAS",
      "players": [
        "vo1ce",
        "collapse",
        "otis",
        "nova",
        "lostt",
        "sen3",
        "imness",
        "arzo",
        "tr1xid",
        "tyloo",
        "ax1l",
        "kennys",
        "deom",
        "doopleks",
        "gent"
      ],
      "desc": "Долгое время считались mid-tier проектом. 2025B стал breakout сезоном.",
      "form": "WLWWW",
      "trend": "↑"
    },
    {
      "id": "apx",
      "name": "Apex",
      "tag": "APX",
      "series": "Ultimate",
      "sponsors": [
        "FTX"
      ],
      "avgRating": 1.35,
      "homeMap": "LeMans SBA",
      "worstMap": "Fox Arena, Zurich",
      "bestMaps": [
        "Le Mans",
        "SKY arena"
      ],
      "worstMaps": [
        "Fox Arena",
        "Zurich"
      ],
      "founded": 2021,
      "region": "EU",
      "budget": 9.5,
      "prizeWinnings": 2.7,
      "style": "Tactical structure team",
      "philosophy": "Структурированная спланированная игра",
      "strengths": [
        "Anti-stratting",
        "Tactical depth",
        "Consistency"
      ],
      "weaknesses": [
        "Low explosiveness",
        "Слабые comeback scenarios"
      ],
      "rival": "RTA",
      "players": [
        "lxnare",
        "syler",
        "keon",
        "enable",
        "neo",
        "lystic",
        "keos",
        "inonix",
        "nans",
        "sos",
        "jankos",
        "revel",
        "knoqd",
        "naezul",
        "jw"
      ],
      "desc": "Построены вокруг дисциплины. Постоянно остаются около top-5.",
      "form": "WLWLW",
      "trend": "→"
    },
    {
      "id": "tor",
      "name": "Tornado",
      "tag": "TO_R",
      "series": "Ultimate",
      "sponsors": [
        "Monster Energy",
        "ASUS ROG"
      ],
      "avgRating": 1.33,
      "homeMap": "Neapol SBA",
      "worstMap": "Shtugart, Copenhagen",
      "bestMaps": [
        "Neapol",
        "Astana"
      ],
      "worstMaps": [
        "Shtugart",
        "Copenhagen"
      ],
      "founded": 2020,
      "region": "EU",
      "budget": 13.9,
      "prizeWinnings": 3.4,
      "style": "Emotional superstar roster",
      "philosophy": "Самая механически сильная команда, колы хуйни",
      "strengths": [
        "Insane scrim results",
        "Emotional LANs",
        "Superstar players"
      ],
      "weaknesses": [
        "Pressure matches",
        "Tactical discipline"
      ],
      "rival": "Aurora",
      "players": [
        "sw1tch",
        "ves1de",
        "ana",
        "garder",
        "sake",
        "iccik",
        "adrien",
        "oses",
        "sayw",
        "emtee",
        "mata",
        "super",
        "scapy",
        "zap",
        "sikkes"
      ],
      "desc": "Одна из старых Ultimate-команд. Несколько раз были близки к era-status.",
      "form": "LWLWW",
      "trend": "↓"
    },
    {
      "id": "tsp",
      "name": "Team Spirit",
      "tag": "TSP",
      "series": "Ultimate",
      "sponsors": [
        "Raiffeisen",
        "Lukoil"
      ],
      "avgRating": 1.28,
      "homeMap": "Rostov Arena",
      "worstMap": "Wales, Astana",
      "bestMaps": [
        "Rostov",
        "Belgium"
      ],
      "worstMaps": [
        "Wales",
        "Astana"
      ],
      "founded": 2023,
      "region": "CIS",
      "budget": 6.9,
      "prizeWinnings": 1.9,
      "style": "Fast mechanical aggression",
      "philosophy": "Молодые игроки, агрессивный стиль, high mechanical ceiling",
      "strengths": [
        "Raw aim",
        "Explosive attack sides",
        "Confidence",
        "Fast retakes"
      ],
      "weaknesses": [
        "Emotional instability",
        "Inconsistent macro",
        "Weak late-round discipline"
      ],
      "rival": "Falcade",
      "players": [
        "m1lkys",
        "h1kan",
        "rinn",
        "woozzii",
        "fikis",
        "q1t",
        "supra",
        "xmpl",
        "boost1k",
        "moonl1ght"
      ],
      "desc": "Самая опасная молодая команда SBC после Mistral.",
      "form": "WLWLL",
      "trend": "→"
    },
    {
      "id": "mis",
      "name": "Mistral",
      "tag": "MIS",
      "series": "Ultimate",
      "sponsors": [
        "Red Bull"
      ],
      "avgRating": 1.32,
      "homeMap": "Cyprus SBA",
      "worstMap": "Bilbao, Astana",
      "bestMaps": [
        "Cyprus",
        "Valencia"
      ],
      "worstMaps": [
        "Bilbao",
        "Astana"
      ],
      "founded": 2024,
      "region": "EU",
      "budget": 3.7,
      "prizeWinnings": 1.8,
      "style": "Momentum aggression",
      "philosophy": "Полный хаос, hyper aggression, instant pushes",
      "strengths": [
        "Unpredictability",
        "Clutch factor",
        "Confidence",
        "Momentum control"
      ],
      "weaknesses": [
        "Inconsistency",
        "Economy management",
        "Emotional tilt",
        "Weak map depth"
      ],
      "rival": "PEGAS",
      "players": [
        "jinxy",
        "cr1stal",
        "iizx",
        "epl1x",
        "swish",
        "noix",
        "vraix",
        "vxnom",
        "semsys",
        "yvro",
        "kurama",
        "kenzyskie",
        "4ufa"
      ],
      "desc": "Главная Cinderella story SBC. Начинались как unsigned mix. Сенсация Valencia Major 2026.",
      "form": "LWWLW",
      "trend": "↑"
    },
    {
      "id": "rta",
      "name": "RTA",
      "tag": "RTA",
      "series": "Ultimate",
      "sponsors": [
        "Stake",
        "Alienware"
      ],
      "avgRating": 1.24,
      "homeMap": "Copenhagen Arena",
      "worstMap": "Poland, Brno",
      "bestMaps": [
        "Copenhagen",
        "Belgium"
      ],
      "worstMaps": [
        "Poland",
        "Brno"
      ],
      "founded": 2019,
      "region": "EU/CIS",
      "budget": 8.1,
      "prizeWinnings": 2.1,
      "style": "Veteran grinder roster",
      "philosophy": "Контроль, затягивание раундов, сейвы",
      "strengths": [
        "Hardest BO3 matches",
        "Veteran structure",
        "Disciplined economy"
      ],
      "weaknesses": [
        "Weak fast maps",
        "Lack of superstar carry"
      ],
      "rival": "Apex",
      "players": [
        "shokx",
        "fear",
        "wallem",
        "adai",
        "octa",
        "slayr",
        "carty",
        "beami",
        "xynew",
        "blank"
      ],
      "desc": "Одна из самых опытных организаций SBC. Редко выигрывают трофеи, но постоянно создают проблемы фаворитам.",
      "form": "WLLLW",
      "trend": "→"
    },
    {
      "id": "fox",
      "name": "Foxes",
      "tag": "FOX",
      "series": "Ultimate",
      "sponsors": [
        "Vodafone"
      ],
      "avgRating": 1.22,
      "homeMap": "Fox Arena",
      "worstMap": "Poland, Astana",
      "bestMaps": [
        "Fox Arena",
        "Wales"
      ],
      "worstMaps": [
        "Poland",
        "Astana"
      ],
      "founded": 2022,
      "region": "EU",
      "budget": 8.4,
      "prizeWinnings": 1.5,
      "style": "Momentum-based entertainers",
      "philosophy": "Импулсивность, нестабильность, неожиданные повороты",
      "strengths": [
        "Upset potential",
        "Loud fanbase",
        "Online dominance"
      ],
      "weaknesses": [
        "Weak discipline",
        "Плохие late-game решения"
      ],
      "rival": "PEGAS",
      "players": [
        "m1ra",
        "link",
        "byall",
        "dorn",
        "vartti",
        "mris",
        "r3salt",
        "direction",
        "lou",
        "t3eny",
        "acorn"
      ],
      "desc": "Стали популярны благодаря стримерам. Быстро ворвались в Ultimate.",
      "form": "LWLWL",
      "trend": "→"
    },
    {
      "id": "skv",
      "name": "Skvely",
      "tag": "SKV",
      "series": "Ultimate",
      "sponsors": [],
      "avgRating": 1.07,
      "homeMap": "Lublin Arena",
      "worstMap": "Vegas, Antalya",
      "bestMaps": [
        "Lublin",
        "Krakow"
      ],
      "worstMaps": [
        "Vegas",
        "Antalya"
      ],
      "founded": 2018,
      "region": "EU",
      "budget": 8.6,
      "prizeWinnings": 2.1,
      "style": "Old-school tactical veterans",
      "philosophy": "Классический геймплей",
      "strengths": [
        "Strong fundamentals",
        "Veteran presence"
      ],
      "weaknesses": [
        "Slow adaptation",
        "Aging roster"
      ],
      "rival": "PEGAS",
      "players": [
        "p3rf3ct",
        "topson",
        "fly",
        "blank",
        "ra1l",
        "emann",
        "kimlis",
        "itrol"
      ],
      "desc": "Бывшая тир-1 организация, в 2018-2022 выигрывали все что можно.",
      "form": "LLWLL",
      "trend": "↓"
    },
    {
      "id": "gr",
      "name": "GRTeam",
      "tag": "GR",
      "series": "Ultimate",
      "sponsors": [
        "Spotify"
      ],
      "avgRating": 1.17,
      "homeMap": "Zagreb SBA",
      "worstMap": "Oslo, Astana",
      "bestMaps": [
        "Zagreb",
        "Valencia"
      ],
      "worstMaps": [
        "Oslo",
        "Astana"
      ],
      "founded": 2019,
      "region": "EU/CIS",
      "budget": 7.5,
      "prizeWinnings": 1.8,
      "style": "Utility-focused veterans",
      "philosophy": "Дисциплина, контроль, наказание ошибок",
      "strengths": [
        "Utility traps",
        "Structured defenses",
        "Anti-aggression"
      ],
      "weaknesses": [
        "Weak clutch factor",
        "Low explosiveness"
      ],
      "rival": "Falcade",
      "players": [
        "mum1y",
        "jw",
        "rush",
        "frisk",
        "x1ve",
        "ssiray",
        "kyry",
        "tkay",
        "vartti"
      ],
      "desc": "Поднялись благодаря discipline-heavy системе.",
      "form": "WLWLL",
      "trend": "↑"
    },
    {
      "id": "alp",
      "name": "Alpha",
      "tag": "ALP",
      "series": "Ultimate",
      "sponsors": [
        "Barclays"
      ],
      "avgRating": 0.99,
      "homeMap": "Verona SBA",
      "worstMap": "Poland, Latvia",
      "bestMaps": [
        "Verona",
        "Zurich"
      ],
      "worstMaps": [
        "Poland",
        "Latvia"
      ],
      "founded": 2019,
      "region": "EU",
      "budget": 5.2,
      "prizeWinnings": 0.9,
      "style": "Declining tactical project",
      "philosophy": "Контроль карты",
      "strengths": [
        "Structured setups",
        "Academy scouting"
      ],
      "weaknesses": [
        "Weak confidence",
        "Low firepower"
      ],
      "rival": "GRTeam",
      "players": [
        "uxako",
        "raskal",
        "zevs",
        "nesfeer",
        "cold"
      ],
      "desc": "В 2019-20 считались будущим tier-1. Потеряли momentum после внутренних проблем.",
      "form": "LLLLL",
      "trend": "↓"
    },
    {
      "id": "pha",
      "name": "Phasa",
      "tag": "PHA",
      "series": "Direct",
      "sponsors": [
        "Reebok"
      ],
      "avgRating": 1.13,
      "homeMap": "Antalya SBA",
      "worstMap": "Poland, Latvia",
      "bestMaps": [
        "Antalya",
        "Portu"
      ],
      "worstMaps": [
        "Poland",
        "Latvia"
      ],
      "founded": 2022,
      "region": "EU",
      "budget": 2.1,
      "prizeWinnings": 0.6,
      "style": "Aggressive Direct contender",
      "strengths": [
        "Fast executes",
        "Strong aimers"
      ],
      "weaknesses": [
        "Inconsistent macro",
        "Weak vs top teams"
      ],
      "rival": "cataRX",
      "players": [
        "ttraze",
        "hiarka",
        "troin",
        "slimeyao",
        "yuzus",
        "kurexi",
        "flacko"
      ],
      "desc": "Один из сильнейших Direct коллективов."
    },
    {
      "id": "irb",
      "name": "Irbis Team",
      "tag": "IRB",
      "series": "Direct",
      "sponsors": [],
      "avgRating": 1.04,
      "homeMap": "Minsk Arena",
      "worstMap": "Tourin, Latvia",
      "bestMaps": [
        "Minsk",
        "Batumi"
      ],
      "worstMaps": [
        "Tourin",
        "Latvia"
      ],
      "founded": 2021,
      "region": "CIS",
      "budget": 1.8,
      "prizeWinnings": 0.4,
      "style": "CIS tactical team",
      "strengths": [
        "Discipline",
        "Utility usage"
      ],
      "weaknesses": [
        "Firepower",
        "LAN experience"
      ],
      "rival": "Team Envy",
      "players": [
        "el1an",
        "1eer",
        "eskyy",
        "neil",
        "showle",
        "sheliner",
        "sanz",
        "doopleks"
      ],
      "desc": "Стабильный Direct коллектив из СНГ."
    },
    {
      "id": "env",
      "name": "Team Envy",
      "tag": "ENV",
      "series": "Direct",
      "sponsors": [],
      "avgRating": 1.03,
      "homeMap": "AKY Arena",
      "worstMap": "Astana, Oslo",
      "bestMaps": [
        "AKY Arena",
        "Zurich"
      ],
      "worstMaps": [
        "Astana",
        "Oslo"
      ],
      "founded": 2020,
      "region": "EU",
      "budget": 1.9,
      "prizeWinnings": 0.5,
      "style": "Veteran mix",
      "strengths": [
        "Experience",
        "Clutch"
      ],
      "weaknesses": [
        "Speed",
        "Aggression"
      ],
      "rival": "Irbis Team",
      "players": [
        "reiko",
        "nikodeon",
        "opdust",
        "rasy",
        "sekys",
        "rexen"
      ],
      "desc": "Команда ветеранов, пытающаяся вернуться в Ultimate."
    },
    {
      "id": "ctx",
      "name": "cataRX",
      "tag": "CTX",
      "series": "Direct",
      "sponsors": [
        "Displate"
      ],
      "avgRating": 1.11,
      "homeMap": "Belgium SBA",
      "worstMap": "Oslo, Poland",
      "bestMaps": [
        "Belgium",
        "Copenhagen"
      ],
      "worstMaps": [
        "Oslo",
        "Poland"
      ],
      "founded": 2021,
      "region": "EU",
      "budget": 2.3,
      "prizeWinnings": 0.8,
      "style": "Aggressive underdogs",
      "strengths": [
        "Upset potential",
        "Aggressive openings"
      ],
      "weaknesses": [
        "Consistency",
        "Closing games"
      ],
      "rival": "Phasa",
      "players": [
        "zuni",
        "eragon",
        "crads",
        "mirrox",
        "zee",
        "rallen",
        "ersin",
        "uk1r",
        "skyzis",
        "kiro"
      ],
      "desc": "Fan favorite после агрессивных LAN runs."
    },
    {
      "id": "inv",
      "name": "Invictus",
      "tag": "INV",
      "series": "Direct",
      "sponsors": [],
      "avgRating": 1.12,
      "homeMap": "Copenhagen SBA",
      "worstMap": "Belgium, Oslo",
      "bestMaps": [
        "Copenhagen",
        "Shtugart"
      ],
      "worstMaps": [
        "Belgium",
        "Oslo"
      ],
      "founded": 2019,
      "region": "EU",
      "budget": 2.0,
      "prizeWinnings": 0.5,
      "style": "Structured Direct",
      "strengths": [
        "Tactics",
        "Teamplay"
      ],
      "weaknesses": [
        "Star power",
        "Mechanics"
      ],
      "rival": "Karmine",
      "players": [
        "shane",
        "phantom",
        "xaraun",
        "lemon",
        "mirage",
        "zzergy",
        "brooxy",
        "uli",
        "hakis",
        "lecia"
      ],
      "desc": "Дисциплинированный коллектив."
    },
    {
      "id": "kar",
      "name": "Karmine",
      "tag": "KAR",
      "series": "Direct",
      "sponsors": [
        "Aorus"
      ],
      "avgRating": 1.09,
      "homeMap": "SKY Arena",
      "worstMap": "Copenhagen, Zurich",
      "bestMaps": [
        "SKY arena",
        "Sao Paulo"
      ],
      "worstMaps": [
        "Copenhagen",
        "Zurich"
      ],
      "founded": 2020,
      "region": "EU",
      "budget": 1.7,
      "prizeWinnings": 0.4,
      "style": "Aggressive European",
      "strengths": [
        "Fast pace",
        "Entry fragging"
      ],
      "weaknesses": [
        "Defense",
        "Economy"
      ],
      "rival": "Invictus",
      "players": [
        "zany",
        "atnium",
        "slicj",
        "hotoke",
        "robo",
        "winah",
        "jaymz",
        "likarux",
        "fluki"
      ],
      "desc": "Яркая команда с французским акцентом."
    },
    {
      "id": "tgx",
      "name": "TGalaxy",
      "tag": "TGX",
      "series": "Direct",
      "sponsors": [
        "T-Mobil"
      ],
      "avgRating": 1.07,
      "homeMap": "Sydney Arena",
      "worstMap": "Krakow, Oslo",
      "bestMaps": [
        "Sydney",
        "Valencia"
      ],
      "worstMaps": [
        "Krakow",
        "Oslo"
      ],
      "founded": 2021,
      "region": "APAC",
      "budget": 1.6,
      "prizeWinnings": 0.4,
      "style": "APAC aggressive",
      "strengths": [
        "Speed",
        "Aim"
      ],
      "weaknesses": [
        "Tactics",
        "Experience"
      ],
      "rival": "Team Infinity",
      "players": [
        "mysi",
        "artte",
        "nazz",
        "amst3r",
        "hatez",
        "swiizzy"
      ],
      "desc": "Одна из сильнейших APAC команд в Direct серии."
    },
    {
      "id": "inf",
      "name": "Team Infinity",
      "tag": "INF",
      "series": "Direct",
      "sponsors": [],
      "avgRating": 1.06,
      "homeMap": "Astana Arena",
      "worstMap": "Antalya, Zurich",
      "bestMaps": [
        "Astana",
        "Poland"
      ],
      "worstMaps": [
        "Antalya",
        "Zurich"
      ],
      "founded": 2022,
      "region": "EU",
      "budget": 1.5,
      "prizeWinnings": 0.3,
      "style": "Stable Direct",
      "strengths": [
        "Consistency",
        "Teamplay"
      ],
      "weaknesses": [
        "Firepower",
        "Clutch"
      ],
      "rival": "TGalaxy",
      "players": [
        "enrox",
        "forever",
        "akku",
        "kylar",
        "soulz",
        "xcept"
      ],
      "desc": "Сбалансированный коллектив."
    },
    {
      "id": "pho",
      "name": "Photone",
      "tag": "PHO",
      "series": "Direct",
      "sponsors": [
        "Liquipedia"
      ],
      "avgRating": 0.98,
      "homeMap": "Belgium SBA",
      "worstMap": "Brno, Oslo",
      "bestMaps": [
        "Belgium",
        "Wales"
      ],
      "worstMaps": [
        "Brno",
        "Oslo"
      ],
      "founded": 2021,
      "region": "EU",
      "budget": 1.2,
      "prizeWinnings": 0.2,
      "style": "Analyst favorites",
      "strengths": [
        "Utility",
        "Info play"
      ],
      "weaknesses": [
        "Aim",
        "Aggression"
      ],
      "rival": "Team Talon",
      "players": [
        "lufka",
        "mwlky",
        "quezzy"
      ],
      "desc": "Небольшая команда с сильной аналитической работой."
    },
    {
      "id": "tal",
      "name": "Team Talon",
      "tag": "TAL",
      "series": "Direct",
      "sponsors": [
        "BattleFy"
      ],
      "avgRating": 1.04,
      "homeMap": "Sydney Arena",
      "worstMap": "Latvia, Krakow",
      "bestMaps": [
        "Sydney",
        "Sao Paulo"
      ],
      "worstMaps": [
        "Latvia",
        "Krakow"
      ],
      "founded": 2022,
      "region": "APAC",
      "budget": 1.4,
      "prizeWinnings": 0.3,
      "style": "APAC momentum",
      "strengths": [
        "Aggression",
        "Youth"
      ],
      "weaknesses": [
        "Discipline",
        "Closing"
      ],
      "rival": "Photone",
      "players": [
        "raven",
        "blasts",
        "voxe"
      ],
      "desc": "Непредсказуемая APAC команда."
    },
    {
      "id": "nao",
      "name": "NAOS",
      "tag": "NAO",
      "series": "Graduate",
      "sponsors": [
        "Vittel"
      ],
      "avgRating": 0.97,
      "homeMap": "Latvia Arena",
      "worstMap": "Vegas, Antalya",
      "bestMaps": [
        "Latvia",
        "Belgium"
      ],
      "worstMaps": [
        "Vegas",
        "Antalya"
      ],
      "founded": 2023,
      "region": "EU",
      "budget": 0.8,
      "prizeWinnings": 0.1,
      "style": "Rising Graduate",
      "strengths": [
        "Youth",
        "Upset potential"
      ],
      "weaknesses": [
        "Experience",
        "Macro"
      ],
      "rival": "ALTERteam",
      "players": [
        "arfy"
      ],
      "desc": "Breakout команда 2024."
    },
    {
      "id": "alt",
      "name": "ALTERteam",
      "tag": "ALT",
      "series": "Graduate",
      "sponsors": [
        "Evian"
      ],
      "avgRating": 0.96,
      "homeMap": "Krakow Arena",
      "worstMap": "SKY Arena, Sydney",
      "bestMaps": [
        "Krakow",
        "Copenhagen"
      ],
      "worstMaps": [
        "SKY Arena",
        "Sydney"
      ],
      "founded": 2022,
      "region": "EU",
      "budget": 0.7,
      "prizeWinnings": 0.1,
      "style": "Graduate contender",
      "strengths": [
        "Tactics",
        "Discipline"
      ],
      "weaknesses": [
        "Firepower",
        "Speed"
      ],
      "rival": "NAOS",
      "players": [],
      "desc": "Стабильный Graduate коллектив."
    },
    {
      "id": "light",
      "name": "Lightning",
      "tag": "LIGHT",
      "series": "Graduate",
      "sponsors": [
        "Orbitkey"
      ],
      "avgRating": 0.95,
      "homeMap": "Wales Arena",
      "worstMap": "Poland, Astana",
      "bestMaps": [
        "Wales",
        "Belgium"
      ],
      "worstMaps": [
        "Poland",
        "Astana"
      ],
      "founded": 2023,
      "region": "EU",
      "budget": 0.6,
      "prizeWinnings": 0.05,
      "style": "Fast Graduate",
      "strengths": [
        "Speed",
        "Aggression"
      ],
      "weaknesses": [
        "Control",
        "Experience"
      ],
      "rival": "LIMA_CLAN",
      "players": [],
      "desc": "Агрессивная команда Graduate серии."
    },
    {
      "id": "pjt",
      "name": "PEGAS Junior",
      "tag": "PJT",
      "series": "Unofficial",
      "sponsors": [],
      "avgRating": 1.02,
      "homeMap": "Poland Arena",
      "worstMap": "Oslo, Astana",
      "bestMaps": [
        "Poland",
        "Noridge"
      ],
      "worstMaps": [
        "Oslo",
        "Astana"
      ],
      "founded": 2024,
      "region": "EU/CIS",
      "budget": 1.0,
      "prizeWinnings": 0.0,
      "style": "Academy pipeline",
      "strengths": [
        "Scouting",
        "Development"
      ],
      "weaknesses": [
        "Experience",
        "Consistency"
      ],
      "rival": "firix",
      "players": [
        "zzergy",
        "sawo",
        "nami",
        "xani",
        "kv1zzy",
        "demz",
        "kwanti"
      ],
      "desc": "Академия PEGAS. Главный источник талантов."
    },
    {
      "id": "fir",
      "name": "firix",
      "tag": "FIR",
      "series": "Unofficial",
      "sponsors": [
        "Barclays"
      ],
      "avgRating": 1.05,
      "homeMap": "Krakow Arena",
      "worstMap": "Oslo, Astana",
      "bestMaps": [
        "Krakow",
        "Belgium"
      ],
      "worstMaps": [
        "Oslo",
        "Astana"
      ],
      "founded": 2022,
      "region": "EU",
      "budget": 1.1,
      "prizeWinnings": 0.1,
      "style": "Direct contender",
      "strengths": [
        "Aim",
        "Aggression"
      ],
      "weaknesses": [
        "Tactics",
        "Discipline"
      ],
      "rival": "PEGAS Junior",
      "players": [
        "nia",
        "nrjr",
        "sieq"
      ],
      "desc": "Сильная неофициальная команда."
    },
    {
      "id": "404",
      "name": "404 team",
      "tag": "404",
      "series": "Unofficial",
      "sponsors": [],
      "avgRating": 1.03,
      "homeMap": "Astana Arena",
      "worstMap": "Poland, Latvia",
      "bestMaps": [
        "Astana",
        "Belgium"
      ],
      "worstMaps": [
        "Poland",
        "Latvia"
      ],
      "founded": 2023,
      "region": "EU",
      "budget": 0.9,
      "prizeWinnings": 0.0,
      "style": "Aggressive mix",
      "strengths": [
        "Firepower",
        "Confidence"
      ],
      "weaknesses": [
        "Structure",
        "Experience"
      ],
      "rival": "Draken",
      "players": [
        "sayrex",
        "joker",
        "void",
        "satuki"
      ],
      "desc": "Молодой микс с сильной механикой."
    }
  ],
  "players": [
    {
      "id": "jays",
      "nick": "jayS",
      "team": "pegas",
      "role": "Multirole",
      "age": 22,
      "rating": 1.4,
      "peak": 1.48,
      "style": "Complete macro-controller",
      "career": "Started in early SBC qualifiers. Breakout season during early PEGAS build. Won multiple SBM and MVP awards. Considered face of modern SBC.",
      "awards": [
        "Player of the Year 2025",
        "Rifler of the Year 2025",
        "MVP SBM Krakow 2026",
        "MVP CKT Copenhagen 2026"
      ],
      "stats": {
        "clutch": "43%",
        "lan": "84%",
        "openKills": 342
      }
    },
    {
      "id": "dev1ce",
      "nick": "Dev1ce",
      "team": "pegas",
      "role": "Multirole",
      "age": 18,
      "rating": 1.38,
      "peak": 1.47,
      "style": "Mechanical perfectionist",
      "career": "Joined PEGAS Academy at 15. Promoted after dominant YSBL season. Became youngest Major finalist in SBC.",
      "awards": [
        "Sniper of the Year 2025",
        "Breakout of the Year 2025",
        "MVP SBM Atlanta 2026"
      ],
      "stats": {
        "clutch": "38%",
        "lan": "81%",
        "openKills": 298
      }
    },
    {
      "id": "blaze",
      "nick": "Blaze",
      "team": "pegas",
      "role": "Rifle",
      "age": 21,
      "rating": 1.33,
      "peak": 1.43,
      "style": "LAN specialist",
      "career": "Signed after strong academy performances. Became reliable secondary star beside jayS.",
      "awards": [
        "Top-5 Player 2025"
      ],
      "stats": {
        "clutch": "36%",
        "lan": "79%",
        "openKills": 267
      }
    },
    {
      "id": "kix",
      "nick": "Kix",
      "team": "pegas",
      "role": "Rifle",
      "age": 20,
      "rating": 1.32,
      "peak": 1.38,
      "style": "Aggressive rifler",
      "career": "Young talent from PEGAS Academy.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "76%",
        "openKills": 254
      }
    },
    {
      "id": "toronto",
      "nick": "TORONTO_",
      "team": "pegas",
      "role": "Multirole",
      "age": 24,
      "rating": 1.32,
      "peak": 1.42,
      "style": "Versatile support",
      "career": "Veteran presence in PEGAS roster.",
      "awards": [],
      "stats": {
        "clutch": "35%",
        "lan": "78%",
        "openKills": 231
      }
    },
    {
      "id": "zykkis",
      "nick": "ZyKkis",
      "team": "pegas",
      "role": "Multirole",
      "age": 19,
      "rating": 1.18,
      "peak": 1.28,
      "style": "Flexible player",
      "career": "Academy graduate with high potential.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "72%",
        "openKills": 198
      }
    },
    {
      "id": "zalgo",
      "nick": "zalgo",
      "team": "pegas",
      "role": "Entry",
      "age": 21,
      "rating": 1.29,
      "peak": 1.35,
      "style": "Aggressive entry",
      "career": "Entry of the Year 2025. Fearless opener.",
      "awards": [
        "Entry of the Year 2025"
      ],
      "stats": {
        "clutch": "30%",
        "lan": "75%",
        "openKills": 412
      }
    },
    {
      "id": "yn3ro",
      "nick": "Yn3ro",
      "team": "pegas",
      "role": "Rifle",
      "age": 20,
      "rating": 1.25,
      "peak": 1.32,
      "style": "Aim-heavy rifler",
      "career": "Young rifler with elite mechanics.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "74%",
        "openKills": 276
      }
    },
    {
      "id": "universe",
      "nick": "UnIVeRsE",
      "team": "pegas",
      "role": "Assist",
      "age": 23,
      "rating": 1.3,
      "peak": 1.35,
      "style": "Support specialist",
      "career": "Elite utility player. Best assist stats in Ultimate.",
      "awards": [],
      "stats": {
        "clutch": "37%",
        "lan": "77%",
        "openKills": 156
      }
    },
    {
      "id": "maru",
      "nick": "Maru",
      "team": "pegas",
      "role": "Rifle",
      "age": 22,
      "rating": 1.27,
      "peak": 1.33,
      "style": "Stable rifler",
      "career": "Consistent performer. Transfer to Falcade 2026B.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "75%",
        "openKills": 243
      },
      "transfer": "Falcade (2026B)"
    },
    {
      "id": "crown",
      "nick": "crown",
      "team": "pegas",
      "role": "Sniper",
      "age": 24,
      "rating": 1.26,
      "peak": 1.32,
      "style": "Defensive sniper",
      "career": "Reliable AWP. Strong positioning.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "73%",
        "openKills": 189
      }
    },
    {
      "id": "tian",
      "nick": "Tian",
      "team": "pegas",
      "role": "Entry",
      "age": 20,
      "rating": 1.24,
      "peak": 1.3,
      "style": "Fast entry",
      "career": "Young aggressive player.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "71%",
        "openKills": 334
      }
    },
    {
      "id": "ppy",
      "nick": "PpY",
      "team": "pegas",
      "role": "Rifle",
      "age": 21,
      "rating": 1.2,
      "peak": 1.25,
      "style": "Standard rifler",
      "career": "Solid role player.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "70%",
        "openKills": 221
      }
    },
    {
      "id": "lecia",
      "nick": "Lecia",
      "team": "pegas",
      "role": "Rifle",
      "age": 22,
      "rating": 1.24,
      "peak": 1.28,
      "style": "Clutch rifler",
      "career": "Transfer to Invictus 2026B.",
      "awards": [],
      "stats": {
        "clutch": "36%",
        "lan": "72%",
        "openKills": 198
      },
      "transfer": "Invictus (2026B)"
    },
    {
      "id": "jerax",
      "nick": "JerAX",
      "team": "pegas",
      "role": "Sniper",
      "age": 26,
      "rating": 1.3,
      "peak": 1.35,
      "style": "Aggressive sniper",
      "career": "Veteran sniper. Retirement expected 2026B.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "74%",
        "openKills": 167
      },
      "transfer": "retirement (2026B)"
    },
    {
      "id": "imffy",
      "nick": "imffy",
      "team": "falc",
      "role": "Entry",
      "age": 23,
      "rating": 1.38,
      "peak": 1.47,
      "style": "Hyper-aggressive FK specialist",
      "career": "Previously struggled in lower-tier teams. Breakout after joining Falcade system.",
      "awards": [
        "MVP SEM Le Mans 2026",
        "2nd MVP TSM Valencia 2026"
      ],
      "stats": {
        "clutch": "38%",
        "lan": "77%",
        "openKills": 398
      }
    },
    {
      "id": "blad3",
      "nick": "Blad3",
      "team": "falc",
      "role": "IGL",
      "age": 28,
      "rating": 1.34,
      "peak": 1.39,
      "style": "Strategic IGL",
      "career": "Best IGL of the scene. Built strongest BO5 team.",
      "awards": [
        "IGL of the Year 2021-2022,2024-2025"
      ],
      "stats": {
        "clutch": "35%",
        "lan": "76%",
        "openKills": 123
      }
    },
    {
      "id": "blink",
      "nick": "blink",
      "team": "falc",
      "role": "Rifle",
      "age": 22,
      "rating": 1.21,
      "peak": 1.28,
      "style": "Support rifle",
      "career": "Reliable secondary star.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "73%",
        "openKills": 245
      }
    },
    {
      "id": "1z",
      "nick": "1z",
      "team": "falc",
      "role": "Rifle",
      "age": 21,
      "rating": 1.2,
      "peak": 1.25,
      "style": "Anchor",
      "career": "Solid site defender.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "72%",
        "openKills": 198
      }
    },
    {
      "id": "ille",
      "nick": "ille",
      "team": "falc",
      "role": "Rifle",
      "age": 20,
      "rating": 1.23,
      "peak": 1.3,
      "style": "Aggressive rifler",
      "career": "Young talent. Transfer to Aurora rumored 2027A.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "71%",
        "openKills": 287
      },
      "transfer": "Aurora (2027A)"
    },
    {
      "id": "oski",
      "nick": "Oski",
      "team": "falc",
      "role": "Rifle",
      "age": 19,
      "rating": 1.21,
      "peak": 1.26,
      "style": "Flexible",
      "career": "Academy product.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "70%",
        "openKills": 234
      }
    },
    {
      "id": "yjely",
      "nick": "yJely",
      "team": "falc",
      "role": "Support",
      "age": 22,
      "rating": 1.15,
      "peak": 1.2,
      "style": "Utility support",
      "career": "Consistent support player.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "69%",
        "openKills": 156
      }
    },
    {
      "id": "m0net",
      "nick": "M0net",
      "team": "falc",
      "role": "Rifle",
      "age": 21,
      "rating": 1.28,
      "peak": 1.33,
      "style": "Star rifler",
      "career": "Key player. Transfer to Foxes 2026B.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "74%",
        "openKills": 298
      },
      "transfer": "Foxes (2026B)"
    },
    {
      "id": "ace",
      "nick": "Ace",
      "team": "falc",
      "role": "Rifle",
      "age": 25,
      "rating": 1.25,
      "peak": 1.3,
      "style": "Clutch rifler",
      "career": "Veteran presence. Former ROUGHT player.",
      "awards": [],
      "stats": {
        "clutch": "37%",
        "lan": "73%",
        "openKills": 267
      }
    },
    {
      "id": "claw",
      "nick": "Claw",
      "team": "falc",
      "role": "Support",
      "age": 24,
      "rating": 1.16,
      "peak": 1.22,
      "style": "Defensive support",
      "career": "Reliable anchor.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "70%",
        "openKills": 178
      }
    },
    {
      "id": "flacko",
      "nick": "flacko",
      "team": "falc",
      "role": "Rifle",
      "age": 20,
      "rating": 1.16,
      "peak": 1.22,
      "style": "Aggressive",
      "career": "Transfer to Phasa 2026B.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 245
      },
      "transfer": "Phasa (2026B)"
    },
    {
      "id": "kizzi",
      "nick": "kizzi",
      "team": "falc",
      "role": "Rifle",
      "age": 19,
      "rating": 1.09,
      "peak": 1.15,
      "style": "Young rifler",
      "career": "Transfer to Aurora 2026B.",
      "awards": [],
      "stats": {
        "clutch": "28%",
        "lan": "67%",
        "openKills": 198
      },
      "transfer": "Aurora (2026B)"
    },
    {
      "id": "nexius",
      "nick": "nexius",
      "team": "falc",
      "role": "Rifle",
      "age": 22,
      "rating": 1.07,
      "peak": 1.12,
      "style": "Standard",
      "career": "Role player.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "68%",
        "openKills": 187
      }
    },
    {
      "id": "raizen",
      "nick": "Raizen",
      "team": "falc",
      "role": "Rifle",
      "age": 21,
      "rating": 1.04,
      "peak": 1.1,
      "style": "Support",
      "career": "Bench player.",
      "awards": [],
      "stats": {
        "clutch": "27%",
        "lan": "66%",
        "openKills": 156
      }
    },
    {
      "id": "fluki",
      "nick": "Fluki",
      "team": "falc",
      "role": "Rifle",
      "age": 23,
      "rating": 1.03,
      "peak": 1.08,
      "style": "Veteran",
      "career": "Transfer to Foxes 2026B.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "67%",
        "openKills": 176
      },
      "transfer": "Foxes (2026B)"
    },
    {
      "id": "vo1ce",
      "nick": "Vo1ce",
      "team": "aur",
      "role": "Entry",
      "age": 24,
      "rating": 1.37,
      "peak": 1.44,
      "style": "Tempo breaker",
      "career": "Played years in unstable rosters. Reached peak after Aurora tactical rebuild.",
      "awards": [
        "MVP CKT Bilbao 2026",
        "MVP SBM Portu 2026"
      ],
      "stats": {
        "clutch": "36%",
        "lan": "75%",
        "openKills": 387
      }
    },
    {
      "id": "collapse",
      "nick": "Collapse",
      "team": "aur",
      "role": "Anchor",
      "age": 24,
      "rating": 1.32,
      "peak": 1.45,
      "style": "Controlled aggression",
      "career": "Joined Aurora during rebuild phase. Helped transform team identity.",
      "awards": [
        "Top-5 Anchor 2025"
      ],
      "stats": {
        "clutch": "38%",
        "lan": "76%",
        "openKills": 198
      }
    },
    {
      "id": "otis",
      "nick": "OtIs",
      "team": "aur",
      "role": "Rifle",
      "age": 22,
      "rating": 1.33,
      "peak": 1.38,
      "style": "Tactical rifler",
      "career": "Core member of Aurora rise.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "74%",
        "openKills": 276
      }
    },
    {
      "id": "nova",
      "nick": "Nova",
      "team": "aur",
      "role": "Support",
      "age": 20,
      "rating": 1.3,
      "peak": 1.42,
      "style": "Modern utility support",
      "career": "Graduate prodigy. Rapid rise through Aurora Academy.",
      "awards": [
        "Best rookie support 2025"
      ],
      "stats": {
        "clutch": "35%",
        "lan": "75%",
        "openKills": 134
      }
    },
    {
      "id": "lostt",
      "nick": "lostt",
      "team": "aur",
      "role": "Rifle",
      "age": 21,
      "rating": 1.22,
      "peak": 1.28,
      "style": "Aggressive rifler",
      "career": "Transfer to PJT rumored 2027A.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "72%",
        "openKills": 267
      },
      "transfer": "PJT (2027A)"
    },
    {
      "id": "sen3",
      "nick": "sen3",
      "team": "aur",
      "role": "Rifle",
      "age": 22,
      "rating": 1.28,
      "peak": 1.33,
      "style": "Star rifler",
      "career": "Key Aurora player.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "73%",
        "openKills": 298
      }
    },
    {
      "id": "kennys",
      "nick": "kennyS",
      "team": "aur",
      "role": "Sniper",
      "age": 26,
      "rating": 1.27,
      "peak": 1.45,
      "style": "Aggressive sniper",
      "career": "Legend of the scene. Sniper of the Year 2023-2024.",
      "awards": [
        "Sniper of the Year 2023-2024",
        "Player of the Year 2023"
      ],
      "stats": {
        "clutch": "37%",
        "lan": "78%",
        "openKills": 245
      },
      "transfer": "retirement (2027A)"
    },
    {
      "id": "tyloo",
      "nick": "tyloo",
      "team": "aur",
      "role": "Rifle",
      "age": 21,
      "rating": 1.2,
      "peak": 1.25,
      "style": "Standard",
      "career": "Solid role player.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "70%",
        "openKills": 234
      }
    },
    {
      "id": "ax1l",
      "nick": "ax1l",
      "team": "aur",
      "role": "Rifle",
      "age": 20,
      "rating": 1.23,
      "peak": 1.28,
      "style": "Aim-heavy",
      "career": "Young talent.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "71%",
        "openKills": 276
      }
    },
    {
      "id": "doopleks",
      "nick": "doopleks",
      "team": "aur",
      "role": "Support",
      "age": 23,
      "rating": 1.13,
      "peak": 1.18,
      "style": "Utility",
      "career": "Transfer to Irbis Team 2026B.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "69%",
        "openKills": 145
      },
      "transfer": "Irbis Team (2026B)"
    },
    {
      "id": "sw1tch",
      "nick": "Sw1tch",
      "team": "tor",
      "role": "Carry Rifle",
      "age": 25,
      "rating": 1.37,
      "peak": 1.47,
      "style": "High-risk superstar",
      "career": "Rose through early Direct tournaments. Known for emotional LAN performances.",
      "awards": [
        "Breakout 2022",
        "Top-3 Player 2024-2025"
      ],
      "stats": {
        "clutch": "34%",
        "lan": "74%",
        "openKills": 412
      }
    },
    {
      "id": "ves1de",
      "nick": "ves1de",
      "team": "tor",
      "role": "Rifle",
      "age": 24,
      "rating": 1.34,
      "peak": 1.4,
      "style": "Clutch carry",
      "career": "Quiet superstar. Always overshadowed Sw1tch but elite in clutches.",
      "awards": [],
      "stats": {
        "clutch": "39%",
        "lan": "75%",
        "openKills": 298
      }
    },
    {
      "id": "ana",
      "nick": "Ana",
      "team": "tor",
      "role": "Rifle",
      "age": 23,
      "rating": 1.32,
      "peak": 1.38,
      "style": "Explosive LAN player",
      "career": "Most explosive LAN player 2024.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "73%",
        "openKills": 334
      }
    },
    {
      "id": "garder",
      "nick": "Garder",
      "team": "tor",
      "role": "IGL",
      "age": 27,
      "rating": 1.26,
      "peak": 1.32,
      "style": "Tactical IGL",
      "career": "Leader of Tornado.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "71%",
        "openKills": 156
      }
    },
    {
      "id": "mata",
      "nick": "mata",
      "team": "tor",
      "role": "Support",
      "age": 24,
      "rating": 1.22,
      "peak": 1.28,
      "style": "Support",
      "career": "Consistent support.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "70%",
        "openKills": 167
      }
    },
    {
      "id": "super",
      "nick": "$uper",
      "team": "tor",
      "role": "Rifle",
      "age": 22,
      "rating": 1.17,
      "peak": 1.23,
      "style": "Aim-heavy",
      "career": "Transfer expected 2027A.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 245
      },
      "transfer": "#team (2027A)"
    },
    {
      "id": "lxnare",
      "nick": "lxnare",
      "team": "apx",
      "role": "Tactical Rifle",
      "age": 26,
      "rating": 1.37,
      "peak": 1.46,
      "style": "Structure-focused rifler",
      "career": "Veteran of multiple SBC eras. Rebuilt Apex around disciplined system.",
      "awards": [
        "Top-10 Player 2024-2025"
      ],
      "stats": {
        "clutch": "36%",
        "lan": "74%",
        "openKills": 287
      }
    },
    {
      "id": "syler",
      "nick": "Syler",
      "team": "apx",
      "role": "Rifle",
      "age": 24,
      "rating": 1.31,
      "peak": 1.36,
      "style": "Star rifler",
      "career": "Key Apex player. Transfer to Falcade rumored 2027A.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "73%",
        "openKills": 312
      },
      "transfer": "Falcade (2027A)"
    },
    {
      "id": "neo",
      "nick": "NEO",
      "team": "apx",
      "role": "IGL",
      "age": 29,
      "rating": 1.23,
      "peak": 1.3,
      "style": "Tactical brain",
      "career": "IGL of the Year 2023. Transfer to Alpha 2026B.",
      "awards": [
        "IGL of the Year 2023"
      ],
      "stats": {
        "clutch": "35%",
        "lan": "72%",
        "openKills": 134
      },
      "transfer": "Alpha (2026B)"
    },
    {
      "id": "jw",
      "nick": "JW",
      "team": "apx",
      "role": "Sniper",
      "age": 28,
      "rating": 1.27,
      "peak": 1.33,
      "style": "Aggressive sniper",
      "career": "Transfer to GRTeam 2026B.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "71%",
        "openKills": 198
      },
      "transfer": "GRTeam (2026B)"
    },
    {
      "id": "jankos",
      "nick": "Jankos",
      "team": "apx",
      "role": "Rifle",
      "age": 25,
      "rating": 1.21,
      "peak": 1.27,
      "style": "Veteran rifler",
      "career": "Experienced player with strong fundamentals.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "70%",
        "openKills": 254
      }
    },
    {
      "id": "m1ra",
      "nick": "M1ra",
      "team": "fox",
      "role": "Rifle",
      "age": 22,
      "rating": 1.32,
      "peak": 1.38,
      "style": "Dangerous BO1 player",
      "career": "Most dangerous BO1 player in the scene.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "72%",
        "openKills": 345
      }
    },
    {
      "id": "link",
      "nick": "Link",
      "team": "fox",
      "role": "Rifle",
      "age": 24,
      "rating": 1.28,
      "peak": 1.33,
      "style": "Star rifler",
      "career": "Transfer to Falcade 2026B.",
      "awards": [],
      "stats": {
        "clutch": "35%",
        "lan": "73%",
        "openKills": 298
      },
      "transfer": "Falcade (2026B)"
    },
    {
      "id": "byall",
      "nick": "byalI",
      "team": "fox",
      "role": "Rifle",
      "age": 23,
      "rating": 1.24,
      "peak": 1.29,
      "style": "Aim-heavy",
      "career": "Aggressive rifler.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "71%",
        "openKills": 276
      }
    },
    {
      "id": "dorn",
      "nick": "Dorn",
      "team": "fox",
      "role": "Rifle",
      "age": 21,
      "rating": 1.17,
      "peak": 1.22,
      "style": "Entry",
      "career": "Transfer to RTA 2027A.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 298
      },
      "transfer": "RTA (2027A)"
    },
    {
      "id": "shokx",
      "nick": "shokx",
      "team": "rta",
      "role": "IGL",
      "age": 27,
      "rating": 1.24,
      "peak": 1.3,
      "style": "Veteran IGL",
      "career": "Leader of RTA. Gatekeeper of Ultimate.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "70%",
        "openKills": 145
      }
    },
    {
      "id": "fear",
      "nick": "Fear",
      "team": "rta",
      "role": "Rifle",
      "age": 25,
      "rating": 1.29,
      "peak": 1.35,
      "style": "Veteran carry",
      "career": "Most expensive RTA player. Core of the roster.",
      "awards": [],
      "stats": {
        "clutch": "35%",
        "lan": "72%",
        "openKills": 298
      }
    },
    {
      "id": "wallem",
      "nick": "walleN",
      "team": "rta",
      "role": "Sniper",
      "age": 28,
      "rating": 1.1,
      "peak": 1.18,
      "style": "Defensive sniper",
      "career": "Veteran presence.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "68%",
        "openKills": 156
      }
    },
    {
      "id": "slayr",
      "nick": "SlayR",
      "team": "rta",
      "role": "Rifle",
      "age": 24,
      "rating": 1.19,
      "peak": 1.25,
      "style": "Aim-heavy",
      "career": "Aggressive rifler.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "70%",
        "openKills": 276
      }
    },
    {
      "id": "blank",
      "nick": "blank",
      "team": "rta",
      "role": "Rifle",
      "age": 22,
      "rating": 1.23,
      "peak": 1.28,
      "style": "Standard rifler",
      "career": "Transfer from Skvely 2026B.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "71%",
        "openKills": 234
      }
    },
    {
      "id": "p3rf3ct",
      "nick": "P3rf3ct",
      "team": "skv",
      "role": "Entry",
      "age": 26,
      "rating": 1.29,
      "peak": 1.38,
      "style": "Old-school entry",
      "career": "Last elite season of old-school GOAT. Insane entries.",
      "awards": [
        "Entry of the Year 2021-2024"
      ],
      "stats": {
        "clutch": "41%",
        "lan": "76%",
        "openKills": 684
      }
    },
    {
      "id": "topson",
      "nick": "Topson",
      "team": "skv",
      "role": "Rifle",
      "age": 25,
      "rating": 1.29,
      "peak": 1.35,
      "style": "Tactical rifler",
      "career": "Core of Skvely veterans.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "73%",
        "openKills": 298
      }
    },
    {
      "id": "fly",
      "nick": "Fly",
      "team": "skv",
      "role": "Sniper",
      "age": 27,
      "rating": 1.27,
      "peak": 1.35,
      "style": "Old-school sniper",
      "career": "One of best snipers of old generation.",
      "awards": [
        "Sniper of the Year 2021-2022"
      ],
      "stats": {
        "clutch": "33%",
        "lan": "74%",
        "openKills": 245
      }
    },
    {
      "id": "ra1l",
      "nick": "Ra1l",
      "team": "skv",
      "role": "Rifle",
      "age": 26,
      "rating": 1.36,
      "peak": 1.42,
      "style": "Old-school veteran carry",
      "career": "One-club legend. Rumored Tornado transfer 2027.",
      "awards": [],
      "stats": {
        "clutch": "36%",
        "lan": "75%",
        "openKills": 312
      },
      "transfer": "Tornado (2027A)"
    },
    {
      "id": "emann",
      "nick": "emann",
      "team": "skv",
      "role": "Rifle",
      "age": 24,
      "rating": 1.08,
      "peak": 1.15,
      "style": "Role player",
      "career": "Young veteran.",
      "awards": [],
      "stats": {
        "clutch": "28%",
        "lan": "66%",
        "openKills": 187
      }
    },
    {
      "id": "mum1y",
      "nick": "Mum1y",
      "team": "gr",
      "role": "IGL",
      "age": 27,
      "rating": 1.35,
      "peak": 1.4,
      "style": "Utility IGL",
      "career": "Underrated monster. One of best utility players.",
      "awards": [
        "IGL candidate 2025"
      ],
      "stats": {
        "clutch": "34%",
        "lan": "73%",
        "openKills": 156
      }
    },
    {
      "id": "rush",
      "nick": "RUSH",
      "team": "gr",
      "role": "Rifle",
      "age": 26,
      "rating": 1.22,
      "peak": 1.28,
      "style": "Veteran rifler",
      "career": "Experienced player.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "71%",
        "openKills": 245
      }
    },
    {
      "id": "frisk",
      "nick": "Frisk",
      "team": "gr",
      "role": "Support",
      "age": 23,
      "rating": 1.06,
      "peak": 1.12,
      "style": "Defensive support",
      "career": "Reliable anchor.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "68%",
        "openKills": 167
      }
    },
    {
      "id": "uxako",
      "nick": "uxako",
      "team": "alp",
      "role": "Rifle",
      "age": 22,
      "rating": 1.13,
      "peak": 1.2,
      "style": "Standard rifler",
      "career": "Core of Alpha rebuild.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "68%",
        "openKills": 198
      }
    },
    {
      "id": "raskal",
      "nick": "Raskal",
      "team": "alp",
      "role": "Rifle",
      "age": 25,
      "rating": 1.26,
      "peak": 1.32,
      "style": "Veteran rifler",
      "career": "Retirement 2027A.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "71%",
        "openKills": 276
      },
      "transfer": "retirement (2027A)"
    },
    {
      "id": "zevs",
      "nick": "Zevs",
      "team": "alp",
      "role": "IGL",
      "age": 28,
      "rating": 1.24,
      "peak": 1.3,
      "style": "Tactical IGL",
      "career": "Veteran leader. Retirement possible 2027B.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "70%",
        "openKills": 145
      },
      "transfer": "retirement? (2027B)"
    },
    {
      "id": "jinxy",
      "nick": "Jinxy",
      "team": "mis",
      "role": "Sniper",
      "age": 16,
      "rating": 1.2,
      "peak": 1.47,
      "style": "LAN sensation",
      "career": "Future superstar. 16 years old LAN sensation. Future #1 candidate.",
      "awards": [
        "MVP CKT Zagreb 2026"
      ],
      "stats": {
        "clutch": "35%",
        "lan": "76%",
        "openKills": 298
      }
    },
    {
      "id": "cr1stal",
      "nick": "Cr1stal",
      "team": "mis",
      "role": "Rifle",
      "age": 17,
      "rating": 1.19,
      "peak": 1.44,
      "style": "Aggressive rifler",
      "career": "Most underrated rookie rifler. Transfer to PEGAS 2026B.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "75%",
        "openKills": 276
      },
      "transfer": "PEGAS (2026B)"
    },
    {
      "id": "iizx",
      "nick": "iizX",
      "team": "mis",
      "role": "Rifle",
      "age": 21,
      "rating": 1.21,
      "peak": 1.28,
      "style": "Aim-heavy",
      "career": "Core Mistral player.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "71%",
        "openKills": 267
      }
    },
    {
      "id": "epl1x",
      "nick": "epl1x",
      "team": "mis",
      "role": "Rifle",
      "age": 20,
      "rating": 1.21,
      "peak": 1.26,
      "style": "Fast rifler",
      "career": "Aggressive player.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "70%",
        "openKills": 254
      }
    },
    {
      "id": "swish",
      "nick": "Swish",
      "team": "mis",
      "role": "Entry",
      "age": 19,
      "rating": 1.22,
      "peak": 1.28,
      "style": "Aggressive entry",
      "career": "Fearless opener.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "71%",
        "openKills": 312
      }
    },
    {
      "id": "vraix",
      "nick": "vraix",
      "team": "mis",
      "role": "Support",
      "age": 22,
      "rating": 1.13,
      "peak": 1.2,
      "style": "Utility",
      "career": "Transfer to Aurora 2027A.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 156
      },
      "transfer": "Aurora (2027A)"
    },
    {
      "id": "m1lkys",
      "nick": "M1lkyS",
      "team": "tsp",
      "role": "Rifle",
      "age": 20,
      "rating": 1.3,
      "peak": 1.36,
      "style": "Star rifler",
      "career": "Core of Team Spirit rise.",
      "awards": [],
      "stats": {
        "clutch": "33%",
        "lan": "72%",
        "openKills": 287
      }
    },
    {
      "id": "h1kan",
      "nick": "h1kan",
      "team": "tsp",
      "role": "Rifle",
      "age": 21,
      "rating": 1.23,
      "peak": 1.29,
      "style": "Aim-heavy",
      "career": "Young talent.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "70%",
        "openKills": 276
      }
    },
    {
      "id": "boost1k",
      "nick": "boost1k",
      "team": "tsp",
      "role": "Support",
      "age": 19,
      "rating": 1.1,
      "peak": 1.16,
      "style": "Utility",
      "career": "Key addition for 2026.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 145
      }
    },
    {
      "id": "ttraze",
      "nick": "TTraze",
      "team": "pha",
      "role": "IGL",
      "age": 24,
      "rating": 1.33,
      "peak": 1.38,
      "style": "Tactical IGL",
      "career": "Leader of Phasa.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "71%",
        "openKills": 156
      }
    },
    {
      "id": "hiarka",
      "nick": "Hiarka",
      "team": "pha",
      "role": "Rifle",
      "age": 22,
      "rating": 1.25,
      "peak": 1.3,
      "style": "Star rifler",
      "career": "Key Phasa player.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "70%",
        "openKills": 267
      }
    },
    {
      "id": "el1an",
      "nick": "el1an",
      "team": "irb",
      "role": "Sniper",
      "age": 23,
      "rating": 1.2,
      "peak": 1.26,
      "style": "Aggressive sniper",
      "career": "CIS sniper talent.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 234
      }
    },
    {
      "id": "zuni",
      "nick": "Zuni",
      "team": "ctx",
      "role": "Rifle",
      "age": 21,
      "rating": 1.16,
      "peak": 1.22,
      "style": "Aim-heavy",
      "career": "Core of cataRX.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "68%",
        "openKills": 276
      }
    },
    {
      "id": "eragon",
      "nick": "eragon",
      "team": "ctx",
      "role": "Rifle",
      "age": 22,
      "rating": 1.17,
      "peak": 1.23,
      "style": "Veteran rifler",
      "career": "Experienced player.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 254
      }
    },
    {
      "id": "mirrox",
      "nick": "Mirrox",
      "team": "ctx",
      "role": "IGL",
      "age": 25,
      "rating": 1.13,
      "peak": 1.2,
      "style": "Strategic IGL",
      "career": "Leader of cataRX.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "70%",
        "openKills": 134
      }
    },
    {
      "id": "shane",
      "nick": "Shane",
      "team": "inv",
      "role": "Rifle",
      "age": 24,
      "rating": 1.2,
      "peak": 1.26,
      "style": "Clutch rifler",
      "career": "Transfer to Falcade 2026B.",
      "awards": [],
      "stats": {
        "clutch": "34%",
        "lan": "71%",
        "openKills": 245
      },
      "transfer": "Falcade (2026B)"
    },
    {
      "id": "phantom",
      "nick": "phantom",
      "team": "inv",
      "role": "Rifle",
      "age": 21,
      "rating": 1.17,
      "peak": 1.23,
      "style": "Aggressive",
      "career": "Young talent.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "70%",
        "openKills": 267
      }
    },
    {
      "id": "zany",
      "nick": "Zany",
      "team": "kar",
      "role": "Rifle",
      "age": 22,
      "rating": 1.16,
      "peak": 1.22,
      "style": "Star rifler",
      "career": "Key Karmine player.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "68%",
        "openKills": 276
      }
    },
    {
      "id": "raven",
      "nick": "Raven",
      "team": "tal",
      "role": "IGL",
      "age": 23,
      "rating": 1.23,
      "peak": 1.28,
      "style": "Tactical IGL",
      "career": "Leader of Team Talon.",
      "awards": [],
      "stats": {
        "clutch": "31%",
        "lan": "70%",
        "openKills": 156
      }
    },
    {
      "id": "enrox",
      "nick": "enrox",
      "team": "inf",
      "role": "Rifle",
      "age": 20,
      "rating": 1.1,
      "peak": 1.16,
      "style": "Young rifler",
      "career": "Transfer to Aurora rumored 2027A.",
      "awards": [],
      "stats": {
        "clutch": "28%",
        "lan": "67%",
        "openKills": 198
      },
      "transfer": "Aurora? (2027A)"
    },
    {
      "id": "lufka",
      "nick": "lufka",
      "team": "pho",
      "role": "Rifle",
      "age": 22,
      "rating": 1.21,
      "peak": 1.26,
      "style": "Veteran",
      "career": "Transfer to PEGAS 2026B.",
      "awards": [],
      "stats": {
        "clutch": "32%",
        "lan": "70%",
        "openKills": 245
      },
      "transfer": "PEGAS (2026B)"
    },
    {
      "id": "reiko",
      "nick": "reiko",
      "team": "env",
      "role": "Rifle",
      "age": 24,
      "rating": 1.2,
      "peak": 1.26,
      "style": "Star rifler",
      "career": "Core of Team Envy.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 267
      }
    },
    {
      "id": "nazz",
      "nick": "nazz",
      "team": "tgx",
      "role": "Rifle",
      "age": 21,
      "rating": 1.12,
      "peak": 1.18,
      "style": "Aggressive",
      "career": "Young talent.",
      "awards": [],
      "stats": {
        "clutch": "28%",
        "lan": "67%",
        "openKills": 234
      }
    },
    {
      "id": "artte",
      "nick": "ArTte",
      "team": "tgx",
      "role": "IGL",
      "age": 25,
      "rating": 1.14,
      "peak": 1.2,
      "style": "Tactical IGL",
      "career": "Leader of TGalaxy.",
      "awards": [],
      "stats": {
        "clutch": "30%",
        "lan": "69%",
        "openKills": 145
      }
    },
    {
      "id": "forever",
      "nick": "Forever",
      "team": "inf",
      "role": "Rifle",
      "age": 22,
      "rating": 1.12,
      "peak": 1.18,
      "style": "Stable rifler",
      "career": "Consistent performer.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "68%",
        "openKills": 198
      }
    },
    {
      "id": "kylar",
      "nick": "Kylar",
      "team": "inf",
      "role": "Sniper",
      "age": 20,
      "rating": 1.05,
      "peak": 1.12,
      "style": "Young sniper",
      "career": "Transfer to Phasa 2027A.",
      "awards": [],
      "stats": {
        "clutch": "27%",
        "lan": "66%",
        "openKills": 156
      },
      "transfer": "Phasa (2027A)"
    },
    {
      "id": "arfy",
      "nick": "arfy",
      "team": "nao",
      "role": "Rifle",
      "age": 19,
      "rating": 0.97,
      "peak": 1.05,
      "style": "Graduate star",
      "career": "Top NAOS player.",
      "awards": [],
      "stats": {
        "clutch": "26%",
        "lan": "64%",
        "openKills": 167
      }
    },
    {
      "id": "nia",
      "nick": "Nia",
      "team": "fir",
      "role": "IGL",
      "age": 24,
      "rating": 1.15,
      "peak": 1.22,
      "style": "Tactical IGL",
      "career": "Leader of firix.",
      "awards": [],
      "stats": {
        "clutch": "29%",
        "lan": "68%",
        "openKills": 134
      }
    },
    {
      "id": "joker",
      "nick": "Joker",
      "team": "404",
      "role": "IGL",
      "age": 23,
      "rating": 1.2,
      "peak": 1.26,
      "style": "Aggressive IGL",
      "career": "Leader of 404 team.",
      "awards": [],
      "stats": {
        "clutch": "28%",
        "lan": "67%",
        "openKills": 156
      }
    },
    {
      "id": "zzergy",
      "nick": "ZZergy",
      "team": "pjt",
      "role": "Rifle",
      "age": 18,
      "rating": 1.1,
      "peak": 1.18,
      "style": "Young talent",
      "career": "Top PJT prospect.",
      "awards": [],
      "stats": {
        "clutch": "25%",
        "lan": "65%",
        "openKills": 198
      }
    }
  ],
  "tournaments": [
    {
      "id": "sbm-krakow-2026",
      "name": "SBM Krakow 2026 Winter",
      "type": "SBM",
      "dates": "22-25 января 2026",
      "location": "Krakow",
      "prizePool": "$500,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "PEGAS",
        "2nd": "AUR",
        "3rd": "TO_R",
        "mvp": "jayS"
      }
    },
    {
      "id": "sbm-atlanta-2026",
      "name": "SBM Atlanta 2026 Spring",
      "type": "SBM",
      "dates": "26-29 марта 2026",
      "location": "Atlanta",
      "prizePool": "$500,000",
      "teams": [
        "PEGAS",
        "TO_R",
        "APX",
        "FALC",
        "AUR",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "PEGAS",
        "2nd": "TO_R",
        "3rd": "APX",
        "mvp": "dev1ce"
      }
    },
    {
      "id": "sbm-portu-2026",
      "name": "SBM Portu 2026",
      "type": "SBM",
      "dates": "2-5 мая 2026",
      "location": "Portu",
      "prizePool": "$500,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "AUR",
        "2nd": "PEGAS",
        "3rd": "APX",
        "mvp": "Vo1ce"
      }
    },
    {
      "id": "sbm-brno-2026",
      "name": "SBM Brno 2026 Summer",
      "type": "SBM",
      "dates": "14-17 мая 2026",
      "location": "Brno",
      "prizePool": "$500,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "FALC",
        "2nd": "APX",
        "3rd": "RTA",
        "mvp": "imffy"
      }
    },
    {
      "id": "tsm-valencia-2026",
      "name": "TSM Valencia 2026 Spring",
      "type": "TSM",
      "dates": "15-19 апреля 2026",
      "location": "Valencia",
      "prizePool": "$3,500,000",
      "teams": [
        "PEGAS",
        "FALC",
        "MIS",
        "CTX",
        "APX",
        "GR",
        "INV",
        "AUR",
        "FOX",
        "TO_R",
        "FIR",
        "RTA",
        "SKV",
        "INF",
        "SER",
        "KAR"
      ],
      "results": {
        "1st": "PEGAS",
        "2nd": "FALC",
        "3rd": "MIS",
        "mvp": "jayS"
      }
    },
    {
      "id": "tsm-shanghai-2026",
      "name": "TSM Shanghai 2026 Summer",
      "type": "TSM",
      "dates": "8-12 июля 2026",
      "location": "Shanghai",
      "prizePool": "$3,500,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "TBD",
        "2nd": "TBD",
        "3rd": "TBD",
        "mvp": "TBD"
      }
    },
    {
      "id": "sec-latvia-2026",
      "name": "SEC Latvia 2026",
      "type": "SEC",
      "dates": "14-18 октября 2026",
      "location": "Latvia",
      "prizePool": "$1,000,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "TBD",
        "2nd": "TBD",
        "3rd": "TBD",
        "mvp": "TBD"
      }
    },
    {
      "id": "ckt-copenhagen-2026",
      "name": "CKT Copenhagen 2026",
      "type": "CKT",
      "dates": "5-8 февраля 2026",
      "location": "Copenhagen",
      "prizePool": "$250,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR",
        "ENV",
        "IRB",
        "TGX",
        "INF",
        "TAL"
      ],
      "results": {
        "1st": "PEGAS",
        "2nd": "AUR",
        "3rd": "TO_R",
        "mvp": "jayS"
      }
    },
    {
      "id": "ckt-zagreb-2026",
      "name": "CKT Zagreb 2026",
      "type": "CKT",
      "dates": "12-15 марта 2026",
      "location": "Zagreb",
      "prizePool": "$250,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "PEGAS",
        "2nd": "TO_R",
        "3rd": "MIS",
        "mvp": "Jinxy"
      }
    },
    {
      "id": "ckt-bilbao-2026",
      "name": "CKT Bilbao 2026",
      "type": "CKT",
      "dates": "2-5 апреля 2026",
      "location": "Bilbao",
      "prizePool": "$250,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "FALC",
        "2nd": "PEGAS",
        "3rd": "AUR",
        "mvp": "Vo1ce"
      }
    },
    {
      "id": "ckt-innsbruck-2026",
      "name": "CKT Innsbruck 2026",
      "type": "CKT",
      "dates": "21-24 мая 2026",
      "location": "Innsbruck",
      "prizePool": "$250,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "TBD",
        "2nd": "TBD",
        "3rd": "TBD",
        "mvp": "TBD"
      }
    },
    {
      "id": "ckt-lublin-2026",
      "name": "CKT Lublin 2026",
      "type": "CKT",
      "dates": "11-14 июня 2026",
      "location": "Lublin",
      "prizePool": "$250,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "TBD",
        "2nd": "TBD",
        "3rd": "TBD",
        "mvp": "TBD"
      }
    },
    {
      "id": "sem-lemans-2026",
      "name": "SEM Le Mans 2026",
      "type": "SEM",
      "dates": "19-22 марта 2026",
      "location": "Le Mans",
      "prizePool": "$400,000",
      "teams": [
        "FALC",
        "APX",
        "RTA",
        "SKV",
        "GR",
        "CTX",
        "INV",
        "KAR",
        "PHA",
        "IRB",
        "ENV",
        "TGX",
        "INF",
        "TAL",
        "MIS",
        "ALP"
      ],
      "results": {
        "1st": "FALC",
        "2nd": "APX",
        "3rd": "RTA",
        "mvp": "imffy"
      }
    },
    {
      "id": "sem-neapol-2026",
      "name": "SEM Neapol 2026",
      "type": "SEM",
      "dates": "28-31 марта 2026",
      "location": "Neapol",
      "prizePool": "$400,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "PEGAS",
        "2nd": "AUR",
        "3rd": "TO_R",
        "mvp": "dev1ce"
      }
    },
    {
      "id": "sem-oslo-2026",
      "name": "SEM Oslo 2026",
      "type": "SEM",
      "dates": "25-28 июня 2026",
      "location": "Oslo",
      "prizePool": "$400,000",
      "teams": [
        "PEGAS",
        "AUR",
        "TO_R",
        "APX",
        "FALC",
        "MIS",
        "SKV",
        "RTA",
        "FOX",
        "GR",
        "ALP",
        "TSP",
        "PHA",
        "CTX",
        "INV",
        "KAR"
      ],
      "results": {
        "1st": "TBD",
        "2nd": "TBD",
        "3rd": "TBD",
        "mvp": "TBD"
      }
    },
    {
      "id": "ysr-tourin-2026b",
      "name": "YSR Tourin 2026B",
      "type": "YSR",
      "dates": "30 июля - 2 августа 2026",
      "location": "Tourin",
      "prizePool": "$200,000",
      "teams": [],
      "results": {
        "1st": "TBD",
        "2nd": "TBD",
        "3rd": "TBD",
        "mvp": "TBD"
      }
    }
  ],
  "schedule": [
    {
      "id": "s1",
      "date": "2026-05-11",
      "time": "16:00",
      "team1": "pegas",
      "team2": "fox",
      "odds1": 1.28,
      "odds2": 3.55,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s2",
      "date": "2026-05-11",
      "time": "18:30",
      "team1": "aur",
      "team2": "alp",
      "odds1": 1.41,
      "odds2": 2.9,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s3",
      "date": "2026-05-11",
      "time": "21:00",
      "team1": "falc",
      "team2": "gr",
      "odds1": 1.62,
      "odds2": 2.2,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s4",
      "date": "2026-05-12",
      "time": "16:00",
      "team1": "tor",
      "team2": "skv",
      "odds1": 1.58,
      "odds2": 2.35,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s5",
      "date": "2026-05-12",
      "time": "18:30",
      "team1": "apx",
      "team2": "rta",
      "odds1": 1.74,
      "odds2": 2.0,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s6",
      "date": "2026-05-12",
      "time": "21:00",
      "team1": "pegas",
      "team2": "aur",
      "odds1": 1.72,
      "odds2": 2.05,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s7",
      "date": "2026-05-13",
      "time": "16:00",
      "team1": "fox",
      "team2": "alp",
      "odds1": 1.76,
      "odds2": 1.95,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s8",
      "date": "2026-05-13",
      "time": "18:30",
      "team1": "gr",
      "team2": "skv",
      "odds1": 1.61,
      "odds2": 2.28,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s9",
      "date": "2026-05-13",
      "time": "21:00",
      "team1": "falc",
      "team2": "tor",
      "odds1": 1.83,
      "odds2": 1.91,
      "tournament": "SBC Ultimate",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s10",
      "date": "2026-05-11",
      "time": "12:00",
      "team1": "pha",
      "team2": "ctx",
      "odds1": 1.89,
      "odds2": 1.87,
      "tournament": "SBC Direct",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s11",
      "date": "2026-05-11",
      "time": "15:00",
      "team1": "kar",
      "team2": "inf",
      "odds1": 1.6,
      "odds2": 2.24,
      "tournament": "SBC Direct",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s12",
      "date": "2026-05-11",
      "time": "18:00",
      "team1": "fir",
      "team2": "tgx",
      "odds1": 1.92,
      "odds2": 1.82,
      "tournament": "SBC Direct",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s13",
      "date": "2026-05-11",
      "time": "21:00",
      "team1": "pho",
      "team2": "tal",
      "odds1": 1.73,
      "odds2": 2.05,
      "tournament": "SBC Direct",
      "week": "Week 1",
      "result": null
    },
    {
      "id": "s14",
      "date": "2026-05-18",
      "time": "16:00",
      "team1": "pegas",
      "team2": "rta",
      "odds1": 1.35,
      "odds2": 3.12,
      "tournament": "SBC Ultimate",
      "week": "Week 2",
      "result": null
    },
    {
      "id": "s15",
      "date": "2026-05-18",
      "time": "18:30",
      "team1": "aur",
      "team2": "fox",
      "odds1": 1.48,
      "odds2": 2.56,
      "tournament": "SBC Ultimate",
      "week": "Week 2",
      "result": null
    },
    {
      "id": "s16",
      "date": "2026-05-18",
      "time": "21:00",
      "team1": "tor",
      "team2": "alp",
      "odds1": 1.37,
      "odds2": 2.95,
      "tournament": "SBC Ultimate",
      "week": "Week 2",
      "result": null
    },
    {
      "id": "s17",
      "date": "2026-05-19",
      "time": "16:00",
      "team1": "apx",
      "team2": "skv",
      "odds1": 1.69,
      "odds2": 2.12,
      "tournament": "SBC Ultimate",
      "week": "Week 2",
      "result": null
    },
    {
      "id": "s18",
      "date": "2026-05-19",
      "time": "18:30",
      "team1": "falc",
      "team2": "pegas",
      "odds1": 2.08,
      "odds2": 1.73,
      "tournament": "SBC Ultimate",
      "week": "Week 2",
      "result": null
    },
    {
      "id": "s19",
      "date": "2026-05-19",
      "time": "21:00",
      "team1": "gr",
      "team2": "aur",
      "odds1": 2.31,
      "odds2": 1.59,
      "tournament": "SBC Ultimate",
      "week": "Week 2",
      "result": null
    },
    {
      "id": "s20",
      "date": "2026-05-26",
      "time": "16:00",
      "team1": "pegas",
      "team2": "gr",
      "odds1": 1.29,
      "odds2": 3.41,
      "tournament": "SBC Ultimate",
      "week": "Week 3",
      "result": null
    },
    {
      "id": "s21",
      "date": "2026-05-26",
      "time": "18:30",
      "team1": "tor",
      "team2": "apx",
      "odds1": 1.95,
      "odds2": 1.79,
      "tournament": "SBC Ultimate",
      "week": "Week 3",
      "result": null
    },
    {
      "id": "s22",
      "date": "2026-05-26",
      "time": "21:00",
      "team1": "aur",
      "team2": "falc",
      "odds1": 1.97,
      "odds2": 1.82,
      "tournament": "SBC Ultimate",
      "week": "Week 3",
      "result": null
    },
    {
      "id": "s23",
      "date": "2026-05-27",
      "time": "16:00",
      "team1": "fox",
      "team2": "skv",
      "odds1": 1.83,
      "odds2": 1.92,
      "tournament": "SBC Ultimate",
      "week": "Week 3",
      "result": null
    },
    {
      "id": "s24",
      "date": "2026-05-27",
      "time": "18:30",
      "team1": "alp",
      "team2": "rta",
      "odds1": 2.06,
      "odds2": 1.72,
      "tournament": "SBC Ultimate",
      "week": "Week 3",
      "result": null
    },
    {
      "id": "s25",
      "date": "2026-05-27",
      "time": "21:00",
      "team1": "pegas",
      "team2": "tor",
      "odds1": 1.74,
      "odds2": 2.01,
      "tournament": "SBC Ultimate",
      "week": "Week 3",
      "result": null
    },
    {
      "id": "s26",
      "date": "2026-06-02",
      "time": "16:00",
      "team1": "pegas",
      "team2": "alp",
      "odds1": 1.19,
      "odds2": 4.7,
      "tournament": "SBC Ultimate",
      "week": "June W1",
      "result": null
    },
    {
      "id": "s27",
      "date": "2026-06-02",
      "time": "18:30",
      "team1": "aur",
      "team2": "rta",
      "odds1": 1.64,
      "odds2": 2.14,
      "tournament": "SBC Ultimate",
      "week": "June W1",
      "result": null
    },
    {
      "id": "s28",
      "date": "2026-06-02",
      "time": "21:00",
      "team1": "tor",
      "team2": "fox",
      "odds1": 1.57,
      "odds2": 2.26,
      "tournament": "SBC Ultimate",
      "week": "June W1",
      "result": null
    },
    {
      "id": "s29",
      "date": "2026-06-03",
      "time": "16:00",
      "team1": "apx",
      "team2": "gr",
      "odds1": 1.77,
      "odds2": 1.98,
      "tournament": "SBC Ultimate",
      "week": "June W1",
      "result": null
    },
    {
      "id": "s30",
      "date": "2026-06-03",
      "time": "18:30",
      "team1": "falc",
      "team2": "skv",
      "odds1": 1.52,
      "odds2": 2.44,
      "tournament": "SBC Ultimate",
      "week": "June W1",
      "result": null
    },
    {
      "id": "s31",
      "date": "2026-06-03",
      "time": "21:00",
      "team1": "pegas",
      "team2": "apx",
      "odds1": 1.63,
      "odds2": 2.19,
      "tournament": "SBC Ultimate",
      "week": "June W1",
      "result": null
    },
    {
      "id": "s32",
      "date": "2026-06-09",
      "time": "16:00",
      "team1": "pegas",
      "team2": "skv",
      "odds1": 1.44,
      "odds2": 2.62,
      "tournament": "SBC Ultimate",
      "week": "June W2",
      "result": null
    },
    {
      "id": "s33",
      "date": "2026-06-09",
      "time": "18:30",
      "team1": "aur",
      "team2": "tor",
      "odds1": 2.02,
      "odds2": 1.74,
      "tournament": "SBC Ultimate",
      "week": "June W2",
      "result": null
    },
    {
      "id": "s34",
      "date": "2026-06-09",
      "time": "21:00",
      "team1": "falc",
      "team2": "alp",
      "odds1": 1.29,
      "odds2": 3.39,
      "tournament": "SBC Ultimate",
      "week": "June W2",
      "result": null
    },
    {
      "id": "s35",
      "date": "2026-06-10",
      "time": "17:00",
      "team1": "apx",
      "team2": "fox",
      "odds1": 1.65,
      "odds2": 2.16,
      "tournament": "YSBL Ultimate",
      "week": "June W2",
      "result": null
    },
    {
      "id": "s36",
      "date": "2026-06-10",
      "time": "19:30",
      "team1": "gr",
      "team2": "rta",
      "odds1": 1.78,
      "odds2": 1.94,
      "tournament": "YSBL Ultimate",
      "week": "June W2",
      "result": null
    },
    {
      "id": "s37",
      "date": "2026-06-10",
      "time": "22:00",
      "team1": "pegas",
      "team2": "aur",
      "odds1": 1.73,
      "odds2": 2.04,
      "tournament": "YSBL Ultimate",
      "week": "June W2",
      "result": null
    },
    {
      "id": "s38",
      "date": "2026-06-16",
      "time": "16:00",
      "team1": "tor",
      "team2": "gr",
      "odds1": 1.47,
      "odds2": 2.55,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s39",
      "date": "2026-06-16",
      "time": "18:30",
      "team1": "apx",
      "team2": "aur",
      "odds1": 2.04,
      "odds2": 1.75,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s40",
      "date": "2026-06-16",
      "time": "21:00",
      "team1": "pegas",
      "team2": "falc",
      "odds1": 1.79,
      "odds2": 1.96,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s41",
      "date": "2026-06-17",
      "time": "16:00",
      "team1": "fox",
      "team2": "rta",
      "odds1": 1.89,
      "odds2": 1.86,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s42",
      "date": "2026-06-17",
      "time": "18:30",
      "team1": "alp",
      "team2": "skv",
      "odds1": 2.12,
      "odds2": 1.67,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s43",
      "date": "2026-06-17",
      "time": "21:00",
      "team1": "tor",
      "team2": "pegas",
      "odds1": 2.08,
      "odds2": 1.71,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s44",
      "date": "2026-06-20",
      "time": "17:00",
      "team1": "falc",
      "team2": "aur",
      "odds1": 1.93,
      "odds2": 1.82,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s45",
      "date": "2026-06-20",
      "time": "19:30",
      "team1": "apx",
      "team2": "tor",
      "odds1": 2.0,
      "odds2": 1.77,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s46",
      "date": "2026-06-20",
      "time": "22:00",
      "team1": "gr",
      "team2": "alp",
      "odds1": 1.41,
      "odds2": 2.74,
      "tournament": "SBC Ultimate",
      "week": "June W3",
      "result": null
    },
    {
      "id": "s47",
      "date": "2026-06-23",
      "time": "16:00",
      "team1": "pegas",
      "team2": "fox",
      "odds1": 1.24,
      "odds2": 3.78,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s48",
      "date": "2026-06-23",
      "time": "18:30",
      "team1": "aur",
      "team2": "gr",
      "odds1": 1.66,
      "odds2": 2.12,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s49",
      "date": "2026-06-23",
      "time": "21:00",
      "team1": "falc",
      "team2": "tor",
      "odds1": 1.98,
      "odds2": 1.81,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s50",
      "date": "2026-06-24",
      "time": "16:00",
      "team1": "apx",
      "team2": "alp",
      "odds1": 1.36,
      "odds2": 2.98,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s51",
      "date": "2026-06-24",
      "time": "18:30",
      "team1": "rta",
      "team2": "skv",
      "odds1": 1.82,
      "odds2": 1.91,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s52",
      "date": "2026-06-24",
      "time": "21:00",
      "team1": "pegas",
      "team2": "aur",
      "odds1": 1.75,
      "odds2": 2.02,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s53",
      "date": "2026-06-29",
      "time": "17:00",
      "team1": "tor",
      "team2": "skv",
      "odds1": 1.64,
      "odds2": 2.2,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s54",
      "date": "2026-06-29",
      "time": "19:30",
      "team1": "aur",
      "team2": "fox",
      "odds1": 1.48,
      "odds2": 2.58,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    },
    {
      "id": "s55",
      "date": "2026-06-29",
      "time": "22:00",
      "team1": "falc",
      "team2": "pegas",
      "odds1": 2.12,
      "odds2": 1.69,
      "tournament": "SBC Ultimate",
      "week": "June W4",
      "result": null
    }
  ],
  "rankings": {
    "teams": [
      {
        "team": "pegas",
        "rating": 1.36,
        "trend": "↓",
        "form": "WWWWW"
      },
      {
        "team": "falc",
        "rating": 1.34,
        "trend": "↑",
        "form": "WWLWW"
      },
      {
        "team": "aur",
        "rating": 1.33,
        "trend": "↑",
        "form": "WLWWW"
      },
      {
        "team": "tor",
        "rating": 1.29,
        "trend": "↓",
        "form": "LWLWW"
      },
      {
        "team": "apx",
        "rating": 1.27,
        "trend": "→",
        "form": "WLWLW"
      },
      {
        "team": "rta",
        "rating": 1.23,
        "trend": "→",
        "form": "WLLLW"
      },
      {
        "team": "fox",
        "rating": 1.18,
        "trend": "→",
        "form": "LWLWL"
      },
      {
        "team": "gr",
        "rating": 1.15,
        "trend": "↑",
        "form": "WLWLL"
      },
      {
        "team": "skv",
        "rating": 0.89,
        "trend": "↓",
        "form": "LLWLL"
      },
      {
        "team": "alp",
        "rating": 0.79,
        "trend": "↓",
        "form": "LLLLL"
      }
    ],
    "players": [
      {
        "player": "jays",
        "rating": 1.48,
        "trend": "→"
      },
      {
        "player": "imffy",
        "rating": 1.48,
        "trend": "↑"
      },
      {
        "player": "jinxy",
        "rating": 1.47,
        "trend": "↑↑"
      },
      {
        "player": "ille",
        "rating": 1.46,
        "trend": "↑"
      },
      {
        "player": "cr1stal",
        "rating": 1.44,
        "trend": "↑"
      },
      {
        "player": "dev1ce",
        "rating": 1.43,
        "trend": "→"
      },
      {
        "player": "toronto",
        "rating": 1.42,
        "trend": "→"
      },
      {
        "player": "iizx",
        "rating": 1.42,
        "trend": "↑"
      },
      {
        "player": "eragon",
        "rating": 1.4,
        "trend": "↑"
      },
      {
        "player": "blad3",
        "rating": 1.39,
        "trend": "→"
      }
    ]
  },
  "maps": [
    {
      "name": "Triumph Arena",
      "size": "1200x1500",
      "type": "Hybrid",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Astana Arena",
      "size": "1500x2000",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Poland Arena",
      "size": "2000x2000",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Tourin Arena",
      "size": "700x1000",
      "type": "Hybrid",
      "class": "MK",
      "home": "Aurora"
    },
    {
      "name": "SKY Arena",
      "size": "1500x2000",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Valencia Arena",
      "size": "800x1200",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Sydney Arena",
      "size": "800x1200",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Oaklend SBA",
      "size": "800x900",
      "type": "Hybrid",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Belgium SBA",
      "size": "1000x1200",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Wales Arena",
      "size": "900x1200",
      "type": "Open",
      "class": "MK",
      "home": ""
    },
    {
      "name": "Stongholm Arena",
      "size": "2000x2000",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Copenhagen Arena",
      "size": "800x500",
      "type": "Covered",
      "class": "FK",
      "home": "RTA"
    },
    {
      "name": "Noridge Arena",
      "size": "700x1000",
      "type": "Open",
      "class": "FK",
      "home": "PEGAS"
    },
    {
      "name": "Brno SBA",
      "size": "1500x2500",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Shtugart Arena",
      "size": "400x300",
      "type": "Hybrid",
      "class": "FK",
      "home": "Falcade"
    },
    {
      "name": "LeMans SBA",
      "size": "1200x1500",
      "type": "Open",
      "class": "FK",
      "home": "Apex"
    },
    {
      "name": "Antalya SBA",
      "size": "300x550",
      "type": "Hybrid",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Portu SBA",
      "size": "500x600",
      "type": "Hybrid",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Kair Arena",
      "size": "700x600",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Vegas Arena",
      "size": "400x600",
      "type": "Cover",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Sao Paulo SBA",
      "size": "500x600",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Innsbruck Arena",
      "size": "600x900",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Zurich Arena",
      "size": "400x300",
      "type": "Cover",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Krakow Arena",
      "size": "600x1000",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Atlanta SBA",
      "size": "400x600",
      "type": "Hybrid",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Lublin Arena",
      "size": "1000x700",
      "type": "Open",
      "class": "FK",
      "home": "Skvely"
    },
    {
      "name": "Cyprus SBA",
      "size": "400x300",
      "type": "Hybrid",
      "class": "FK",
      "home": "Mistral"
    },
    {
      "name": "Neapol SBA",
      "size": "700x800",
      "type": "Hybrid",
      "class": "FK",
      "home": "Tornado"
    },
    {
      "name": "Bilbao Arena",
      "size": "500x700",
      "type": "Open",
      "class": "FK",
      "home": ""
    },
    {
      "name": "Fox Arena",
      "size": "300x400",
      "type": "Cover",
      "class": "SK",
      "home": "Foxes"
    },
    {
      "name": "Zagreb SBA",
      "size": "600x700",
      "type": "Hybrid",
      "class": "FK",
      "home": "GRTeam"
    },
    {
      "name": "Verona SBA",
      "size": "500x300",
      "type": "Hybrid",
      "class": "SK",
      "home": "Alpha"
    }
  ],
  "awards": [
    {
      "year": 2025,
      "category": "Team of the Year",
      "winner": "PEGAS"
    },
    {
      "year": 2024,
      "category": "Team of the Year",
      "winner": "MERCY"
    },
    {
      "year": 2023,
      "category": "Team of the Year",
      "winner": "MERCY"
    },
    {
      "year": 2022,
      "category": "Team of the Year",
      "winner": "Skvely"
    },
    {
      "year": 2021,
      "category": "Team of the Year",
      "winner": "Skvely"
    },
    {
      "year": 2020,
      "category": "Team of the Year",
      "winner": "Skvely"
    },
    {
      "year": 2019,
      "category": "Team of the Year",
      "winner": "Skvely"
    },
    {
      "year": 2025,
      "category": "Breakout of the Year",
      "winner": "Mistral"
    },
    {
      "year": 2024,
      "category": "Breakout of the Year",
      "winner": "NAOS"
    },
    {
      "year": 2023,
      "category": "Breakout of the Year",
      "winner": "Foxes"
    },
    {
      "year": 2022,
      "category": "Breakout of the Year",
      "winner": "Phasa"
    },
    {
      "year": 2025,
      "category": "Rival Team Award",
      "winner": "Apex"
    },
    {
      "year": 2024,
      "category": "Rival Team Award",
      "winner": "PEGAS"
    },
    {
      "year": 2023,
      "category": "Rival Team Award",
      "winner": "Tornado"
    },
    {
      "year": 2022,
      "category": "Rival Team Award",
      "winner": "Tornado"
    },
    {
      "year": 2021,
      "category": "Rival Team Award",
      "winner": "RTA"
    },
    {
      "year": 2020,
      "category": "Rival Team Award",
      "winner": "RTA"
    },
    {
      "year": 2019,
      "category": "Rival Team Award",
      "winner": "RTA"
    },
    {
      "year": 2025,
      "category": "Player of the Year",
      "winner": "jayS"
    },
    {
      "year": 2024,
      "category": "Player of the Year",
      "winner": "nixxys"
    },
    {
      "year": 2023,
      "category": "Player of the Year",
      "winner": "KennyS"
    },
    {
      "year": 2022,
      "category": "Player of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2021,
      "category": "Player of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2020,
      "category": "Player of the Year",
      "winner": "SAD"
    },
    {
      "year": 2019,
      "category": "Player of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2025,
      "category": "Sniper of the Year",
      "winner": "dev1ce"
    },
    {
      "year": 2024,
      "category": "Sniper of the Year",
      "winner": "KennyS"
    },
    {
      "year": 2023,
      "category": "Sniper of the Year",
      "winner": "KennyS"
    },
    {
      "year": 2022,
      "category": "Sniper of the Year",
      "winner": "Fly"
    },
    {
      "year": 2021,
      "category": "Sniper of the Year",
      "winner": "Fly"
    },
    {
      "year": 2025,
      "category": "Rifler of the Year",
      "winner": "jayS"
    },
    {
      "year": 2024,
      "category": "Rifler of the Year",
      "winner": "jayS"
    },
    {
      "year": 2023,
      "category": "Rifler of the Year",
      "winner": "nixxys"
    },
    {
      "year": 2022,
      "category": "Rifler of the Year",
      "winner": "SAD"
    },
    {
      "year": 2021,
      "category": "Rifler of the Year",
      "winner": "SAD"
    },
    {
      "year": 2025,
      "category": "Entry of the Year",
      "winner": "zalgo"
    },
    {
      "year": 2024,
      "category": "Entry of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2023,
      "category": "Entry of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2022,
      "category": "Entry of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2021,
      "category": "Entry of the Year",
      "winner": "P3rfect"
    },
    {
      "year": 2025,
      "category": "IGL of the Year",
      "winner": "Blad3"
    },
    {
      "year": 2024,
      "category": "IGL of the Year",
      "winner": "Blad3"
    },
    {
      "year": 2023,
      "category": "IGL of the Year",
      "winner": "NEO"
    },
    {
      "year": 2022,
      "category": "IGL of the Year",
      "winner": "Blad3"
    },
    {
      "year": 2021,
      "category": "IGL of the Year",
      "winner": "Blad3"
    },
    {
      "year": 2025,
      "category": "Breakout Player",
      "winner": "dev1ce"
    },
    {
      "year": 2024,
      "category": "Breakout Player",
      "winner": "imffy"
    },
    {
      "year": 2023,
      "category": "Breakout Player",
      "winner": "jayS"
    },
    {
      "year": 2022,
      "category": "Breakout Player",
      "winner": "Sw1tch"
    }
  ],
  "records": [
    {
      "label": "Highest LAN Rating",
      "holder": "jayS",
      "value": "1.49 (SBM Krakow 2026)"
    },
    {
      "label": "Highest Single Map Rating",
      "holder": "jayS",
      "value": "1.49 vs Kerden (2026)"
    },
    {
      "label": "Most Opening Kills (Season)",
      "holder": "P3rfect",
      "value": "684 (2020A)"
    },
    {
      "label": "Best Clutch Win Rate",
      "holder": "jayS",
      "value": "43% (min. 50)"
    },
    {
      "label": "Longest Map Winstreak",
      "holder": "PEGAS",
      "value": "18 (Noridge)"
    },
    {
      "label": "Best BO5 Winrate",
      "holder": "PEGAS",
      "value": "78% OAT"
    },
    {
      "label": "Highest Viewership",
      "holder": "PEGAS vs Tornado",
      "value": "2.8M (SBM Valencia 2025)"
    },
    {
      "label": "Best Rookie Season",
      "holder": "dev1ce",
      "value": "1.29 (2024)"
    }
  ],
  "storylines": [
    "PEGAS analysts accused of 'anti-fun' hyper-structured gameplay.",
    "Tornado constantly trends after emotional player cams and internal frustrations.",
    "Foxes fanbase becoming one of the most toxic communities in SBC.",
    "Aurora gaining huge popularity among younger viewers after aggressive 2026A style.",
    "Mistral called 'best unofficial roster in history' after Valencia Major run.",
    "Community split on whether Jinxy is overhyped or future world #1.",
    "RTA respected as hardest BO3 opponent despite weak trophies.",
    "Falcade praised for turning chaotic players into elite LAN performers.",
    "Alpha criticized for poor talent development and outdated system.",
    "Direct teams demanding larger prize pools after increasing viewership.",
    "Graduate scene growing rapidly because of upset-heavy qualifiers.",
    "Team Spirit gaining cult СНГ fanbase despite inconsistent results.",
    "Skvely veterans considered 'last old-school SBC roster'.",
    "catarx becoming fan favorite after aggressive underdog LAN runs.",
    "Blaze and Sw1tch rivalry becoming one of the biggest individual storylines."
  ]
};

let currentPage = 'home';
let searchOpen = false;

// ============================
// INIT
// ============================
document.addEventListener('DOMContentLoaded', () => {
  navigate('home');
});

// ============================
// HELPERS
// ============================
function getTeam(id) { return DB.teams.find(t => t.id === id); }
function getPlayer(id) { return DB.players.find(p => p.id === id); }
function getTournament(id) { return DB.tournaments.find(t => t.id === id); }
function getTeamPlayers(teamId) { return DB.players.filter(p => p.team === teamId); }
function getTrendClass(t) {
  if (t === '↑↑') return 'trend-up2';
  if (t === '↑') return 'trend-up';
  if (t === '↓') return 'trend-down';
  return 'trend-stable';
}
function getSeriesBadge(series) {
  const map = {'Ultimate':'badge-ultimate','Direct':'badge-direct','Graduate':'badge-graduate','Unofficial':'badge-unofficial'};
  return map[series] || 'badge-unofficial';
}
function getSeriesColor(series) {
  const map = {'Ultimate':'#ffd700','Direct':'#4a9eff','Graduate':'#4ade80','Unofficial':'#a0a0b0'};
  return map[series] || '#a0a0b0';
}
function esc(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

// ============================
// UI
// ============================
function toggleDrawer() {
  const d = document.getElementById('drawer');
  const o = document.getElementById('overlay');
  d.classList.toggle('open');
  o.classList.toggle('show');
}
function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}
function toggleSearch() {
  const bar = document.getElementById('search-bar');
  searchOpen = !searchOpen;
  bar.classList.toggle('collapsed', !searchOpen);
  if (searchOpen) setTimeout(() => document.getElementById('search-input').focus(), 100);
}
function clearSearch() {
  document.getElementById('search-input').value = '';
  handleSearch('');
}
function handleSearch(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) { if (currentPage === 'search') navigate('home'); return; }
  currentPage = 'search';
  renderSearchResults(q);
  updateActiveNav('');
}
function updateActiveNav(page) {
  document.querySelectorAll('.bottom-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.drawer-item').forEach(el => el.classList.remove('active'));
  if (!page) return;
  const map = {home:0, teams:1, players:2, rankings:3, schedule:4};
  const idx = map[page];
  if (idx !== undefined) {
    document.querySelectorAll('.bottom-item')[idx]?.classList.add('active');
  }
  document.querySelectorAll('.drawer-item').forEach((el, i) => {
    const pages = ['home','teams','players','rankings','schedule','tournaments','compare','maps','awards','storylines'];
    el.classList.toggle('active', pages[i] === page);
  });
}

// ============================
// ROUTER
// ============================
function navigate(page, params = {}) {
  currentPage = page;
  closeDrawer();
  const content = document.getElementById('main-content');
  content.innerHTML = '<div class="page-enter">';
  updateActiveNav(page);

  const titles = {
    home: 'SBC Ultimate', teams: 'Команды', players: 'Игроки', rankings: 'Рейтинги',
    schedule: 'Расписание', tournaments: 'Турниры', compare: 'Сравнение',
    maps: 'Арены', awards: 'Награды', storylines: 'Сторилайны', search: 'Поиск'
  };
  document.getElementById('page-title').textContent = titles[page] || 'SBC';

  switch(page) {
    case 'home': renderHome(); break;
    case 'teams': renderTeams(params.filter || 'all'); break;
    case 'team': renderTeamDetail(params.id); break;
    case 'players': renderPlayers(params.filter || 'all'); break;
    case 'player': renderPlayerDetail(params.id); break;
    case 'rankings': renderRankings(); break;
    case 'schedule': renderSchedule(params.filter || 'all'); break;
    case 'tournaments': renderTournaments(); break;
    case 'tournament': renderTournamentDetail(params.id); break;
    case 'compare': renderCompare(); break;
    case 'maps': renderMaps(); break;
    case 'awards': renderAwards(); break;
    case 'storylines': renderStorylines(); break;
    case 'search': renderSearchResults(params.q); break;
    default: renderHome();
  }
  content.querySelector('.page-enter')?.classList.remove('page-enter');
  window.scrollTo(0, 0);
}

// ============================
// HOME
// ============================
function renderHome() {
  const topTeams = DB.rankings.teams.slice(0, 5);
  const topPlayers = DB.rankings.players.slice(0, 5);
  const upcoming = DB.schedule.filter(s => !s.result).slice(0, 5);

  let html = '<div class="page-enter">';

  // Hero
  html += `<div class="hero-card" style="margin-bottom:20px;">
    <div class="hero-name" style="font-size:22px;">SBC 2026A</div>
    <div class="hero-meta">Season ${esc(DB.meta.season)} • ${esc(DB.meta.last_update)}</div>
    <div style="display:flex;justify-content:center;gap:24px;margin-top:16px;">
      <div><div class="stat-value">${DB.teams.length}</div><div class="stat-label">Команд</div></div>
      <div><div class="stat-value">${DB.players.length}</div><div class="stat-label">Игроков</div></div>
      <div><div class="stat-value">${DB.tournaments.length}</div><div class="stat-label">Турниров</div></div>
    </div>
  </div>`;

  // Top Teams
  html += '<div class="section-title">Топ команд</div>';
  topTeams.forEach((t, i) => {
    const team = getTeam(t.team);
    html += `<div class="list-item" onclick="navigate('team', {id:'${t.team}'})">
      <div class="list-rank ${i<3?'top3':''}">${i+1}</div>
      <div class="list-info">
        <div class="list-title">${esc(team?.name || t.team)}</div>
        <div class="list-subtitle">${esc(team?.series || '')} • ${esc(team?.style || '')}</div>
      </div>
      <div style="text-align:right;">
        <div class="list-value">${t.rating}</div>
        <div class="trend ${getTrendClass(t.trend)}">${t.trend}</div>
      </div>
    </div>`;
  });

  // Top Players
  html += '<div class="section-title">Топ игроки</div>';
  topPlayers.forEach((p, i) => {
    const player = getPlayer(p.player);
    const team = player ? getTeam(player.team) : null;
    html += `<div class="list-item" onclick="navigate('player', {id:'${p.player}'})">
      <div class="list-rank ${i<3?'top3':''}">${i+1}</div>
      <div class="list-info">
        <div class="list-title">${esc(player?.nick || p.player)}</div>
        <div class="list-subtitle">${esc(team?.name || '')} • ${esc(player?.role || '')}</div>
      </div>
      <div style="text-align:right;">
        <div class="list-value">${p.rating}</div>
        <div class="trend ${getTrendClass(p.trend)}">${p.trend}</div>
      </div>
    </div>`;
  });

  // Upcoming matches
  if (upcoming.length) {
    html += '<div class="section-title">Ближайшие матчи</div>';
    upcoming.forEach(m => {
      const t1 = getTeam(m.team1);
      const t2 = getTeam(m.team2);
      html += renderMatchCard(m, t1, t2);
    });
  }

  // Storylines preview
  html += '<div class="section-title">Сторилайны</div>';
  DB.storylines.slice(0, 3).forEach(s => {
    html += `<div class="card" onclick="navigate('storylines')">
      <div style="font-size:14px;color:var(--text-secondary);line-height:1.5;">${esc(s)}</div>
    </div>`;
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

function renderMatchCard(m, t1, t2) {
  return `<div class="match-card" onclick="navigate('schedule')">
    <div class="match-team">
      <div class="match-team-name">${esc(t1?.tag || m.team1)}</div>
      <div class="match-team-odds">${m.odds1}</div>
    </div>
    <div class="match-vs">VS</div>
    <div class="match-team">
      <div class="match-team-name">${esc(t2?.tag || m.team2)}</div>
      <div class="match-team-odds">${m.odds2}</div>
    </div>
    <div class="match-info">${esc(m.date)} ${esc(m.time)}<br>${esc(m.tournament)}</div>
  </div>`;
}

// ============================
// TEAMS
// ============================
function renderTeams(filter) {
  let html = '<div class="page-enter">';
  html += '<div class="filter-bar">';
  ['all','Ultimate','Direct','Graduate','Unofficial'].forEach(s => {
    const active = filter === s ? 'active' : '';
    const label = s === 'all' ? 'Все' : s;
    html += `<button class="filter-chip ${active}" onclick="navigate('teams',{filter:'${s}'})">${esc(label)}</button>`;
  });
  html += '</div>';

  const teams = filter === 'all' ? DB.teams : DB.teams.filter(t => t.series === filter);
  teams.sort((a,b) => b.avgRating - a.avgRating);

  teams.forEach(t => {
    html += `<div class="card" onclick="navigate('team',{id:'${t.id}'})">
      <div class="card-header">
        <div>
          <div class="card-title">${esc(t.name)}</div>
          <div class="card-subtitle">${esc(t.region)} • ${esc(t.style)}</div>
        </div>
        <span class="card-badge ${getSeriesBadge(t.series)}">${esc(t.series)}</span>
      </div>
      <div class="card-stats">
        <div class="stat"><div class="stat-value" style="color:${getSeriesColor(t.series)}">${t.avgRating}</div><div class="stat-label">Рейтинг</div></div>
        <div class="stat"><div class="stat-value">$${t.budget}M</div><div class="stat-label">Бюджет</div></div>
        <div class="stat"><div class="stat-value">${t.players.length}</div><div class="stat-label">Игроки</div></div>
      </div>
      <div class="form-bar">${t.form.split('').map(c => `<div class="form-dot ${c.toLowerCase()}"></div>`).join('')}</div>
    </div>`;
  });
  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// TEAM DETAIL
// ============================
function renderTeamDetail(id) {
  const t = getTeam(id);
  if (!t) return navigate('teams');
  const players = getTeamPlayers(id);

  let html = '<div class="page-enter">';

  html += `<div class="hero-card">
    <div class="hero-name">${esc(t.name)}</div>
    <div class="hero-meta">${esc(t.tag)} • ${esc(t.series)} • ${esc(t.region)}</div>
    <div class="hero-rating">${t.avgRating}</div>
    <div style="display:flex;justify-content:center;gap:16px;margin-top:12px;">
      <span class="trend ${getTrendClass(t.trend)}">${t.trend}</span>
    </div>
    <div class="form-bar" style="justify-content:center;margin-top:12px;">${t.form.split('').map(c => `<div class="form-dot ${c.toLowerCase()}"></div>`).join('')}</div>
  </div>`;

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">О команде</div>
    <div style="font-size:14px;color:var(--text-secondary);line-height:1.6;margin-bottom:12px;">${esc(t.desc)}</div>
    <div class="card-tags">
      <span class="tag">🏠 ${esc(t.homeMap)}</span>
      <span class="tag">📉 ${esc(t.worstMap)}</span>
      <span class="tag">📅 Основана ${t.founded}</span>
    </div>
  </div>`;

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">Философия</div>
    <div style="font-size:14px;color:var(--text-secondary);line-height:1.6;font-style:italic;">"${esc(t.philosophy)}"</div>
  </div>`;

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">Сильные стороны</div>
    <div style="display:flex;flex-direction:column;gap:8px;">`;
  t.strengths.forEach(s => {
    html += `<div style="display:flex;align-items:center;gap:8px;font-size:14px;color:var(--accent-green);"><span>✓</span><span style="color:var(--text-secondary);">${esc(s)}</span></div>`;
  });
  html += '</div></div>';

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">Слабые стороны</div>
    <div style="display:flex;flex-direction:column;gap:8px;">`;
  t.weaknesses.forEach(s => {
    html += `<div style="display:flex;align-items:center;gap:8px;font-size:14px;color:var(--accent-red);"><span>✗</span><span style="color:var(--text-secondary);">${esc(s)}</span></div>`;
  });
  html += '</div></div>';

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">Финансы</div>
    <div class="grid-2">
      <div class="stat"><div class="stat-value">$${t.budget}M</div><div class="stat-label">Бюджет 2026</div></div>
      <div class="stat"><div class="stat-value">$${t.prizeWinnings}M</div><div class="stat-label">Призовые 2025</div></div>
    </div>
  </div>`;

  if (t.sponsors && t.sponsors.length) {
    html += `<div class="card">
      <div class="card-title" style="margin-bottom:12px;">Спонсоры</div>
      <div class="card-tags">${t.sponsors.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>
    </div>`;
  }

  html += '<div class="section-title">Состав</div>';
  players.forEach(p => {
    html += `<div class="list-item" onclick="navigate('player',{id:'${p.id}'})">
      <div class="list-info">
        <div class="list-title">${esc(p.nick)}</div>
        <div class="list-subtitle">${esc(p.role)} • ${p.age} лет</div>
      </div>
      <div class="list-value">${p.rating}</div>
    </div>`;
  });

  if (t.rival) {
    html += `<div class="card" style="margin-top:12px;">
      <div class="card-title" style="margin-bottom:8px;">Главный соперник</div>
      <div style="font-size:14px;color:var(--text-secondary);">${esc(t.rival)}</div>
    </div>`;
  }

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// PLAYERS
// ============================
function renderPlayers(filter) {
  let html = '<div class="page-enter">';
  html += '<div class="filter-bar">';
  ['all','Ultimate','Direct','Graduate','Unofficial'].forEach(s => {
    const active = filter === s ? 'active' : '';
    const label = s === 'all' ? 'Все' : s;
    html += `<button class="filter-chip ${active}" onclick="navigate('players',{filter:'${s}'})">${esc(label)}</button>`;
  });
  html += '</div>';

  let players = DB.players;
  if (filter !== 'all') {
    const teamIds = DB.teams.filter(t => t.series === filter).map(t => t.id);
    players = players.filter(p => teamIds.includes(p.team));
  }
  players.sort((a,b) => b.rating - a.rating);

  players.forEach(p => {
    const team = getTeam(p.team);
    html += `<div class="list-item" onclick="navigate('player',{id:'${p.id}'})">
      <div class="list-info">
        <div class="list-title">${esc(p.nick)}</div>
        <div class="list-subtitle">${esc(team?.name || '')} • ${esc(p.role)} • ${p.age} лет</div>
      </div>
      <div class="list-value">${p.rating}</div>
    </div>`;
  });
  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// PLAYER DETAIL
// ============================
function renderPlayerDetail(id) {
  const p = getPlayer(id);
  if (!p) return navigate('players');
  const team = getTeam(p.team);

  let html = '<div class="page-enter">';

  html += `<div class="hero-card">
    <div class="hero-name">${esc(p.nick)}</div>
    <div class="hero-meta">${esc(team?.name || '')} • ${esc(p.role)} • ${p.age} лет</div>
    <div class="hero-rating">${p.rating}</div>
    <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Peak: ${p.peak}</div>
  </div>`;

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">Стиль игры</div>
    <div style="font-size:14px;color:var(--text-secondary);line-height:1.6;margin-bottom:12px;">${esc(p.style)}</div>
    <div style="font-size:14px;color:var(--text-secondary);line-height:1.6;">${esc(p.career)}</div>
  </div>`;

  html += `<div class="card">
    <div class="card-title" style="margin-bottom:12px;">Статистика</div>
    <div class="grid-2">
      <div class="stat"><div class="stat-value">${p.stats.clutch}</div><div class="stat-label">Clutch Win Rate</div></div>
      <div class="stat"><div class="stat-value">${p.stats.lan}</div><div class="stat-label">LAN Win Rate</div></div>
      <div class="stat"><div class="stat-value">${p.stats.openKills}</div><div class="stat-label">Opening Kills</div></div>
      <div class="stat"><div class="stat-value">${p.peak}</div><div class="stat-label">Peak Rating</div></div>
    </div>
  </div>`;

  if (p.awards && p.awards.length) {
    html += `<div class="card">
      <div class="card-title" style="margin-bottom:12px;">Награды</div>
      <div style="display:flex;flex-direction:column;gap:8px;">`;
    p.awards.forEach(a => {
      html += `<div style="display:flex;align-items:center;gap:8px;font-size:14px;color:var(--accent-gold);"><span>🏆</span><span style="color:var(--text-secondary);">${esc(a)}</span></div>`;
    });
    html += '</div></div>';
  }

  if (p.transfer) {
    html += `<div class="card" style="border-color:rgba(239,68,68,0.3);">
      <div class="card-title" style="margin-bottom:8px;color:var(--accent-red);">Трансфер</div>
      <div style="font-size:14px;color:var(--text-secondary);">${esc(p.transfer)}</div>
    </div>`;
  }

  html += `<div class="card" onclick="navigate('team',{id:'${p.team}'})" style="cursor:pointer;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div class="card-title">${esc(team?.name || '')}</div>
        <div class="card-subtitle">Перейти к команде →</div>
      </div>
      <span class="card-badge ${getSeriesBadge(team?.series || '')}">${esc(team?.series || '')}</span>
    </div>
  </div>`;

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// RANKINGS
// ============================
function renderRankings() {
  let html = '<div class="page-enter">';

  html += '<div class="section-title">Barilla PowerRanking — Команды</div>';
  DB.rankings.teams.forEach((t, i) => {
    const team = getTeam(t.team);
    html += `<div class="list-item" onclick="navigate('team',{id:'${t.team}'})">
      <div class="list-rank ${i<3?'top3':''}">${i+1}</div>
      <div class="list-info">
        <div class="list-title">${esc(team?.name || t.team)}</div>
        <div class="list-subtitle">${esc(team?.series || '')} • Форма: ${t.form}</div>
      </div>
      <div style="text-align:right;">
        <div class="list-value">${t.rating}</div>
        <div class="trend ${getTrendClass(t.trend)}">${t.trend}</div>
      </div>
    </div>`;
  });

  html += '<div class="section-title">Топ игроки</div>';
  DB.rankings.players.forEach((p, i) => {
    const player = getPlayer(p.player);
    const team = player ? getTeam(player.team) : null;
    html += `<div class="list-item" onclick="navigate('player',{id:'${p.player}'})">
      <div class="list-rank ${i<3?'top3':''}">${i+1}</div>
      <div class="list-info">
        <div class="list-title">${esc(player?.nick || p.player)}</div>
        <div class="list-subtitle">${esc(team?.name || '')} • ${esc(player?.role || '')}</div>
      </div>
      <div style="text-align:right;">
        <div class="list-value">${p.rating}</div>
        <div class="trend ${getTrendClass(p.trend)}">${p.trend}</div>
      </div>
    </div>`;
  });

  html += '<div class="section-title">Рекорды</div>';
  DB.records.forEach(r => {
    html += `<div class="card">
      <div style="font-size:12px;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">${esc(r.label)}</div>
      <div style="font-size:16px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">${esc(r.holder)}</div>
      <div style="font-size:14px;color:var(--accent-gold);font-weight:600;">${esc(r.value)}</div>
    </div>`;
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// SCHEDULE
// ============================
function renderSchedule(filter) {
  let html = '<div class="page-enter">';
  html += '<div class="filter-bar">';
  ['all','SBC Ultimate','SBC Direct','YSBL Ultimate'].forEach(s => {
    const active = filter === s ? 'active' : '';
    const label = s === 'all' ? 'Все' : s;
    html += `<button class="filter-chip ${active}" onclick="navigate('schedule',{filter:'${s}'})">${esc(label)}</button>`;
  });
  html += '</div>';

  let matches = filter === 'all' ? DB.schedule : DB.schedule.filter(s => s.tournament === filter);

  // Group by week
  const weeks = {};
  matches.forEach(m => {
    if (!weeks[m.week]) weeks[m.week] = [];
    weeks[m.week].push(m);
  });

  Object.keys(weeks).forEach(week => {
    html += `<div class="section-title">${esc(week)}</div>`;
    weeks[week].forEach(m => {
      const t1 = getTeam(m.team1);
      const t2 = getTeam(m.team2);
      html += `<div class="match-card">
        <div class="match-team">
          <div class="match-team-name">${esc(t1?.tag || m.team1)}</div>
          <div class="match-team-odds">${m.odds1}</div>
        </div>
        <div style="text-align:center;">
          <div class="match-vs">VS</div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">${esc(m.date)}</div>
          <div style="font-size:11px;color:var(--text-muted);">${esc(m.time)}</div>
        </div>
        <div class="match-team">
          <div class="match-team-name">${esc(t2?.tag || m.team2)}</div>
          <div class="match-team-odds">${m.odds2}</div>
        </div>
      </div>
      <div style="text-align:center;margin-bottom:12px;font-size:11px;color:var(--text-muted);">${esc(m.tournament)}</div>`;
    });
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// TOURNAMENTS
// ============================
function renderTournaments() {
  let html = '<div class="page-enter">';

  const types = {};
  DB.tournaments.forEach(t => {
    if (!types[t.type]) types[t.type] = [];
    types[t.type].push(t);
  });

  Object.keys(types).forEach(type => {
    html += `<div class="section-title">${esc(type)}</div>`;
    types[type].forEach(t => {
      const isTbd = t.results['1st'] === 'TBD';
      html += `<div class="card" onclick="navigate('tournament',{id:'${t.id}'})">
        <div class="card-header">
          <div>
            <div class="card-title">${esc(t.name)}</div>
            <div class="card-subtitle">${esc(t.dates)} • ${esc(t.location)}</div>
          </div>
          <span class="card-badge ${isTbd?'badge-unofficial':'badge-ultimate'}">${isTbd?'Предстоит':'Завершен'}</span>
        </div>
        <div class="card-stats">
          <div class="stat"><div class="stat-value">${esc(t.prizePool)}</div><div class="stat-label">Призовой</div></div>
          <div class="stat"><div class="stat-value">${t.teams.length}</div><div class="stat-label">Команд</div></div>
          ${!isTbd ? `<div class="stat"><div class="stat-value">${esc(t.results['1st'])}</div><div class="stat-label">Победитель</div></div>` : ''}
        </div>
        ${!isTbd ? `<div style="margin-top:10px;font-size:12px;color:var(--accent-gold);">🏆 MVP: ${esc(t.results.mvp)}</div>` : ''}
      </div>`;
    });
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// TOURNAMENT DETAIL
// ============================
function renderTournamentDetail(id) {
  const t = getTournament(id);
  if (!t) return navigate('tournaments');

  let html = '<div class="page-enter">';

  html += `<div class="hero-card">
    <div class="hero-name" style="font-size:22px;">${esc(t.name)}</div>
    <div class="hero-meta">${esc(t.type)} • ${esc(t.dates)} • ${esc(t.location)}</div>
    <div class="hero-rating" style="font-size:32px;margin:12px 0;">${esc(t.prizePool)}</div>
  </div>`;

  if (t.results['1st'] !== 'TBD') {
    html += '<div class="section-title">Результаты</div>';
    html += `<div class="card">
      <div class="grid-2">
        <div class="stat"><div class="stat-value" style="color:var(--accent-gold);font-size:18px;">🥇 ${esc(t.results['1st'])}</div><div class="stat-label">1-е место</div></div>
        <div class="stat"><div class="stat-value" style="color:var(--text-secondary);font-size:18px;">🥈 ${esc(t.results['2nd'])}</div><div class="stat-label">2-е место</div></div>
        <div class="stat"><div class="stat-value" style="color:var(--accent-orange);font-size:18px;">🥉 ${esc(t.results['3rd'])}</div><div class="stat-label">3-е место</div></div>
        <div class="stat"><div class="stat-value" style="font-size:18px;">⭐ ${esc(t.results.mvp)}</div><div class="stat-label">MVP</div></div>
      </div>
    </div>`;
  }

  if (t.matches && t.matches.length) {
    html += '<div class="section-title">Сетка</div>';
    const stages = {};
    t.matches.forEach(m => {
      if (!stages[m.stage]) stages[m.stage] = [];
      stages[m.stage].push(m);
    });
    Object.keys(stages).forEach(stage => {
      html += `<div class="bracket-stage">
        <div class="bracket-stage-title">${esc(stage)}</div>`;
      stages[stage].forEach(m => {
        html += `<div class="bracket-match">
          <div class="bracket-teams">
            <span class="bracket-team ${m.score.startsWith('2')||m.score.startsWith('3')?'winner':''}">${esc(m.team1)}</span>
            <span class="bracket-score">${esc(m.score)}</span>
            <span class="bracket-team ${m.score.endsWith('2')||m.score.endsWith('3')?'winner':''}">${esc(m.team2)}</span>
          </div>
          <div class="bracket-maps">${esc(m.maps)}</div>
        </div>`;
      });
      html += '</div>';
    });
  }

  html += '<div class="section-title">Участники</div>';
  html += '<div class="card-tags">';
  t.teams.forEach(teamName => {
    const team = DB.teams.find(tm => tm.name === teamName || tm.tag === teamName);
    html += `<span class="tag" onclick="navigate('team',{id:'${team?.id || ''}'})">${esc(teamName)}</span>`;
  });
  html += '</div>';

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// COMPARE
// ============================
let compareState = { type: 'players', left: null, right: null };

function renderCompare() {
  let html = '<div class="page-enter">';

  html += '<div class="filter-bar" style="justify-content:center;">';
  ['players','teams'].forEach(t => {
    const active = compareState.type === t ? 'active' : '';
    const label = t === 'players' ? 'Игроки' : 'Команды';
    html += `<button class="filter-chip ${active}" onclick="setCompareType('${t}')">${esc(label)}</button>`;
  });
  html += '</div>';

  html += '<select class="select-box" onchange="setCompareLeft(this.value)">';
  html += `<option value="">Выберите ${compareState.type === 'players' ? 'игрока' : 'команду'} 1</option>`;
  if (compareState.type === 'players') {
    DB.players.sort((a,b) => b.rating - a.rating).forEach(p => {
      const team = getTeam(p.team);
      html += `<option value="${p.id}" ${compareState.left===p.id?'selected':''}>${esc(p.nick)} (${esc(team?.name || '')})</option>`;
    });
  } else {
    DB.teams.sort((a,b) => b.avgRating - a.avgRating).forEach(t => {
      html += `<option value="${t.id}" ${compareState.left===t.id?'selected':''}>${esc(t.name)}</option>`;
    });
  }
  html += '</select>';

  html += '<select class="select-box" onchange="setCompareRight(this.value)">';
  html += `<option value="">Выберите ${compareState.type === 'players' ? 'игрока' : 'команду'} 2</option>`;
  if (compareState.type === 'players') {
    DB.players.sort((a,b) => b.rating - a.rating).forEach(p => {
      const team = getTeam(p.team);
      html += `<option value="${p.id}" ${compareState.right===p.id?'selected':''}>${esc(p.nick)} (${esc(team?.name || '')})</option>`;
    });
  } else {
    DB.teams.sort((a,b) => b.avgRating - a.avgRating).forEach(t => {
      html += `<option value="${t.id}" ${compareState.right===t.id?'selected':''}>${esc(t.name)}</option>`;
    });
  }
  html += '</select>';

  if (compareState.left && compareState.right) {
    if (compareState.type === 'players') renderPlayerCompare(html);
    else renderTeamCompare(html);
    return;
  }

  html += '<div class="empty-state"><div class="empty-state-icon">⚖️</div><div>Выберите две сущности для сравнения</div></div>';
  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

function setCompareType(t) { compareState.type = t; compareState.left = null; compareState.right = null; renderCompare(); }
function setCompareLeft(v) { compareState.left = v; renderCompare(); }
function setCompareRight(v) { compareState.right = v; renderCompare(); }

function renderPlayerCompare(html) {
  const p1 = getPlayer(compareState.left);
  const p2 = getPlayer(compareState.right);
  const t1 = getTeam(p1.team);
  const t2 = getTeam(p2.team);

  html += `<div class="card" style="text-align:center;">
    <div style="display:flex;justify-content:space-around;align-items:center;margin-bottom:16px;">
      <div><div style="font-size:20px;font-weight:800;">${esc(p1.nick)}</div><div style="font-size:12px;color:var(--text-muted);">${esc(t1?.name || '')}</div></div>
      <div style="font-size:14px;color:var(--text-muted);">VS</div>
      <div><div style="font-size:20px;font-weight:800;">${esc(p2.nick)}</div><div style="font-size:12px;color:var(--text-muted);">${esc(t2?.name || '')}</div></div>
    </div>
  </div>`;

  const rows = [
    ['Рейтинг', p1.rating, p2.rating, 1.5],
    ['Peak', p1.peak, p2.peak, 1.5],
    ['Возраст', p1.age, p2.age, 30],
    ['Clutch', parseFloat(p1.stats.clutch), parseFloat(p2.stats.clutch), 50],
    ['LAN WinRate', parseFloat(p1.stats.lan), parseFloat(p2.stats.lan), 100],
    ['Open Kills', p1.stats.openKills, p2.stats.openKills, 700]
  ];

  rows.forEach(([label, v1, v2, max]) => {
    const total = v1 + v2;
    const pct1 = total > 0 ? (v1 / total) * 100 : 50;
    const pct2 = total > 0 ? (v2 / total) * 100 : 50;
    html += `<div class="compare-row">
      <div class="compare-value" style="color:${v1>v2?'var(--accent-green)':'var(--text-secondary)'};">${v1}</div>
      <div class="compare-label">${esc(label)}</div>
      <div class="compare-value" style="color:${v2>v1?'var(--accent-green)':'var(--text-secondary)'};">${v2}</div>
    </div>`;
    html += `<div class="compare-bar"><div class="compare-bar-fill compare-bar-left" style="width:${pct1}%"></div><div class="compare-bar-fill compare-bar-right" style="width:${pct2}%"></div></div>`;
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

function renderTeamCompare(html) {
  const t1 = getTeam(compareState.left);
  const t2 = getTeam(compareState.right);

  html += `<div class="card" style="text-align:center;">
    <div style="display:flex;justify-content:space-around;align-items:center;margin-bottom:16px;">
      <div><div style="font-size:20px;font-weight:800;">${esc(t1.name)}</div><div style="font-size:12px;color:var(--text-muted);">${esc(t1.series)}</div></div>
      <div style="font-size:14px;color:var(--text-muted);">VS</div>
      <div><div style="font-size:20px;font-weight:800;">${esc(t2.name)}</div><div style="font-size:12px;color:var(--text-muted);">${esc(t2.series)}</div></div>
    </div>
  </div>`;

  const rows = [
    ['Рейтинг', t1.avgRating, t2.avgRating, 1.5],
    ['Бюджет ($M)', t1.budget, t2.budget, 25],
    ['Призовые ($M)', t1.prizeWinnings, t2.prizeWinnings, 6],
    ['Игроки', t1.players.length, t2.players.length, 16],
    ['Основана', t1.founded, t2.founded, 2025]
  ];

  rows.forEach(([label, v1, v2, max]) => {
    const total = Number(v1) + Number(v2);
    const pct1 = total > 0 ? (Number(v1) / total) * 100 : 50;
    const pct2 = total > 0 ? (Number(v2) / total) * 100 : 50;
    html += `<div class="compare-row">
      <div class="compare-value" style="color:${v1>v2?'var(--accent-green)':'var(--text-secondary)'};">${v1}</div>
      <div class="compare-label">${esc(label)}</div>
      <div class="compare-value" style="color:${v2>v1?'var(--accent-green)':'var(--text-secondary)'};">${v2}</div>
    </div>`;
    html += `<div class="compare-bar"><div class="compare-bar-fill compare-bar-left" style="width:${pct1}%"></div><div class="compare-bar-fill compare-bar-right" style="width:${pct2}%"></div></div>`;
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// MAPS
// ============================
function renderMaps() {
  let html = '<div class="page-enter">';

  const classes = {};
  DB.maps.forEach(m => {
    if (!classes[m.class]) classes[m.class] = [];
    classes[m.class].push(m);
  });

  Object.keys(classes).forEach(cls => {
    html += `<div class="section-title">Класс ${esc(cls)}</div>`;
    classes[cls].forEach(m => {
      html += `<div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">${esc(m.name)}</div>
            <div class="card-subtitle">${esc(m.size)} • ${esc(m.type)}</div>
          </div>
          ${m.home ? `<span class="card-badge badge-ultimate">🏠 ${esc(m.home)}</span>` : ''}
        </div>
      </div>`;
    });
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// AWARDS
// ============================
function renderAwards() {
  let html = '<div class="page-enter">';

  const categories = {};
  DB.awards.forEach(a => {
    if (!categories[a.category]) categories[a.category] = [];
    categories[a.category].push(a);
  });

  Object.keys(categories).forEach(cat => {
    html += `<div class="section-title">${esc(cat)}</div>`;
    categories[cat].sort((a,b) => b.year - a.year).forEach(a => {
      html += `<div class="list-item">
        <div class="list-rank">${a.year}</div>
        <div class="list-info">
          <div class="list-title">${esc(a.winner)}</div>
        </div>
      </div>`;
    });
  });

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// STORYLINES
// ============================
function renderStorylines() {
  let html = '<div class="page-enter">';
  html += '<div class="section-title">Community Storylines</div>';
  DB.storylines.forEach(s => {
    html += `<div class="card">
      <div style="font-size:14px;color:var(--text-secondary);line-height:1.6;">${esc(s)}</div>
    </div>`;
  });
  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}

// ============================
// SEARCH
// ============================
function renderSearchResults(q) {
  let html = '<div class="page-enter">';
  html += `<div class="section-title">Результаты: "${esc(q)}"</div>`;

  const teamResults = DB.teams.filter(t => 
    t.name.toLowerCase().includes(q) || 
    t.tag.toLowerCase().includes(q) ||
    t.style.toLowerCase().includes(q)
  );

  const playerResults = DB.players.filter(p => 
    p.nick.toLowerCase().includes(q) || 
    p.role.toLowerCase().includes(q) ||
    p.style.toLowerCase().includes(q)
  );

  const tourneyResults = DB.tournaments.filter(t => 
    t.name.toLowerCase().includes(q) || 
    t.type.toLowerCase().includes(q)
  );

  if (!teamResults.length && !playerResults.length && !tourneyResults.length) {
    html += '<div class="empty-state"><div class="empty-state-icon">🔍</div><div>Ничего не найдено</div></div>';
  }

  if (teamResults.length) {
    html += '<div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;text-transform:uppercase;letter-spacing:1px;">Команды</div>';
    teamResults.forEach(t => {
      html += `<div class="list-item" onclick="navigate('team',{id:'${t.id}'})">
        <div class="list-info">
          <div class="list-title">${esc(t.name)}</div>
          <div class="list-subtitle">${esc(t.series)} • ${esc(t.style)}</div>
        </div>
        <div class="list-value">${t.avgRating}</div>
      </div>`;
    });
  }

  if (playerResults.length) {
    html += '<div style="font-size:12px;color:var(--text-muted);margin:16px 0 8px;text-transform:uppercase;letter-spacing:1px;">Игроки</div>';
    playerResults.forEach(p => {
      const team = getTeam(p.team);
      html += `<div class="list-item" onclick="navigate('player',{id:'${p.id}'})">
        <div class="list-info">
          <div class="list-title">${esc(p.nick)}</div>
          <div class="list-subtitle">${esc(team?.name || '')} • ${esc(p.role)}</div>
        </div>
        <div class="list-value">${p.rating}</div>
      </div>`;
    });
  }

  if (tourneyResults.length) {
    html += '<div style="font-size:12px;color:var(--text-muted);margin:16px 0 8px;text-transform:uppercase;letter-spacing:1px;">Турниры</div>';
    tourneyResults.forEach(t => {
      html += `<div class="list-item" onclick="navigate('tournament',{id:'${t.id}'})">
        <div class="list-info">
          <div class="list-title">${esc(t.name)}</div>
          <div class="list-subtitle">${esc(t.type)} • ${esc(t.dates)}</div>
        </div>
      </div>`;
    });
  }

  html += '</div>';
  document.getElementById('main-content').innerHTML = html;
}
