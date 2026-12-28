(() => {
"use strict";

const DB = {"parts":{"1":{"cls":"c20_165","pack":"bundle","original":[16280,560,1450],"net":3490,"mark":"PKG-01/19"},"2":{"cls":"c20_165","pack":"nude","original":[16280,560,1250],"net":3300,"mark":"PKG-02/19"},"3":{"cls":"c20_165","pack":"bundle","original":[4550,820,500],"net":1290,"mark":"PKG-03/19"},"4":{"cls":"c20_165","pack":"bundle","original":[2910,2450,1150],"net":2560,"mark":"PKG-04/19"},"5":{"cls":"c20_165","pack":"bundle","original":[1500,980,1450],"net":120,"mark":"PKG-05/19"},"6":{"cls":"c20_165","pack":"case","original":[1220,900,920],"net":450,"mark":"PKG-06/19"},"7":{"cls":"c3_165","pack":"bundle","original":[16770,680,860],"net":2620,"mark":"PKG-07/19"},"8":{"cls":"c3_165","pack":"bundle","original":[2950,530,400],"net":800,"mark":"PKG-08/19"},"9":{"cls":"c3_165","pack":"case","original":[1220,1000,720],"net":440,"mark":"PKG-09/19"},"10":{"cls":"c2_165","pack":"bundle","original":[16770,680,780],"net":2450,"mark":"PKG-10/19"},"11":{"cls":"c2_165","pack":"bundle","original":[2950,500,400],"net":780,"mark":"PKG-11/19"},"12":{"cls":"c2_165","pack":"case","original":[1220,1000,720],"net":390,"mark":"PKG-12/19"},"13":{"cls":"c2_75","pack":"bundle","original":[7750,680,630],"net":1020,"mark":"PKG-13/19"},"14":{"cls":"c2_75","pack":"bundle","original":[2450,500,400],"net":710,"mark":"PKG-14/19"},"15":{"cls":"c2_75","pack":"case","original":[1220,1000,720],"net":380,"mark":"PKG-15/19"},"16":{"cls":"h1_6","pack":"case","original":[1220,600,720],"net":135,"mark":"PKG-16/19"},"17":{"cls":"c2_165","pack":"bundle","original":[16770,680,780],"net":2450,"mark":"PKG-17/19"},"18":{"cls":"c2_165","pack":"bundle","original":[2950,500,400],"net":780,"mark":"PKG-18/19"},"19":{"cls":"c2_165","pack":"case","original":[1220,1000,720],"net":390,"mark":"PKG-19/19"}},"items":[{"n":1,"tier":2,"x":100,"y":2360,"z":2300,"l":16280,"w":560,"h":1450,"kg":3500,"turn":""},{"n":2,"tier":2,"x":100,"y":1700,"z":2300,"l":16280,"w":560,"h":1250,"kg":3310,"turn":""},{"n":3,"tier":1,"x":7650,"y":160,"z":1050,"l":4550,"w":820,"h":500,"kg":1295,"turn":""},{"n":4,"tier":1,"x":13320,"y":275,"z":1050,"l":2910,"w":2450,"h":1150,"kg":2570,"turn":""},{"n":5,"tier":1,"x":16440,"y":1480,"z":1050,"l":980,"w":1500,"h":1450,"kg":123,"turn":"yaw"},{"n":6,"tier":1,"x":3620,"y":140,"z":1050,"l":1220,"w":900,"h":920,"kg":505,"turn":""},{"n":7,"tier":2,"x":100,"y":60,"z":2300,"l":16770,"w":680,"h":860,"kg":2625,"turn":""},{"n":8,"tier":1,"x":7650,"y":1120,"z":1050,"l":2950,"w":530,"h":400,"kg":805,"turn":""},{"n":9,"tier":1,"x":3620,"y":1120,"z":1050,"l":1220,"w":1000,"h":720,"kg":490,"turn":""},{"n":10,"tier":2,"x":100,"y":800,"z":2300,"l":16770,"w":680,"h":780,"kg":2455,"turn":""},{"n":11,"tier":1,"x":450,"y":550,"z":1450,"l":2950,"w":500,"h":400,"kg":785,"turn":""},{"n":12,"tier":1,"x":4960,"y":140,"z":1050,"l":1220,"w":1000,"h":720,"kg":435,"turn":""},{"n":13,"tier":1,"x":3700,"y":2240,"z":1050,"l":7750,"w":680,"h":630,"kg":1026,"turn":""},{"n":14,"tier":1,"x":700,"y":1950,"z":1450,"l":2450,"w":500,"h":400,"kg":715,"turn":""},{"n":15,"tier":1,"x":4960,"y":1200,"z":1050,"l":1220,"w":1000,"h":720,"kg":430,"turn":""},{"n":16,"tier":1,"x":6300,"y":1200,"z":1050,"l":1220,"w":600,"h":720,"kg":175,"turn":""},{"n":17,"tier":3,"x":100,"y":800,"z":3140,"l":16770,"w":680,"h":780,"kg":2455,"turn":""},{"n":18,"tier":1,"x":7650,"y":1720,"z":1050,"l":2950,"w":500,"h":400,"kg":785,"turn":""},{"n":19,"tier":1,"x":6300,"y":140,"z":1050,"l":1220,"w":1000,"h":720,"kg":435,"turn":""}]};
const MEDIA_BASE = "../assets/projects/hnks-2026/";
const PHOTOS = {"pkgs":{"1":{"p":"m_00","b":"m_01"},"2":{"p":"m_02","b":"m_03"},"3":{"p":"m_04","b":"m_05"},"4":{"p":"m_06","b":"m_07"},"5":{"p":"m_08","b":"m_09"},"6":{"p":"m_10","b":"m_11"},"7":{"p":"m_12","b":"m_13"},"8":{"p":"m_14","b":"m_15"},"9":{"p":"m_16","b":"m_17"},"10":{"p":"m_18","b":"m_19"},"11":{"p":"m_14","b":"m_20"},"12":{"p":"m_21","b":"m_22"},"13":{"p":"m_23","b":"m_24"},"14":{"p":"m_14","b":"m_25"},"15":{"p":"m_26","b":"m_27"},"16":{"p":"m_28","b":"m_29"},"17":{"p":"m_30","b":"m_31"},"18":{"p":"m_32","b":"m_33"},"19":{"p":"m_34","b":"m_35"}},"dispatch":[{"id":"d_rear","key":"d_rear"},{"id":"d_front","key":"d_front"},{"id":"d_side","key":"d_side"}]};
const TRUCK_GLB_SRC = MEDIA_BASE + "truck-glb.js";
const CLASSES = {
  c20_165: {
    en: "20/5 t Bridge Crane · 16.5 m",
    ru: "Мостовой кран 20/5 т · 16,5 м",
    zh: "LH 20/5t 双梁桥式起重机 · 16.5m",
    kk: "Көпірлі кран 20/5 т · 16,5 м",
    tr: "20/5 t Köprülü Vinç · 16,5 m",
    ar: "ونش علوي مزدوج 20/5 طن · 16.5 م",
    color: "#1d5466"
  },
  c3_165: {
    en: "3 t Single-Girder Crane · 16.5 m",
    ru: "Кран-балка 3 т · 16,5 м",
    zh: "LDA 3t 单梁起重机 · 16.5m",
    kk: "Бір арқалықты кран-балка 3 т · 16,5 м",
    tr: "3 t Tek Kirişli Gezer Vinç · 16,5 m",
    ar: "ونش علوي أحادي 3 طن · 16.5 م",
    color: "#2b6e78"
  },
  c2_165: {
    en: "2 t Single-Girder Crane · 16.5 m",
    ru: "Кран-балка 2 т · 16,5 м",
    zh: "LDA 2t 单梁起重机 · 16.5m",
    kk: "Бір арқалықты кран-балка 2 т · 16,5 м",
    tr: "2 t Tek Kirişli Gezer Vinç · 16,5 m",
    ar: "ونش علوي أحادي 2 طن · 16.5 م",
    color: "#b87e2d"
  },
  c2_75: {
    en: "2 t Single-Girder Crane · 7.5 m",
    ru: "Кран-балка 2 т · 7,5 м",
    zh: "LDA 2t 单梁起重机 · 7.5m",
    kk: "Бір арқалықты кран-балка 2 т · 7,5 м",
    tr: "2 t Tek Kirişli Gezer Vinç · 7,5 m",
    ar: "ونش علوي أحادي 2 طن · 7.5 م",
    color: "#7f5b3a"
  },
  h1_6: {
    en: "1 t Electric Hoist · 6 m",
    ru: "Таль электрическая 1 т · 6 м",
    zh: "1t 电动葫芦 · 6m",
    kk: "Электрлі таль 1 т · 6 м",
    tr: "1 t Elektrikli Caraskal · 6 m",
    ar: "ونش كهربائي 1 طن · 6 م",
    color: "#4a6572"
  },
};

const NAMES = {
  1:  ["Main girder #1 (20/5 t, 16.5 m)", "Главная балка №1 (20/5 т, 16,5 м)", "主梁 #1（20/5t，16.5m）", "Негізгі арқалық №1 (20/5 т, 16,5 м)", "Ana kiriş #1 (20/5 t, 16,5 m)", "العارضة الرئيسية #1 (20/5 طن، 16.5 م)"],
  2:  ["Main girder #2 (20/5 t, 16.5 m)", "Главная балка №2 (20/5 т, 16,5 м)", "主梁 #2（20/5t，16.5m）", "Негізгі арқалық №2 (20/5 т, 16,5 м)", "Ana kiriş #2 (20/5 t, 16,5 m)", "العارضة الرئيسية #2 (20/5 طن، 16.5 م)"],
  3:  ["End carriages (20/5 t, pair)", "Концевые балки (20/5 т, пара)", "端梁组（20/5t）", "Шеткі арқалықтар (20/5 т, жұп)", "Başlık kirişleri (20/5 t, çift)", "عارضتا الطرف (20/5 طن، زوج)"],
  4:  ["Hoist trolley (20/5 t)", "Грузовая тележка (20/5 т)", "电动小车（20/5t）", "Жүк арбашасы (20/5 т)", "Kaldırma arabası (20/5 t)", "عربة الرفع (20/5 طن)"],
  5:  ["Service platform & rail", "Обслуживающая площадка", "检修平台及走台", "Қызмет көрсету алаңы", "Bakım platformu ve korkuluk", "منصة الصيانة والدرابزين"],
  6:  ["Electrical & drive crate (20/5 t)", "Ящик электрики и приводов (20/5 т)", "电气及配件箱（20/5t）", "Электр және жетек жәшігі (20/5 т)", "Elektrik ve tahrik sandığı (20/5 t)", "صندوق الكهرباء والمحركات (20/5 طن)"],
  7:  ["Main girder (3 t, 16.5 m)", "Главная балка (3 т, 16,5 м)", "主梁（3t，16.5m）", "Негізгі арқалық (3 т, 16,5 м)", "Ana kiriş (3 t, 16,5 m)", "العارضة الرئيسية (3 طن، 16.5 م)"],
  8:  ["End carriages (3 t, pair)", "Концевые балки (3 т, пара)", "端梁组（3t）", "Шеткі арқалықтар (3 т, жұп)", "Başlık kirişleri (3 t, çift)", "عارضتا الطرف (3 طن، زوج)"],
  9:  ["Hoist & electrical crate (3 t)", "Ящик тали и электрики (3 т)", "葫芦及电气箱（3t）", "Таль және электр жәшігі (3 т)", "Caraskal ve elektrik sandığı (3 t)", "صندوق الونش والكهرباء (3 طن)"],
  10: ["Main girder A (2 t, 16.5 m)", "Главная балка A (2 т, 16,5 м)", "主梁 A（2t，16.5m）", "Негізгі арқалық A (2 т, 16,5 м)", "Ana kiriş A (2 t, 16,5 m)", "العارضة الرئيسية A (2 طن، 16.5 م)"],
  11: ["End carriages A (2 t, 16.5 m)", "Концевые балки A (2 т, 16,5 м)", "端梁组 A（2t，16.5m）", "Шеткі арқалықтар A (2 т, 16,5 м)", "Başlık kirişleri A (2 t, 16,5 m)", "عارضتا الطرف A (2 طن، 16.5 م)"],
  12: ["Hoist & electrical crate A (2 t)", "Ящик тали и электрики A (2 т)", "葫芦及电气箱 A（2t）", "Таль және электр жәшігі A (2 т)", "Caraskal ve elektrik sandığı A (2 t)", "صندوق الونش والكهرباء A (2 طن)"],
  13: ["Main girder (2 t, 7.5 m)", "Главная балка (2 т, 7,5 м)", "主梁（2t，7.5m）", "Негізгі арқалық (2 т, 7,5 м)", "Ana kiriş (2 t, 7,5 m)", "العارضة الرئيسية (2 طن، 7.5 م)"],
  14: ["End carriages (2 t, 7.5 m)", "Концевые балки (2 т, 7,5 м)", "端梁组（2t，7.5m）", "Шеткі арқалықтар (2 т, 7,5 м)", "Başlık kirişleri (2 t, 7,5 m)", "عارضتا الطرف (2 طن، 7.5 م)"],
  15: ["Hoist & electrical crate (2 t, 7.5 m)", "Ящик тали и электрики (2 т, 7,5 м)", "葫芦及电气箱（2t，7.5m）", "Таль және электр жәшігі (2 т, 7,5 м)", "Caraskal ve elektrik sandığı (2 t, 7,5 m)", "صندوق الونش والكهرباء (2 طن، 7.5 م)"],
  16: ["Electric wire-rope hoist (1 t, 6 m)", "Таль канатная (1 т, 6 м)", "钢丝绳电动葫芦（1t，6m）", "Электрлі арқанды таль (1 т, 6 м)", "Elektrikli halatlı vinç (1 t, 6 m)", "ونش كهربائي بحبل سلكي (1 طن، 6 م)"],
  17: ["Main girder B (2 t, 16.5 m)", "Главная балка B (2 т, 16,5 м)", "主梁 B（2t，16.5m）", "Негізгі арқалық B (2 т, 16,5 м)", "Ana kiriş B (2 t, 16,5 m)", "العارضة الرئيسية B (2 طن، 16.5 م)"],
  18: ["End carriages B (2 t, 16.5 m)", "Концевые балки B (2 т, 16,5 м)", "端梁组 B（2t，16.5m）", "Шеткі арқалықтар B (2 т, 16,5 м)", "Başlık kirişleri B (2 t, 16,5 m)", "عارضتا الطرف B (2 طن، 16.5 م)"],
  19: ["Hoist & electrical crate B (2 t)", "Ящик тали и электрики B (2 т)", "葫芦及电气箱 B（2t）", "Таль және электр жәшігі B (2 т)", "Caraskal ve elektrik sandığı B (2 t)", "صندوق الونش والكهرباء B (2 طن)"],
};

const DISPATCH_CAPS = {
  d_rear: {
    en: "Actual rear 3/4 loading — 19 packages consolidated with steel trestles, protective netting & rear platform",
    ru: "Фактическая погрузка (вид сзади 3/4) — 19 мест на стальных рамах с защитной сеткой и площадкой",
    zh: "实装后侧 3/4 视角 — 19 件货物、独立钢架及防护网完整装车",
    kk: "Нақты тиеу (артқы 3/4 көрініс) — болат рамалар, қорғаныш торы және алаңшасы бар 19 орын",
    tr: "Gerçek arka 3/4 yükleme — çelik sehpalar, koruyucu ağ ve arka platform ile 19 parça",
    ar: "التحميل الفعلي (منظور خلفي 3/4) — 19 طرداً على حوامل فولاذية مع شبكة حماية ومنصة خلفية",
  },
  d_front: {
    en: "Actual front 3/4 loading — gooseneck portal trestle, birch plywood crates & upright main girders",
    ru: "Фактическая погрузка (вид спереди 3/4) — портальная рама на гуське, фанерные ящики и балки вертикально",
    zh: "实装前侧 3/4 视角 — 鹅颈门式钢架、胶合板木箱与立放主梁",
    kk: "Нақты тиеу (алдыңғы 3/4 көрініс) — порталдық рама, фанер жәшіктер және тік орналасқан негізгі арқалықтар",
    tr: "Gerçek ön 3/4 yükleme — deveboynu portal sehpa, kontrplak sandıklar ve dik ana kirişler",
    ar: "التحميل الفعلي (منظور أمامي 3/4) — حامل بوابة أمامي وصناديق خشب البتولا وعوارض رئيسية رأسية",
  },
  d_side: {
    en: "Actual opposite angle — upright main girders clearing the 4.00 m height envelope (+80 mm margin)",
    ru: "Фактическая погрузка (второй ракурс) — вертикальные главные балки в габарите 4,00 м (запас +80 мм)",
    zh: "实装另一侧视角 — 全部主梁立放满足 4.00 m 限高（余量 +80 mm）",
    kk: "Нақты тиеу (қарама-қарсы ракурс) — 4,00 м биіктік шегіне сәйкес тік арқалықтар (+80 мм қор)",
    tr: "Gerçek karşı açı — 4,00 m yükseklik sınırını karşılayan dik ana kirişler (+80 mm pay)",
    ar: "التحميل الفعلي (زاوية مقابلة) — العوارض الرئيسية الرأسية ضمن حد الارتفاع 4.00 م (هامش +80 مم)",
  },
};

const I18N = {
  en: {
    backProjects: "← Back to Projects",
    caseCta: "Have a similar heavy-lift or consolidated export requirement? <span>We'll help plan the loading and delivery.</span>",
    ctaDiscuss: "Discuss your project",
    navHome: "Home", navProjects: "Projects", navEquip: "Equipment", navLog: "Logistics", navContact: "Contact",
    ctaQuote: "Request a Quote",
    eyebrow: "Case Study · Heavy Lifting & Export Consolidation",
    heroTitle: "6 Overhead Cranes · <em>Single 17.5 m Step-Deck</em>",
    heroSub: "Executed upright 3-tier consolidation on engineered steel trestles · Interactive PBR 3D viewer with verified cargo photos",
    kpiPkg: "Packages · 6 Sets", kpiWt: "Gross · 75.07 m³", kpiHt: "Overall Height", kpiClr: "4.00 m Clearance",
    camIso: "3D", camTop: "Top", camSide: "Side", camRear: "Rear", camCut: "Section",
    modePacked: "Packed Tara", modeEquip: "Equipment",
    cutLbl: "Station X", cutFront: "Front", cutMid: "Crates", cutRear: "Trolley",
    hint: "Drag to orbit · Scroll to zoom · Right-drag / Shift+drag to pan · Click any package to inspect photos",
    togCab: "Tractor", togFrame: "Frames", togStraps: "Straps", togLbl: "Labels", togDim: "Dims",
    tierAll: "All (19)", tier1: "Deck (14)", tier2: "Middle (4)", tier3: "Upper (1)",
    spreadLbl: "Separate Tiers",
    engTag: "VERIFIED LOAD",
    engText: "0 collisions · CG X = 8 482 mm (48.5%) · Frame load 14 345 kg · 3.92 m max height (+80 mm under 4.00 m limit). Click for dispatch photos.",
    manifestTitle: "Cargo Manifest · 19 Pkgs", dispatchBtn: "Loading Photos (3)",
    ftSub: "Industrial Equipment Supply & Project Logistics",
    ftNote: "Sanitized project visualization · confidential data removed",
    phPacked: "Packed Tara", phBefore: "Equipment", zoomHint: "Enlarge",
    tDeck: "Tier 1 · Deck", tMid: "Tier 2 · Middle Frame", tTop: "Tier 3 · Upper Stack",
    pBundle: "Tarp + Net Bundle", pCase: "Birch Plywood Crate", pNude: "Bare Steel Girder",
    spClass: "Crane Set", spPack: "Packaging", spDim: "Loaded L×W×H", spGross: "Gross / Net",
    spPos: "Position (X, Y, Z)", spTop: "Top Elevation", spTurn: "Orientation",
    turnStd: "Upright · Longitudinal", turnYaw: "Rotated 90° · Upright",
    locBtn: "Focus in 3D", isoBtn: "Isolate", isoOff: "Show All", backList: "← Back to manifest",
    noteGird: "Loaded upright on engineered front portal & rear axle steel frames (Z = 2 300 mm). Hardwood sleepers support Tier 3 girder #17 (+80 mm clearance to 4.00 m).",
    noteCase: "Export birch plywood crate with nailed battens, pallet skids, galvanized corner brackets, ISO handling stencils, and polypropylene strapping.",
    noteTrolley: "Heavy 20/5 t hoist trolley centered on low deck behind rear steel frame; clears upper beams by 100 mm with waterproof tarpaulin & protective netting.",
    notePlat: "Rotated 90° upright into rear-left open-sky bay behind #1/#2 main girders to stay strictly within 17.5 m trailer deck length.",
    noteDef: "Consolidated on trailer deck beneath the main girder support plane with blocking timbers and ratchet tie-down straps.",
    spreadBanner: "Exploded view: vertical separation ",
    cutBanner: "Cross-section clip at X = ",
    dispatchTitle: "Verified Actual Loading Photos",
    kgUnit: "kg", badgeTarp: "TARP", badgeCrate: "CRATE", badgeBare: "BARE", dimLimit: "4 000 mm LIMIT",
  },
  ru: {
    backProjects: "← К проектам",
    caseCta: "Есть похожая задача по негабариту или сборной экспортной отгрузке? <span>Спроектируем схему погрузки и организуем доставку.</span>",
    ctaDiscuss: "Обсудить проект",
    navHome: "Главная", navProjects: "Проекты", navEquip: "Оборудование", navLog: "Логистика", navContact: "Контакты",
    ctaQuote: "Запрос КП",
    eyebrow: "Кейс · Промышленные краны и проектная логистика",
    heroTitle: "6 мостовых кранов · <em>один трал 17,5 м</em>",
    heroSub: "Фактическая 3-ярусная вертикальная схема на стальных рамах · Интерактивный PBR 3D-макет с реальными фото груза",
    kpiPkg: "Мест · 6 компл.", kpiWt: "Брутто · 75,07 м³", kpiHt: "Полная высота", kpiClr: "Запас до 4,00 м",
    camIso: "3D", camTop: "Сверху", camSide: "Сбоку", camRear: "Сзади", camCut: "Разрез",
    modePacked: "В таре", modeEquip: "Без тары",
    cutLbl: "Сечение X", cutFront: "Нос", cutMid: "Ящики", cutRear: "Тележка",
    hint: "Тяните для вращения · Колесо — зум · ПКМ / Shift+перетаскивание — панорама · Клик по месту — фото и паспорт",
    togCab: "Тягач", togFrame: "Рамы", togStraps: "Ремни", togLbl: "Номера", togDim: "Размеры",
    tierAll: "Все (19)", tier1: "Платформа (14)", tier2: "Средний (4)", tier3: "Верхний (1)",
    spreadLbl: "Разнести ярусы",
    engTag: "ПРОВЕРЕНО",
    engText: "0 пересечений · ЦТ X = 8 482 мм (48,5%) · Нагрузка на рамы 14 345 кг · Высота 3,92 м (запас +80 мм до 4,00 м). Нажмите для фото погрузки.",
    manifestTitle: "Спецификация · 19 мест", dispatchBtn: "Фото погрузки (3)",
    ftSub: "Поставка промышленного оборудования и проектная логистика",
    ftNote: "Обезличенная проектная визуализация · конфиденциальные данные удалены",
    phPacked: "В таре", phBefore: "Оборудование", zoomHint: "Увеличить",
    tDeck: "Ярус 1 · Платформа", tMid: "Ярус 2 · Стальная рама", tTop: "Ярус 3 · Верхний ярус",
    pBundle: "Брезент + защитная сетка", pCase: "Фанерный экспортный ящик", pNude: "Балка без упаковки",
    spClass: "Комплект", spPack: "Упаковка", spDim: "Габариты Д×Ш×В", spGross: "Брутто / Нетто",
    spPos: "Координаты (X, Y, Z)", spTop: "Верхняя отметка", spTurn: "Положение",
    turnStd: "Вертикально · вдоль трала", turnYaw: "Поворот 90° · вертикально",
    locBtn: "Показать в 3D", isoBtn: "Изолировать", isoOff: "Показать все", backList: "← К списку мест",
    noteGird: "Установлена вертикально на переднюю портальную и заднюю стальную раму (Z = 2 300 мм). Балка №17 опирается на 5 дубовых брусьев (запас +80 мм до 4,00 м).",
    noteCase: "Экспортный ящик из берёзовой фанеры с рейками, полозьями под погрузчик, оцинкованными уголками, знаками ISO и белой полипропиленовой лентой.",
    noteTrolley: "Тяжёлая тележка 20/5 т установлена на низкой площадке позади задней рамы с зазором 100 мм под балками, укрыта брезентом и защитной сеткой.",
    notePlat: "Площадка развёрнута на 90° вертикально в свободном заднем левом кармане за балками №1/№2, чтобы остаться в габарите 17,5 м.",
    noteDef: "Размещено на платформе под плоскостью опирания главных балок с прокладками и стяжными ремнями.",
    spreadBanner: "Разнесение ярусов: ",
    cutBanner: "Сечение по станции X = ",
    dispatchTitle: "Реальные фото фактической погрузки",
    kgUnit: "кг", badgeTarp: "БРЕЗЕНТ", badgeCrate: "ЯЩИК", badgeBare: "БЕЗ ТАРЫ", dimLimit: "4 000 мм ЛИМИТ",
  },
  zh: {
    backProjects: "← 返回项目案例",
    caseCta: "有类似超限起重设备或出口集运需求？<span>我们协助规划装车方案并全程交付。</span>",
    ctaDiscuss: "讨论您的项目",
    navHome: "首页", navProjects: "项目案例", navEquip: "设备供应", navLog: "项目物流", navContact: "联系我们",
    ctaQuote: "获取报价",
    eyebrow: "案例展示 · 起重设备与工程物流集运",
    heroTitle: "6 台桥式起重机 · <em>单台 17.5 m 高低板</em>",
    heroSub: "独立钢架三层立装实案 · 物理级 PBR 3D 交互演示与实拍包装/装车照片",
    kpiPkg: "件数 · 6 套", kpiWt: "毛重 · 75.07 m³", kpiHt: "总高度", kpiClr: "距 4.00 m 余量",
    camIso: "3D", camTop: "俯视", camSide: "侧视", camRear: "后视", camCut: "剖切",
    modePacked: "包装态", modeEquip: "裸机态",
    cutLbl: "剖切位置 X", cutFront: "前部", cutMid: "木箱区", cutRear: "小车区",
    hint: "拖拽旋转 · 滚轮缩放 · 右键/Shift 平移 · 点击任意货件查看实拍照片",
    togCab: "车头", togFrame: "钢架", togStraps: "拉带", togLbl: "编号", togDim: "尺寸",
    tierAll: "全部 (19)", tier1: "底板层 (14)", tier2: "中层 (4)", tier3: "顶层 (1)",
    spreadLbl: "分层展开",
    engTag: "已核验方案",
    engText: "0 干涉 · 重心 X = 8 482 mm (48.5%) · 钢架承重 14 345 kg · 总高 3.92 m（距 4.00 m 限高余量 +80 mm）。点击查看实装照片。",
    manifestTitle: "货物清单 · 19 件", dispatchBtn: "装车实拍 (3)",
    ftSub: "工业设备供应与国际工程物流",
    ftNote: "脱敏项目可视化展示 · 已移除所有保密信息",
    phPacked: "包装后", phBefore: "包装前", zoomHint: "放大",
    tDeck: "第 1 层 · 车板", tMid: "第 2 层 · 钢架承重", tTop: "第 3 层 · 顶部叠放",
    pBundle: "防雨布 + 防护网", pCase: "胶合板出口木箱", pNude: "裸装钢结构主梁",
    spClass: "所属套组", spPack: "包装形式", spDim: "装载尺寸 长×宽×高", spGross: "毛重 / 净重",
    spPos: "坐标 (X, Y, Z)", spTop: "顶部标高", spTurn: "摆放方向",
    turnStd: "立放 · 纵向", turnYaw: "旋转 90° · 立放",
    locBtn: "3D 聚焦", isoBtn: "单独查看", isoOff: "显示全部", backList: "← 返回清单",
    noteGird: "立放于鹅颈门式钢架及后桥承重钢架（Z = 2 300 mm）上；#17 通过 5 块 60 mm 实木枕木叠放于 #10 之上（距 4.00 m 余量 +80 mm）。",
    noteCase: "出口胶合板木箱，配加强木档、叉车底托、镀锌护角、ISO 储运标志及打包带。",
    noteTrolley: "20/5t 电动小车置于后钢架后的低板区，与上方主梁保持 100 mm 净空，外罩防雨布与防护网。",
    notePlat: "检修平台旋转 90° 立放于主梁 #1/#2 后方左侧开放空间，确保不超 17.5 m 车板长度。",
    noteDef: "码放于低板层主梁支承面以下，配垫木与棘轮拉紧带固定。",
    spreadBanner: "分层展开间距：",
    cutBanner: "横截面剖切位置 X = ",
    dispatchTitle: "实际装车实拍照片",
    kgUnit: "kg", badgeTarp: "防雨布", badgeCrate: "木箱", badgeBare: "裸装", dimLimit: "4 000 mm 限高",
  },
  kk: {
    backProjects: "← Жобаларға оралу",
    caseCta: "Ұқсас ірі габаритті немесе жинақталған экспорттық жөнелтім міндеті бар ма? <span>Тиеу сұлбасын жоспарлап, жеткізуді ұйымдастырамыз.</span>",
    ctaDiscuss: "Жобаны талқылау",
    navHome: "Басты бет", navProjects: "Жобалар", navEquip: "Жабдықтар", navLog: "Логистика", navContact: "Байланыс",
    ctaQuote: "Баға сұрау",
    eyebrow: "Кейс · Өнеркәсіптік крандар және жобалық логистика",
    heroTitle: "6 көпірлі кран · <em>бір 17,5 м трал</em>",
    heroSub: "Болат рамалардағы нақты 3 деңгейлі тік тиеу сұлбасы · Нақты фотолары бар интерактивті PBR 3D-макет",
    kpiPkg: "Орын · 6 жинақ", kpiWt: "Брутто · 75,07 м³", kpiHt: "Жалпы биіктік", kpiClr: "4,00 м шекке қор",
    camIso: "3D", camTop: "Жоғарыдан", camSide: "Бүйірден", camRear: "Арттан", camCut: "Қима",
    modePacked: "Қаптамада", modeEquip: "Қаптамасыз",
    cutLbl: "Қима X", cutFront: "Алдыңғы", cutMid: "Жәшіктер", cutRear: "Арбаша",
    hint: "Бұру үшін сүйреңіз · Дөңгелек — масштаб · Оң жақ батырма / Shift — жылжыту · Фото үшін орынды басыңыз",
    togCab: "Тартқыш", togFrame: "Рамалар", togStraps: "Белдіктер", togLbl: "Нөмірлер", togDim: "Өлшемдер",
    tierAll: "Барлығы (19)", tier1: "Төменгі (14)", tier2: "Ортаңғы (4)", tier3: "Жоғарғы (1)",
    spreadLbl: "Деңгейлерді ашу",
    engTag: "ТЕКСЕРІЛГЕН",
    engText: "0 қиылысу · АЦ X = 8 482 мм (48,5%) · Рама жүктемесі 14 345 кг · Биіктігі 3,92 м (4,00 м шекке +80 мм қор). Тиеу фотоларын көру үшін басыңыз.",
    manifestTitle: "Жүк тізімі · 19 орын", dispatchBtn: "Тиеу фотолары (3)",
    ftSub: "Өнеркәсіптік жабдық жеткізу және жобалық логистика",
    ftNote: "Құпия деректерсіз жобалық визуализация · барлық жасырын ақпарат жойылды",
    phPacked: "Қаптамада", phBefore: "Жабдық", zoomHint: "Үлкейту",
    tDeck: "1-деңгей · Платформа", tMid: "2-деңгей · Болат рама", tTop: "3-деңгей · Жоғарғы қабат",
    pBundle: "Брезент + қорғаныш торы", pCase: "Қайың фанер экспорттық жәшік", pNude: "Қаптамасыз болат арқалық",
    spClass: "Жинақ", spPack: "Қаптама түрі", spDim: "Өлшемдері Ұ×Е×Б", spGross: "Брутто / Нетто",
    spPos: "Координаттар (X, Y, Z)", spTop: "Жоғарғы белгі", spTurn: "Орналасуы",
    turnStd: "Тік · трал бойымен", turnYaw: "90° бұрылған · тік",
    locBtn: "3D-де көрсету", isoBtn: "Оқшаулау", isoOff: "Барлығын көрсету", backList: "← Тізімге оралу",
    noteGird: "Алдыңғы порталдық және артқы болат рамаға тігінен орнатылған (Z = 2 300 мм). #17 арқалығы 5 емен төсемге тіреледі (4,00 м-ге +80 мм қор).",
    noteCase: "Бекіту рейкалары, тиегішке арналған табандар, мырышталған бұрыштар, ISO таңбалары және полипропилен таспасы бар экспорттық фанер жәшік.",
    noteTrolley: "20/5 т жүк арбашасы артқы раманың артында төменгі платформада, жоғарғы арқалықтардан 100 мм саңылаумен, брезент және тормен жабылған.",
    notePlat: "17,5 м трал ұзындығынан аспау үшін қызмет көрсету алаңы артқы сол жақ ашық аймаққа 90° тігінен бұрылып қойылған.",
    noteDef: "Негізгі арқалықтарды тірейтін жазықтық астында төсем ағаштар мен тарту белдіктерімен бекітілген.",
    spreadBanner: "Деңгейлерді ашу: ",
    cutBanner: "Көлденең қима X = ",
    dispatchTitle: "Нақты тиеу фотосуреттері",
    kgUnit: "кг", badgeTarp: "БРЕЗЕНТ", badgeCrate: "ЖӘШІК", badgeBare: "ҚАПТАМАСЫЗ", dimLimit: "4 000 мм ШЕК",
  },
  tr: {
    backProjects: "← Projelere Dön",
    caseCta: "Benzer bir ağır kaldırma veya konsolide ihracat ihtiyacınız mı var? <span>Yükleme planı ve teslimatı birlikte organize edelim.</span>",
    ctaDiscuss: "Projenizi görüşelim",
    navHome: "Ana Sayfa", navProjects: "Projeler", navEquip: "Ekipman", navLog: "Lojistik", navContact: "İletişim",
    ctaQuote: "Teklif İste",
    eyebrow: "Vaka Çalışması · Ağır Kaldırma ve İhracat Konsolidasyonu",
    heroTitle: "6 Köprülü Vinç · <em>Tek 17,5 m Lowbed</em>",
    heroSub: "Çelik sehpalar üzerinde 3 katlı dik yükleme şeması · Gerçek yük fotoğraflarıyla etkileşimli PBR 3D görünüm",
    kpiPkg: "Parça · 6 Set", kpiWt: "Brüt · 75,07 m³", kpiHt: "Toplam Yükseklik", kpiClr: "4,00 m Payı",
    camIso: "3D", camTop: "Üst", camSide: "Yan", camRear: "Arka", camCut: "Kesit",
    modePacked: "Ambalajlı", modeEquip: "Ekipman",
    cutLbl: "Kesit X", cutFront: "Ön", cutMid: "Sandıklar", cutRear: "Araba",
    hint: "Döndürmek için sürükleyin · Tekerlek: yakınlaştır · Sağ tık / Shift: kaydır · Fotoğraflar için parçaya tıklayın",
    togCab: "Çekici", togFrame: "Sehpalar", togStraps: "Spanzet", togLbl: "Etiket", togDim: "Ölçü",
    tierAll: "Tümü (19)", tier1: "Alt Kat (14)", tier2: "Orta Kat (4)", tier3: "Üst Kat (1)",
    spreadLbl: "Katları Ayır",
    engTag: "DOĞRULANDI",
    engText: "0 çakışma · Ağırlık Merkezi X = 8 482 mm (%48,5) · Sehpa yükü 14 345 kg · Maks. yükseklik 3,92 m (4,00 m sınırına +80 mm). Yükleme fotoğrafları için tıklayın.",
    manifestTitle: "Yük Listesi · 19 Parça", dispatchBtn: "Yükleme Fotoğrafları (3)",
    ftSub: "Endüstriyel Ekipman Tedariği ve Proje Lojistiği",
    ftNote: "Gizli bilgilerden arındırılmış proje görselleştirmesi",
    phPacked: "Ambalajlı", phBefore: "Ekipman", zoomHint: "Büyüt",
    tDeck: "Kat 1 · Platform", tMid: "Kat 2 · Çelik Sehpa", tTop: "Kat 3 · Üst İstif",
    pBundle: "Branda + Koruyucu Ağ", pCase: "Huş Kontrplak Sandık", pNude: "Açık Çelik Kiriş",
    spClass: "Vinç Seti", spPack: "Ambalaj", spDim: "Ölçüler U×G×Y", spGross: "Brüt / Net",
    spPos: "Konum (X, Y, Z)", spTop: "Üst Kot", spTurn: "Yönelim",
    turnStd: "Dik · Boyuna", turnYaw: "90° Döndürülmüş · Dik",
    locBtn: "3D'de Odakla", isoBtn: "İzole Et", isoOff: "Tümünü Göster", backList: "← Listeye dön",
    noteGird: "Ön portal ve arka çelik sehpa üzerine dik yüklenmiştir (Z = 2 300 mm). #17 kirişi 5 adet sert ahşap takoz üzerinde durur (4,00 m sınırına +80 mm pay).",
    noteCase: "Destek çıtalı, forklift kızaklı, galvaniz köşe korumalı, ISO işaretli ve çemberli ihracat huş kontrplak sandığı.",
    noteTrolley: "20/5 t kaldırma arabası arka sehpa arkasında alt güvertede, üst kirişlerden 100 mm boşlukla branda ve ağ altında sabitlenmiştir.",
    notePlat: "17,5 m treyler uzunluğu içinde kalmak için bakım platformu arka sol açık bölmeye 90° dik olarak yerleştirilmiştir.",
    noteDef: "Ana kiriş taşıma düzlemi altında takozlar ve gergi kayışlarıyla platforma sabitlenmiştir.",
    spreadBanner: "Kat ayrıştırma: ",
    cutBanner: "Kesit konumu X = ",
    dispatchTitle: "Gerçek Yükleme Fotoğrafları",
    kgUnit: "kg", badgeTarp: "BRANDA", badgeCrate: "SANDIK", badgeBare: "AÇIK", dimLimit: "4 000 mm SINIR",
  },
  ar: {
    backProjects: "العودة إلى المشاريع →",
    caseCta: "هل لديكم مشروع مماثل للرفع الثقيل أو شحن التصدير المجمّع؟ <span>نساعدكم في تخطيط التحميل والتسليم.</span>",
    ctaDiscuss: "ناقش مشروعك",
    navHome: "الرئيسية", navProjects: "المشاريع", navEquip: "المعدات", navLog: "اللوجستيات", navContact: "اتصل بنا",
    ctaQuote: "اطلب عرض سعر",
    eyebrow: "دراسة حالة · الرفع الثقيل وتجميع شحنات التصدير",
    heroTitle: "6 أوناش علوية · <em>مقطورة واحدة 17.5 م</em>",
    heroSub: "مخطط تحميل رأسي فعلي من 3 مستويات على حوامل فولاذية · عارض PBR 3D تفاعلي مع صور حقيقية للشحنة",
    kpiPkg: "طرد · 6 مجموعات", kpiWt: "إجمالي · 75.07 م³", kpiHt: "الارتفاع الكلي", kpiClr: "هامش حد 4.00 م",
    camIso: "3D", camTop: "علوي", camSide: "جانبي", camRear: "خلفي", camCut: "مقطع",
    modePacked: "مغلّف", modeEquip: "المعدات",
    cutLbl: "المقطع X", cutFront: "الأمام", cutMid: "الصناديق", cutRear: "العربة",
    hint: "اسحب للتدوير · العجلة للتكبير · زر أيمن / Shift للتحريك · انقر على أي طرد لعرض الصور",
    togCab: "الشاحنة", togFrame: "الحوامل", togStraps: "الأحزمة", togLbl: "الأرقام", togDim: "الأبعاد",
    tierAll: "الكل (19)", tier1: "السطح (14)", tier2: "الأوسط (4)", tier3: "العلوي (1)",
    spreadLbl: "فصل المستويات",
    engTag: "تحميل معتمد",
    engText: "0 تداخل · مركز الثقل X = 8 482 مم (48.5%) · حمل الحوامل 14 345 كجم · أقصى ارتفاع 3.92 م (+80 مم دون حد 4.00 م). انقر لصور التحميل.",
    manifestTitle: "قائمة الشحنة · 19 طرداً", dispatchBtn: "صور التحميل (3)",
    ftSub: "توريد المعدات الصناعية ولوجستيات المشاريع الدولية",
    ftNote: "عرض مرئي منقّح للمشروع · تمت إزالة جميع البيانات السرية",
    phPacked: "مغلّف", phBefore: "المعدات", zoomHint: "تكبير",
    tDeck: "المستوى 1 · السطح", tMid: "المستوى 2 · الحامل الفولاذي", tTop: "المستوى 3 · الطبقة العليا",
    pBundle: "مشمع + شبكة حماية", pCase: "صندوق تصدير خشب البتولا", pNude: "عارضة فولاذية مكشوفة",
    spClass: "مجموعة الونش", spPack: "التغليف", spDim: "الأبعاد ط×ع×ا", spGross: "إجمالي / صافي",
    spPos: "الموقع (X, Y, Z)", spTop: "أعلى ارتفاع", spTurn: "الوضعية",
    turnStd: "رأسي · طولي", turnYaw: "مدوّر 90° · رأسي",
    locBtn: "تركيز 3D", isoBtn: "عزل الطرد", isoOff: "عرض الكل", backList: "العودة للقائمة →",
    noteGird: "محمّلة رأسياً على الحامل البوابي الأمامي والحامل الخلفي (Z = 2 300 مم). ترتكز العارضة #17 على 5 عوارض خشبية صلبة (هامش +80 مم تحت 4.00 م).",
    noteCase: "صندوق تصدير من خشب البتولا مزود بقوائم تدعيم ومنصة رافعة وزوايا مجلفنة وعلامات ISO وأشرطة ربط.",
    noteTrolley: "عربة الرفع 20/5 طن متمركزة على السطح المنخفض خلف الحامل الخلفي بخلوص 100 مم أسفل العوارض ومغطاة بمشمع وشبكة حماية.",
    notePlat: "تم تدوير منصة الصيانة 90° رأسياً في الفراغ الخلفي الأيسر للبقاء ضمن طول المقطورة 17.5 م.",
    noteDef: "مثبتة على سطح المقطورة أسفل مستوى ارتكاز العوارض الرئيسية باستخدام فواصل خشبية وأحزمة شد.",
    spreadBanner: "تباعد المستويات: ",
    cutBanner: "مقطع عرضي عند X = ",
    dispatchTitle: "صور التحميل الفعلي المعتمدة",
    kgUnit: "كجم", badgeTarp: "مشمع", badgeCrate: "صندوق", badgeBare: "مكشوف", dimLimit: "الحد 4 000 مم",
  }
};

// State
let lang = "en";
let viewMode = "packed"; // "packed" | "equip"
let activeLevel = "all";
let selectedId = null;
let isolatedId = null;
let hoveredId = null;
let spreadPct = 0;
let spreadCur = 0;
let cutActive = false;
let cutStationX = 14.2;
let showCab = true, showFrames = true, showStraps = true, showLabels = true, showDims = true;
let lbState = null; // { kind: 'pkg'|'dispatch', id, mode: 'p'|'b' }

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const T = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const fmtKg = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + T("kgUnit");
const pkgImg = (n, kind) => MEDIA_BASE + PHOTOS.pkgs[String(n)][kind] + ".webp";
const partMeta = (n) => DB.parts[String(n)];
const getItem = (n) => DB.items.find((r) => r.n === n);
const langIdx = () => ({ en: 0, ru: 1, zh: 2, kk: 3, tr: 4, ar: 5 }[lang] ?? 0);

// Coordinate mapping: Trailer mm (X:0..17500 front->rear, Y:0..3000 right->left, Z:0..4000 up)
// -> Three.js Right-Handed meters (x3: -8.75..+8.75, y3: 0..4.0, z3: -1.5..+1.5)
const Z_LOW = 1050, Z_HIGH = 1450, Z_BRIDGE = 2300;
const mmX = (x) => (x - 8750) / 1000;
const mmY = (z) => z / 1000;
const mmZ = (y) => (y - 1500) / 1000;

// ==============================================================================
// THREE.JS r160 PBR SCENE SETUP
// ==============================================================================
const canvas = $("#glCanvas");
const stage = $("#stage");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.localClippingEnabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#e8eef0");
scene.fog = new THREE.Fog("#e8eef0", 36, 72);

const camera = new THREE.PerspectiveCamera(36, 1.6, 0.2, 140);

// Procedural Studio Warehouse HDRI Equirectangular Environment via PMREMGenerator
function buildStudioEnv() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 512;
  const g = c.getContext("2d");
  // Sky/ceiling -> horizon -> floor gradient
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, "#eef5f8");
  grad.addColorStop(0.28, "#dce7ec");
  grad.addColorStop(0.47, "#f7fafb");
  grad.addColorStop(0.51, "#7b8c92");
  grad.addColorStop(0.56, "#b9c4c8");
  grad.addColorStop(1.0, "#d4dbde");
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 512);

  // Overhead crisp architectural softbox light strips for glossy vehicle/metal reflections
  g.fillStyle = "#ffffff";
  [[80, 48, 220, 40], [380, 38, 260, 46], [720, 52, 220, 36], [190, 128, 190, 26], [620, 122, 220, 28]].forEach(([x, y, w, h]) => {
    g.globalAlpha = 0.92;
    g.fillRect(x, y, w, h);
    g.globalAlpha = 0.35;
    g.fillRect(x - 12, y - 6, w + 24, h + 12);
  });
  // Warm golden accent rim strip
  g.globalAlpha = 0.65;
  g.fillStyle = "#ffdfaa";
  g.fillRect(830, 178, 150, 42);
  // Cool sky side window reflection
  g.fillStyle = "#d9f0ff";
  g.fillRect(60, 172, 160, 50);
  g.globalAlpha = 1.0;

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}
scene.environment = buildStudioEnv();

// 3-Point Studio Lighting
const hemiLight = new THREE.HemisphereLight(0xeef6fa, 0x7b8588, 0.72);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.35);
keyLight.position.set(-15, 20, -16);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 4;
keyLight.shadow.camera.far = 58;
keyLight.shadow.camera.left = -16;
keyLight.shadow.camera.right = 16;
keyLight.shadow.camera.top = 12;
keyLight.shadow.camera.bottom = -12;
keyLight.shadow.bias = -0.00045;
keyLight.shadow.normalBias = 0.025;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xcbe6f7, 1.05);
rimLight.position.set(15, 11, 14);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xffe7c2, 0.50);
fillLight.position.set(-10, 5, 14);
scene.add(fillLight);

// Hardware clipping plane for real-time 3D Cross-Section
const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 99);
const clipMaterials = [];
function regClip(mat) {
  mat.side = THREE.DoubleSide;
  clipMaterials.push(mat);
  return mat;
}
function updateClipping() {
  const active = cutActive;
  clipPlane.constant = mmX(cutStationX * 1000);
  for (const m of clipMaterials) {
    m.clippingPlanes = active ? [clipPlane] : [];
    m.needsUpdate = true;
  }
  limitPlaneGroup.visible = active;
  cutFrameMesh.visible = active;
  if (active) {
    cutFrameMesh.position.x = mmX(cutStationX * 1000);
  }
}

// ==============================================================================
// PROCEDURAL WEATHERED PBR TEXTURE FACTORY (Albedo + Roughness + Bump)
// ==============================================================================
function makeSeeded(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function cTex(canvasEl, srgb = true, repX = 1, repY = 1) {
  const t = new THREE.CanvasTexture(canvasEl);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repX, repY);
  t.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  return t;
}

// 1. Weathered architectural concrete floor
function buildConcreteFloor() {
  const sz = 512, r = makeSeeded(101);
  const c = document.createElement("canvas"); c.width = c.height = sz;
  const g = c.getContext("2d");
  g.fillStyle = "#e1e7e9"; g.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 4800; i++) {
    const x = r()*sz, y = r()*sz, w = 2+r()*18, a = 0.015+r()*0.03;
    g.fillStyle = r() > 0.45 ? `rgba(110,126,132,${a})` : `rgba(255,255,255,${a})`;
    g.fillRect(x, y, w, 1+r()*3);
  }
  g.strokeStyle = "rgba(17,40,47,0.065)"; g.lineWidth = 1.5;
  g.strokeRect(0.5, 0.5, sz-1, sz-1);
  const bc = document.createElement("canvas"); bc.width = bc.height = 256;
  const bg = bc.getContext("2d"); bg.fillStyle = "#808080"; bg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    const v = 108 + Math.floor(r()*42);
    bg.fillStyle = `rgb(${v},${v},${v})`;
    bg.fillRect(r()*256, r()*256, 2+r()*6, 2+r()*6);
  }
  const geo = new THREE.PlaneGeometry(90, 64);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({
    map: cTex(c, true, 18, 13),
    bumpMap: cTex(bc, false, 18, 13),
    bumpScale: 0.012,
    roughness: 0.78,
    metalness: 0.04,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  scene.add(mesh);

  // Subtle architectural metric grid under truck
  const grid = new THREE.GridHelper(32, 32, 0xb8c5c9, 0xcfdadd);
  grid.position.set(-0.2, 0.004, 0);
  grid.material.transparent = true;
  grid.material.opacity = 0.45;
  scene.add(grid);

  // Soft procedural ambient-occlusion undercarriage contact shadow beneath tractor + 17.5 m trailer
  const aoC = document.createElement("canvas"); aoC.width = 512; aoC.height = 128;
  const ag = aoC.getContext("2d");
  const gradAO = ag.createRadialGradient(256, 64, 18, 256, 64, 240);
  gradAO.addColorStop(0.0, "rgba(11,32,39,0.34)");
  gradAO.addColorStop(0.55, "rgba(11,32,39,0.16)");
  gradAO.addColorStop(1.0, "rgba(11,32,39,0.0)");
  ag.save();
  ag.scale(1.0, 0.28);
  ag.fillStyle = gradAO;
  ag.fillRect(0, 0, 512, 512);
  ag.restore();
  const aoGeo = new THREE.PlaneGeometry(24.5, 5.2);
  aoGeo.rotateX(-Math.PI / 2);
  const aoMesh = new THREE.Mesh(aoGeo, new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(aoC), transparent: true, opacity: 0.85, depthWrite: false
  }));
  aoMesh.position.set(-1.35, 0.008, 0);
  scene.add(aoMesh);
}
buildConcreteFloor();

// 2. Emerald Waterproof Tarpaulin + Black Diamond Protective Netting
function makeTarpTextures(withNet = true) {
  const w = 512, h = 512, r = makeSeeded(203);
  const ca = document.createElement("canvas"); ca.width = w; ca.height = h;
  const ga = ca.getContext("2d");
  const cb = document.createElement("canvas"); cb.width = w; cb.height = h;
  const gb = cb.getContext("2d");
  const cr = document.createElement("canvas"); cr.width = w; cr.height = h;
  const gr = cr.getContext("2d");

  // Rich industrial tarp green matching real photos
  ga.fillStyle = "#1d8c52"; ga.fillRect(0, 0, w, h);
  gb.fillStyle = "#808080"; gb.fillRect(0, 0, w, h);
  gr.fillStyle = "#8a8a8a"; gr.fillRect(0, 0, w, h);

  // Organic crinkled cloth folds
  for (let i = 0; i < 65; i++) {
    const x1 = r()*w, y1 = r()*h;
    const ang = (r()-0.5)*1.4;
    const len = 70 + r()*190;
    const x2 = x1 + Math.cos(ang)*len, y2 = y1 + Math.sin(ang)*len;
    const lw = 6 + r()*18;
    const shade = r() > 0.5;
    ga.strokeStyle = shade ? `rgba(60,185,112,${0.09+r()*0.11})` : `rgba(8,66,36,${0.12+r()*0.13})`;
    ga.lineWidth = lw; ga.lineCap = "round";
    ga.beginPath(); ga.moveTo(x1, y1); ga.lineTo(x2, y2); ga.stroke();

    gb.strokeStyle = shade ? `rgba(235,235,235,0.26)` : `rgba(28,28,28,0.32)`;
    gb.lineWidth = lw; gb.lineCap = "round";
    gb.beginPath(); gb.moveTo(x1, y1); gb.lineTo(x2, y2); gb.stroke();

    gr.strokeStyle = shade ? `rgba(92,92,92,0.35)` : `rgba(175,175,175,0.35)`;
    gr.lineWidth = lw; gr.beginPath(); gr.moveTo(x1, y1); gr.lineTo(x2, y2); gr.stroke();
  }
  // Subtle woven fabric grain & light dust scuffs
  for (let y = 0; y < h; y += 4) {
    ga.fillStyle = "rgba(0,0,0,0.03)"; ga.fillRect(0, y, w, 1);
  }
  if (withNet) {
    const step = 42;
    // Soft shadow under net cord
    ga.strokeStyle = "rgba(5,32,18,0.36)"; ga.lineWidth = 4.5;
    for (let i = -h; i < w + h; i += step) {
      ga.beginPath(); ga.moveTo(i+2, 2); ga.lineTo(i+h+2, h+2); ga.stroke();
      ga.beginPath(); ga.moveTo(i+2, h+2); ga.lineTo(i+h+2, 2); ga.stroke();
    }
    // Crisp black braided nylon diamond netting
    ga.strokeStyle = "#161b19"; ga.lineWidth = 2.6;
    gb.strokeStyle = "#e8e8e8"; gb.lineWidth = 3.0;
    for (let i = -h; i < w + h; i += step) {
      ga.beginPath(); ga.moveTo(i, 0); ga.lineTo(i+h, h); ga.stroke();
      ga.beginPath(); ga.moveTo(i, h); ga.lineTo(i+h, 0); ga.stroke();
      gb.beginPath(); gb.moveTo(i, 0); gb.lineTo(i+h, h); gb.stroke();
      gb.beginPath(); gb.moveTo(i, h); gb.lineTo(i+h, 0); gb.stroke();
    }
  }
  return {
    map: cTex(ca, true),
    bump: cTex(cb, false),
    rough: cTex(cr, false),
  };
}
const TARP_TEX = makeTarpTextures(true);
const _tarpFaceCache = new Map();
function getTarpFaceMat(spanU, spanV) {
  const rx = Math.max(1, Math.round(spanU / 1.15));
  const ry = Math.max(1, Math.round(spanV / 1.05));
  const key = rx + "x" + ry;
  if (_tarpFaceCache.has(key)) return _tarpFaceCache.get(key);
  const cloneTex = (base) => {
    const t = base.clone();
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return t;
  };
  const mat = regClip(new THREE.MeshPhysicalMaterial({
    map: cloneTex(TARP_TEX.map),
    bumpMap: cloneTex(TARP_TEX.bump),
    bumpScale: 0.032,
    roughnessMap: cloneTex(TARP_TEX.rough),
    roughness: 0.48,
    metalness: 0.06,
    clearcoat: 0.28,
    clearcoatRoughness: 0.42,
    sheen: 0.35,
    sheenRoughness: 0.62,
    sheenColor: new THREE.Color("#73eba8"),
  }));
  _tarpFaceCache.set(key, mat);
  return mat;
}
function makeScaledTarpMaterials(l, w, h) {
  // Three.js BoxGeometry material order: [+x, -x, +y, -y, +z, -z]
  return [
    getTarpFaceMat(w, h),
    getTarpFaceMat(w, h),
    getTarpFaceMat(l, w),
    getTarpFaceMat(l, w),
    getTarpFaceMat(l, h),
    getTarpFaceMat(l, h),
  ];
}

// 3. Weathered Birch Plywood Crate Texture + ISO Handling Stencils
function makeCrateTextures() {
  const w = 512, h = 384, r = makeSeeded(307);
  const ca = document.createElement("canvas"); ca.width = w; ca.height = h;
  const g = ca.getContext("2d");
  const cb = document.createElement("canvas"); cb.width = w; cb.height = h;
  const gb = cb.getContext("2d");

  // Warm birch plywood base
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#d2b895"); grad.addColorStop(0.5, "#c5a77f"); grad.addColorStop(1, "#a98c67");
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  gb.fillStyle = "#888"; gb.fillRect(0, 0, w, h);

  // Subtle wood veneer grain lines
  for (let i = 0; i < 180; i++) {
    const x = r()*w;
    g.strokeStyle = r() > 0.5 ? `rgba(110,78,42,${0.06+r()*0.07})` : `rgba(240,220,185,${0.05+r()*0.06})`;
    g.lineWidth = 1 + r()*3;
    g.beginPath();
    g.moveTo(x, 0);
    g.bezierCurveTo(x+(r()-0.5)*28, h*0.33, x+(r()-0.5)*28, h*0.66, x+(r()-0.5)*16, h);
    g.stroke();
    gb.strokeStyle = `rgba(105,105,105,0.22)`;
    gb.beginPath(); gb.moveTo(x, 0); gb.lineTo(x, h); gb.stroke();
  }
  // Scuffs & dust near bottom edge
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(60,46,32,${0.04+r()*0.06})`;
    g.fillRect(r()*w, h*0.65 + r()*h*0.35, 6+r()*36, 2+r()*8);
  }
  // Panel vertical joints & nail heads
  [128, 384].forEach((px) => {
    g.strokeStyle = "rgba(68,48,28,0.45)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(px, 0); g.lineTo(px, h); g.stroke();
    for (let ny = 24; ny < h; ny += 52) {
      g.fillStyle = "#3f3831";
      g.beginPath(); g.arc(px - 7, ny, 2.2, 0, Math.PI*2); g.fill();
      g.beginPath(); g.arc(px + 7, ny, 2.2, 0, Math.PI*2); g.fill();
    }
  });
  // Perimeter framing edge darkening
  g.strokeStyle = "rgba(82,58,36,0.5)"; g.lineWidth = 14;
  g.strokeRect(7, 7, w-14, h-14);

  // Stenciled ISO handling icons (center-of-gravity + umbrella + wine glass + arrows — NO private text!)
  g.save();
  g.strokeStyle = "rgba(28,24,20,0.78)"; g.fillStyle = "rgba(28,24,20,0.78)"; g.lineWidth = 3;
  // Center of gravity mark
  const cx = 256, cy = 195;
  g.beginPath(); g.arc(cx, cy, 18, 0, Math.PI*2); g.stroke();
  g.beginPath(); g.moveTo(cx-26, cy); g.lineTo(cx+26, cy); g.moveTo(cx, cy-26); g.lineTo(cx, cy+26); g.stroke();
  g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 18, 0, Math.PI/2); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 18, Math.PI, Math.PI*1.5); g.closePath(); g.fill();
  // Sling chain marks
  [148, 364].forEach((sx) => {
    for (let k = 0; k < 3; k++) {
      g.beginPath(); g.ellipse(sx, 275 + k*24, 6, 11, 0, 0, Math.PI*2); g.stroke();
    }
  });
  // Keep dry umbrella + Fragile + This side up
  g.beginPath(); g.arc(416, 108, 16, Math.PI, 0); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(416, 108); g.lineTo(416, 132); g.arc(412, 132, 4, 0, Math.PI); g.stroke();
  g.fillRect(444, 124, 18, 2);
  g.beginPath(); g.moveTo(448, 96); g.lineTo(458, 96); g.lineTo(455, 112); g.lineTo(451, 112); g.closePath(); g.fill();
  g.fillRect(452, 112, 2, 12);
  // Up arrows
  g.fillRect(470, 128, 24, 3);
  [476, 488].forEach((ax) => {
    g.fillRect(ax-2, 102, 4, 22);
    g.beginPath(); g.moveTo(ax, 92); g.lineTo(ax-6, 103); g.lineTo(ax+6, 103); g.closePath(); g.fill();
  });
  g.restore();

  return { map: cTex(ca, true), bump: cTex(cb, false) };
}
const CRATE_TEX = makeCrateTextures();

// 4. Weathered Crane-Orange Painted Steel Texture (scratches + oil + edge wear)
function makeSteelTextures(baseHex, rustHex, seed = 409) {
  const w = 512, h = 256, r = makeSeeded(seed);
  const ca = document.createElement("canvas"); ca.width = w; ca.height = h;
  const g = ca.getContext("2d");
  const cr = document.createElement("canvas"); cr.width = w; cr.height = h;
  const gr = cr.getContext("2d");
  g.fillStyle = baseHex; g.fillRect(0, 0, w, h);
  gr.fillStyle = "#5c5c5c"; gr.fillRect(0, 0, w, h);

  // Broad mottled industrial paint variation
  for (let i = 0; i < 420; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.032)" : "rgba(0,0,0,0.048)";
    g.fillRect(r()*w, r()*h, 12+r()*46, 8+r()*30);
    const rv = 70 + Math.floor(r()*95);
    gr.fillStyle = `rgba(${rv},${rv},${rv},0.22)`;
    gr.fillRect(r()*w, r()*h, 12+r()*40, 8+r()*24);
  }
  // Scratches & bare-steel edge chips
  for (let i = 0; i < 75; i++) {
    const x = r()*w, y = r()*h, len = 8 + r()*44;
    g.strokeStyle = i % 3 === 0 ? "rgba(180,188,194,0.34)" : rustHex;
    g.lineWidth = 0.8 + r()*1.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x+len, y+(r()-0.5)*7); g.stroke();
    gr.strokeStyle = "#323232"; gr.lineWidth = 2;
    gr.beginPath(); gr.moveTo(x, y); gr.lineTo(x+len, y+(r()-0.5)*7); gr.stroke();
  }
  // Panel weld seams
  [128, 256, 384].forEach((sx) => {
    g.strokeStyle = "rgba(0,0,0,0.16)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(sx, 0); g.lineTo(sx, h); g.stroke();
  });
  return { map: cTex(ca, true), rough: cTex(cr, false) };
}
// Isotropic factory-painted enamel steel (ZERO wood-like horizontal streaks!)
function makePaintedMetalTextures(baseHex, seed = 409) {
  const s = 256, r = makeSeeded(seed);
  const ca = document.createElement("canvas"); ca.width = ca.height = s;
  const g = ca.getContext("2d");
  const cb = document.createElement("canvas"); cb.width = cb.height = s;
  const gb = cb.getContext("2d");
  const cr = document.createElement("canvas"); cr.width = cr.height = s;
  const gr = cr.getContext("2d");

  g.fillStyle = baseHex; g.fillRect(0, 0, s, s);
  gb.fillStyle = "#808080"; gb.fillRect(0, 0, s, s);
  gr.fillStyle = "#484848"; gr.fillRect(0, 0, s, s);

  // Ultra-subtle isotropic powder-coat / rolled-steel micro-speckle
  for (let i = 0; i < 3200; i++) {
    const x = r()*s, y = r()*s;
    const rad = 0.8 + r()*1.8;
    const light = r() > 0.5;
    g.fillStyle = light ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.026)";
    g.fillRect(x, y, rad, rad);
    const bv = light ? 136 : 120;
    gb.fillStyle = `rgb(${bv},${bv},${bv})`;
    gb.fillRect(x, y, rad, rad);
    const rv = 58 + Math.floor(r()*42);
    gr.fillStyle = `rgba(${rv},${rv},${rv},0.28)`;
    gr.fillRect(x, y, 2+r()*4, 2+r()*4);
  }
  // Clean factory vertical weld seam
  g.strokeStyle = "rgba(0,0,0,0.12)"; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(128, 0); g.lineTo(128, s); g.stroke();
  gb.strokeStyle = "rgba(210,210,210,0.5)"; gb.lineWidth = 2;
  gb.beginPath(); gb.moveTo(128, 0); gb.lineTo(128, s); gb.stroke();

  // Tiny subtle metallic handling micro-scuffs
  for (let i = 0; i < 14; i++) {
    const x = r()*s, y = r()*s;
    g.fillStyle = "rgba(210,218,224,0.16)";
    g.fillRect(x, y, 2+r()*3, 1+r()*2);
    gr.fillStyle = "#242424";
    gr.fillRect(x, y, 3, 2);
  }
  return { map: cTex(ca, true), bump: cTex(cb, false), rough: cTex(cr, false) };
}
const ORANGE_TEX = makePaintedMetalTextures("#e85a10", 409);
const DECK_TEX = makeSteelTextures("#43494d", "rgba(86,52,32,0.24)", 513);
const MAROON_TEX = makeSteelTextures("#582121", "rgba(38,16,15,0.34)", 617);
const OXIDE_TEX = makePaintedMetalTextures("#7e3622", 719);

const _orangeFaceCache = new Map();
function getOrangeSteelMat(spanU, spanV) {
  const rx = Math.max(1, Math.round(spanU / 2.0));
  const ry = Math.max(1, Math.round(spanV / 1.2));
  const key = rx + "x" + ry;
  if (_orangeFaceCache.has(key)) return _orangeFaceCache.get(key);
  const cloneTex = (base) => {
    const t = base.clone();
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return t;
  };
  const mat = regClip(new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    map: cloneTex(ORANGE_TEX.map),
    bumpMap: cloneTex(ORANGE_TEX.bump),
    bumpScale: 0.004,
    roughnessMap: cloneTex(ORANGE_TEX.rough),
    roughness: 0.25,
    metalness: 0.34,
    clearcoat: 0.82,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.32,
  }));
  _orangeFaceCache.set(key, mat);
  return mat;
}
function getOrangeSteelMats(l, w, h) {
  return [
    getOrangeSteelMat(w, h),
    getOrangeSteelMat(w, h),
    getOrangeSteelMat(l, w),
    getOrangeSteelMat(l, w),
    getOrangeSteelMat(l, h),
    getOrangeSteelMat(l, h),
  ];
}

// 5. Diamond checker-plate bump for trailer deck
function makeDiamondBump() {
  const s = 128;
  const c = document.createElement("canvas"); c.width = c.height = s;
  const g = c.getContext("2d"); g.fillStyle = "#686868"; g.fillRect(0, 0, s, s);
  g.fillStyle = "#e0e0e0";
  for (let y = 8; y < s; y += 32) {
    for (let x = 8; x < s; x += 32) {
      g.save(); g.translate(x, y); g.rotate(Math.PI/4); g.fillRect(-6, -2, 12, 4); g.restore();
      g.save(); g.translate(x+16, y+16); g.rotate(-Math.PI/4); g.fillRect(-6, -2, 12, 4); g.restore();
    }
  }
  return cTex(c, false, 14, 3);
}
const DIAMOND_BUMP = makeDiamondBump();

// 6. Hardwood sleeper timber
function makeTimberTex() {
  const w = 256, h = 128, r = makeSeeded(821);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); g.fillStyle = "#8a6d48"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 110; i++) {
    g.strokeStyle = r() > 0.5 ? "rgba(56,38,18,0.22)" : "rgba(175,142,102,0.18)";
    g.lineWidth = 1 + r()*2;
    const y = r()*h; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y+(r()-0.5)*8); g.stroke();
  }
  return cTex(c, true);
}
const TIMBER_TEX = makeTimberTex();

// Shared Materials
const matMaroon = regClip(new THREE.MeshStandardMaterial({ map: MAROON_TEX.map, roughnessMap: MAROON_TEX.rough, roughness: 0.62, metalness: 0.42 }));
const matDeck = regClip(new THREE.MeshStandardMaterial({ map: DECK_TEX.map, roughnessMap: DECK_TEX.rough, bumpMap: DIAMOND_BUMP, bumpScale: 0.015, roughness: 0.72, metalness: 0.46 }));
const matDarkSteel = regClip(new THREE.MeshStandardMaterial({ color: "#2d3539", roughness: 0.52, metalness: 0.68 }));
const matGalv = regClip(new THREE.MeshStandardMaterial({ color: "#c2c9cd", roughness: 0.28, metalness: 0.88 }));
const matTire = regClip(new THREE.MeshStandardMaterial({ color: "#1c2022", roughness: 0.86, metalness: 0.04 }));
const matAlloy = regClip(new THREE.MeshStandardMaterial({ color: "#4a5056", roughness: 0.44, metalness: 0.72 }));
const matOxide = regClip(new THREE.MeshStandardMaterial({ map: OXIDE_TEX.map, bumpMap: OXIDE_TEX.bump, bumpScale: 0.005, roughnessMap: OXIDE_TEX.rough, roughness: 0.46, metalness: 0.52 }));
const matCharcoalFrame = regClip(new THREE.MeshStandardMaterial({ color: "#2a2e30", roughness: 0.58, metalness: 0.55 }));
const matTimber = regClip(new THREE.MeshStandardMaterial({ map: TIMBER_TEX, roughness: 0.88, metalness: 0.02 }));
const matStrap = regClip(new THREE.MeshStandardMaterial({ color: "#d79825", roughness: 0.64, metalness: 0.08 }));
const matPolyStrap = regClip(new THREE.MeshStandardMaterial({ color: "#eef2f2", roughness: 0.36, metalness: 0.05 }));
const matOrange = regClip(new THREE.MeshPhysicalMaterial({ color: "#ffffff", map: ORANGE_TEX.map, bumpMap: ORANGE_TEX.bump, bumpScale: 0.004, roughnessMap: ORANGE_TEX.rough, roughness: 0.25, metalness: 0.34, clearcoat: 0.82, clearcoatRoughness: 0.14, envMapIntensity: 1.32 }));
const matEndPlate = regClip(new THREE.MeshStandardMaterial({ color: "#5f6870", roughness: 0.32, metalness: 0.82, envMapIntensity: 1.35 }));
const matTealMotor = regClip(new THREE.MeshPhysicalMaterial({ color: "#146848", roughness: 0.26, metalness: 0.48, clearcoat: 0.55, clearcoatRoughness: 0.22 }));
const matBlueMotor = regClip(new THREE.MeshPhysicalMaterial({ color: "#1d5d96", roughness: 0.26, metalness: 0.50, clearcoat: 0.55, clearcoatRoughness: 0.22 }));
const matElecCab = regClip(new THREE.MeshPhysicalMaterial({ color: "#c4cbd0", roughness: 0.30, metalness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.28 }));
const matTarp = regClip(new THREE.MeshPhysicalMaterial({ map: TARP_TEX.map, bumpMap: TARP_TEX.bump, bumpScale: 0.028, roughnessMap: TARP_TEX.rough, roughness: 0.54, metalness: 0.06, sheen: 0.35, sheenRoughness: 0.65, sheenColor: new THREE.Color("#6ce0a0") }));
const matCrate = regClip(new THREE.MeshStandardMaterial({ map: CRATE_TEX.map, bumpMap: CRATE_TEX.bump, bumpScale: 0.014, roughness: 0.80, metalness: 0.02 }));
const matHighlight = new THREE.MeshBasicMaterial({ color: "#d9ac69", wireframe: false, transparent: true, opacity: 0.22, depthTest: true });

// ==============================================================================
// REALISTIC 17.5 m STEP-DECK SEMI-TRAILER (高低板)
// ==============================================================================
const trailerGroup = new THREE.Group();
scene.add(trailerGroup);

function addMesh(parent, geo, mat, x, y, z, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

// Gooseneck (X=0..3.5m, top @ 1.45m)
addMesh(trailerGroup, new THREE.BoxGeometry(3.50, 0.08, 3.00), matDeck, mmX(1750), 1.41, 0);
addMesh(trailerGroup, new THREE.BoxGeometry(3.50, 0.16, 2.94), matMaroon, mmX(1750), 1.29, 0);
// Front headboard lip
addMesh(trailerGroup, new THREE.BoxGeometry(0.08, 0.24, 3.00), matMaroon, mmX(40), 1.56, 0);

// Low deck (X=3.5..17.5m, top @ 1.05m)
addMesh(trailerGroup, new THREE.BoxGeometry(14.00, 0.08, 3.00), matDeck, mmX(10500), 1.01, 0);
// Twin main longitudinal I-beams underneath low deck
[-0.86, 0.86].forEach((zOff) => {
  addMesh(trailerGroup, new THREE.BoxGeometry(14.00, 0.34, 0.18), matMaroon, mmX(10500), 0.80, zOff);
});
// Sloped structural transition neck between gooseneck and low deck
addMesh(trailerGroup, new THREE.BoxGeometry(0.32, 0.62, 2.96), matMaroon, mmX(3500), 1.15, 0);
// Side rub-rails + DOT reflective tape + tie-down pockets every ~1.0 m
[-1.50, 1.50].forEach((zs) => {
  const s = zs > 0 ? 1 : -1;
  addMesh(trailerGroup, new THREE.BoxGeometry(14.02, 0.20, 0.06), matMaroon, mmX(10500), 0.94, zs - s*0.03);
  addMesh(trailerGroup, new THREE.BoxGeometry(3.52, 0.20, 0.06), matMaroon, mmX(1750), 1.34, zs - s*0.03);
  // Conspicuity reflective stripes (white/red alternating)
  for (let xm = 3800; xm < 17300; xm += 900) {
    const col = ((xm / 900) % 2 === 0) ? 0xd9382a : 0xf2f4f4;
    const matRef = regClip(new THREE.MeshBasicMaterial({ color: col }));
    addMesh(trailerGroup, new THREE.BoxGeometry(0.36, 0.045, 0.012), matRef, mmX(xm + 180), 0.95, zs + s*0.006, false);
    // Steel tie-down stake pocket
    addMesh(trailerGroup, new THREE.BoxGeometry(0.11, 0.12, 0.055), matDarkSteel, mmX(xm), 0.93, zs + s*0.018);
  }
  for (let xm = 400; xm < 3400; xm += 700) {
    addMesh(trailerGroup, new THREE.BoxGeometry(0.10, 0.12, 0.055), matDarkSteel, mmX(xm), 1.34, zs + s*0.018);
  }
});
// Under-deck toolboxes & landing gear legs
[-1.08, 1.08].forEach((zOff) => {
  addMesh(trailerGroup, new THREE.BoxGeometry(0.13, 0.92, 0.13), matDarkSteel, mmX(4250), 0.50, zOff);
  addMesh(trailerGroup, new THREE.BoxGeometry(0.28, 0.05, 0.28), matDarkSteel, mmX(4250), 0.025, zOff);
});
addMesh(trailerGroup, new THREE.BoxGeometry(1.15, 0.44, 0.52), matDarkSteel, mmX(6100), 0.68, -1.16);
addMesh(trailerGroup, new THREE.BoxGeometry(1.15, 0.44, 0.52), matDarkSteel, mmX(6100), 0.68, 1.16);

// 3-Axle Rear Suspension Bogie (X = 11.45, 12.80, 14.15 m, grounded @ Y=0)
function addTrailerAxle(xm) {
  const x3 = mmX(xm), r = 0.505;
  const axGeo = new THREE.CylinderGeometry(0.08, 0.08, 2.55, 14);
  axGeo.rotateX(Math.PI / 2);
  addMesh(trailerGroup, axGeo, matDarkSteel, x3, r, 0);
  [-1.22, -0.90, 0.90, 1.22].forEach((zOff) => {
    const tGeo = new THREE.CylinderGeometry(r, r, 0.26, 26);
    tGeo.rotateX(Math.PI / 2);
    addMesh(trailerGroup, tGeo, matTire, x3, r, zOff);
    const rimGeo = new THREE.CylinderGeometry(0.29, 0.29, 0.27, 18);
    rimGeo.rotateX(Math.PI / 2);
    addMesh(trailerGroup, rimGeo, matAlloy, x3, r, zOff);
    const hubGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.30, 12);
    hubGeo.rotateX(Math.PI / 2);
    addMesh(trailerGroup, hubGeo, matDarkSteel, x3, r, zOff);
  });
}
[11450, 12800, 14150].forEach(addTrailerAxle);

// Rear mudflaps, underride bumper & glowing LED tail lamps
[-1.08, 1.08].forEach((zOff) => {
  addMesh(trailerGroup, new THREE.BoxGeometry(0.04, 0.56, 0.66), matTire, mmX(14920), 0.38, zOff);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xcc1812, emissive: 0xff2211, emissiveIntensity: 1.5, roughness: 0.2 });
  addMesh(trailerGroup, new THREE.BoxGeometry(0.04, 0.11, 0.34), regClip(lampMat), mmX(17510), 0.68, zOff, false);
});
addMesh(trailerGroup, new THREE.BoxGeometry(0.14, 0.18, 2.74), matMaroon, mmX(17480), 0.56, 0);
addMesh(trailerGroup, new THREE.BoxGeometry(0.03, 0.14, 0.44), matGalv, mmX(17525), 0.56, 0, false);

// ==============================================================================
// BLENDER 5.3.1 SCULPTED 6x4 TRACTOR CAB (in-memory GLTFLoader.parse)
// ==============================================================================
const cabGroup = new THREE.Group();
scene.add(cabGroup);
window.__OM3D_CAB_LOADED = false;

function b64ToBuffer(b64) {
  const bin = atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}
function loadTruckCab() {
  if (!window.__HNKS_TRUCK_GLB) return;
  try {
    const gltfLoader = new THREE.GLTFLoader();
    gltfLoader.parse(b64ToBuffer(window.__HNKS_TRUCK_GLB), "", (gltf) => {
    const model = gltf.scene;
    model.position.set(mmX(0), 0, 0);
    model.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      const mn = (obj.material && obj.material.name) || "";
      if (mn === "CabPaint") {
        obj.material = new THREE.MeshPhysicalMaterial({
          color: 0x7f2022, metalness: 0.36, roughness: 0.28,
          clearcoat: 0.92, clearcoatRoughness: 0.11, envMapIntensity: 1.38
        });
      } else if (mn === "Glass" || mn === "ForeheadGlass") {
        obj.material = new THREE.MeshPhysicalMaterial({
          color: mn === "ForeheadGlass" ? 0x0b1014 : 0x0e1c21,
          metalness: 0.18, roughness: 0.04,
          clearcoat: 1.0, clearcoatRoughness: 0.02, envMapIntensity: 1.85
        });
      } else if (mn === "Chrome") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0xe4eaed, metalness: 1.0, roughness: 0.12, envMapIntensity: 1.45
        });
      } else if (mn === "MatteBlack") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x222629, metalness: 0.10, roughness: 0.62
        });
      } else if (mn === "GrilleMesh") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x1a1d20, metalness: 0.25, roughness: 0.74
        });
      } else if (mn === "DarkSteelRim") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x454a4f, metalness: 0.72, roughness: 0.42, envMapIntensity: 1.15
        });
      } else if (mn === "HubDark" || mn === "ChassisDark") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x282c30, metalness: 0.48, roughness: 0.56
        });
      } else if (mn === "TireRubber") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x232629, metalness: 0.03, roughness: 0.88
        });
      } else if (mn === "LNGShroud") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x262a2d, metalness: 0.46, roughness: 0.56
        });
      } else if (mn === "LNGSteel") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x8e9599, metalness: 0.82, roughness: 0.34, envMapIntensity: 1.25
        });
      } else if (mn === "YellowPlate") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0xc89a22, metalness: 0.12, roughness: 0.52
        });
      } else if (mn === "Headlight" || mn === "VisorLED") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0xffffff, emissive: mn === "VisorLED" ? 0xeaf4ff : 0xfff3da,
          emissiveIntensity: mn === "VisorLED" ? 1.5 : 1.9, roughness: 0.08
        });
      } else if (mn === "AmberLED") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0xf49d1a, emissive: 0xff9a0e, emissiveIntensity: 1.4, roughness: 0.18
        });
      } else if (mn === "TailLED") {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0xcc1812, emissive: 0xff2211, emissiveIntensity: 1.5, roughness: 0.2
        });
      }
      if (obj.material) regClip(obj.material);
    });
    cabGroup.add(model);
    window.__OM3D_CAB_LOADED = true;
    if (window.__OM3D_READY) renderNow();
    }, (err) => { console.error("GLTF parse error", err); });
    delete window.__HNKS_TRUCK_GLB;
  } catch (e) { console.error("Cab load failed", e); }
}
if (window.__HNKS_TRUCK_GLB) {
  loadTruckCab();
} else {
  const s = document.createElement("script");
  s.src = TRUCK_GLB_SRC;
  s.async = true;
  s.onload = loadTruckCab;
  s.onerror = (e) => console.error("Truck model script failed", e);
  document.head.appendChild(s);
}

// ==============================================================================
// ENGINEERED STEEL SUPPORT FRAMES, TIMBER SLEEPERS & LASHING STRAPS
// ==============================================================================
const framesGroup = new THREE.Group();
scene.add(framesGroup);

// Front Gooseneck Picket Portal Frame (X=250..3350, matches load_6_1.jpg!)
const fTopY = mmY(Z_BRIDGE - 70);
[-1.35, 1.35].forEach((zOff) => {
  addMesh(framesGroup, new THREE.BoxGeometry(3.10, 0.11, 0.14), matCharcoalFrame, mmX(1800), mmY(Z_HIGH + 55), zOff);
  addMesh(framesGroup, new THREE.BoxGeometry(3.10, 0.14, 0.18), matCharcoalFrame, mmX(1800), fTopY, zOff);
  for (let px = 320; px <= 3280; px += 490) {
    addMesh(framesGroup, new THREE.BoxGeometry(0.11, 0.72, 0.13), matCharcoalFrame, mmX(px), mmY(Z_HIGH + 410), zOff);
  }
});
// Top cross-beams (clear #11/#14 top by 310 mm!)
[450, 1250, 2250, 3150].forEach((tx) => {
  addMesh(framesGroup, new THREE.BoxGeometry(0.14, 0.14, 2.90), matCharcoalFrame, mmX(tx), fTopY, 0);
});
// Hardwood cushion strips on front frame top
[450, 3150].forEach((tx) => {
  addMesh(framesGroup, new THREE.BoxGeometry(0.14, 0.035, 2.86), matTimber, mmX(tx), mmY(Z_BRIDGE - 18), 0);
});

// Rear Axle Heavy Multi-Bay Red-Oxide Steel Frame (X=12350..13150, matches load_4_1.jpg!)
[12420, 13080].forEach((rx) => {
  [80, 960, 2040, 2920].forEach((ry) => {
    addMesh(framesGroup, new THREE.BoxGeometry(0.14, 1.24, 0.14), matOxide, mmX(rx), mmY(Z_LOW + 620), mmZ(ry));
  });
  addMesh(framesGroup, new THREE.BoxGeometry(0.16, 0.16, 2.96), matOxide, mmX(rx), mmY(Z_BRIDGE - 80), 0);
  addMesh(framesGroup, new THREE.BoxGeometry(0.15, 0.10, 2.96), matOxide, mmX(rx), mmY(Z_LOW + 50), 0);
});
// Longitudinal stringers & diagonal X-bracing
[80, 2920].forEach((ry) => {
  addMesh(framesGroup, new THREE.BoxGeometry(0.80, 0.14, 0.14), matOxide, mmX(12750), mmY(Z_BRIDGE - 80), mmZ(ry));
  addMesh(framesGroup, new THREE.BoxGeometry(0.80, 0.11, 0.11), matOxide, mmX(12750), mmY(Z_LOW + 520), mmZ(ry));
  const diag = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 0.08), matOxide);
  diag.position.set(mmX(12750), mmY(Z_LOW + 640), mmZ(ry));
  diag.rotation.z = 0.56;
  diag.castShadow = true; framesGroup.add(diag);
});
// Hardwood bearing timber atop rear frame
addMesh(framesGroup, new THREE.BoxGeometry(0.76, 0.035, 2.92), matTimber, mmX(12750), mmY(Z_BRIDGE - 18), 0);

// 5 Hardwood bearing sleepers between #10 and #17 (60 mm thick)
const sleepersGroup = new THREE.Group();
scene.add(sleepersGroup);
[300, 3300, 7800, 12750, 16000].forEach((sx) => {
  addMesh(sleepersGroup, new THREE.BoxGeometry(0.15, 0.06, 0.72), matTimber, mmX(sx), mmY(Z_BRIDGE + 780 + 30), mmZ(800 + 340));
});

// Taut Amber-Gold Ratchet Lashing Straps
const strapsGroup = new THREE.Group();
scene.add(strapsGroup);
function addStrap(xm, zTopMm, sideLeftMm, sideRightMm) {
  const x3 = mmX(xm);
  const yTop = mmY(zTopMm) + 0.025;
  const yDeck = mmY(xm < 3500 ? Z_HIGH : Z_LOW) - 0.08;
  const zL = mmZ(sideLeftMm), zR = mmZ(sideRightMm);
  // Top horizontal run
  addMesh(strapsGroup, new THREE.BoxGeometry(0.065, 0.018, Math.abs(zL - zR) + 0.08), matStrap, x3, yTop, (zL + zR) / 2);
  // Angled side legs down to rub-rail hooks
  [[zR, -1.49], [zL, 1.49]].forEach(([zt, zb]) => {
    const dy = yTop - yDeck, dz = zt - zb;
    const len = Math.hypot(dy, dz);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.065, len, 0.016), matStrap);
    leg.position.set(x3, (yTop + yDeck) / 2, (zt + zb) / 2);
    leg.rotation.x = Math.atan2(dz, dy);
    leg.castShadow = true;
    strapsGroup.add(leg);
    // Ratchet buckle hardware on side
    addMesh(strapsGroup, new THREE.BoxGeometry(0.11, 0.16, 0.045), matGalv, x3, yDeck + 0.36, zb + (zb > 0 ? 0.025 : -0.025));
  });
}
[1400, 5200, 8800, 11800, 14900].forEach((xm) => {
  addStrap(xm, xm <= 16770 ? 3920 : 3750, 2920, 60);
});

// Glowing 4.00 m Height Limit Laser Plane & Cross-Section Cut Frame (visible in Section mode)
const limitPlaneGroup = new THREE.Group();
limitPlaneGroup.visible = false;
scene.add(limitPlaneGroup);
const lpGeo = new THREE.PlaneGeometry(18.6, 3.6);
lpGeo.rotateX(-Math.PI / 2);
const lpMat = new THREE.MeshBasicMaterial({ color: 0xd9382a, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false });
addMesh(limitPlaneGroup, lpGeo, lpMat, 0, 4.00, 0, false);
// Red edge wireframe at 4.00 m
const lpEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(18.6, 0.008, 3.6)), new THREE.LineBasicMaterial({ color: 0xc93d2d }));
lpEdges.position.set(0, 4.00, 0);
limitPlaneGroup.add(lpEdges);

const cutFrameMesh = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(0.01, 4.25, 3.6)),
  new THREE.LineBasicMaterial({ color: 0xc93d2d })
);
cutFrameMesh.position.set(mmX(14200), 2.125, 0);
cutFrameMesh.visible = false;
scene.add(cutFrameMesh);

// ==============================================================================
// HIGH-DETAIL 19 CARGO PACKAGES (DUAL MODE: PACKED TARA <-> EQUIPMENT)
// ==============================================================================
const pkgObjects = {};   // n -> { root, packedGroup, equipGroup, hlBox, item, baseY }
const pickMeshes = [];   // raycast targets

function buildWoodenCrate(l, w, h) {
  const g = new THREE.Group();
  // Bottom pallet skids
  const skidH = 0.09;
  [-w*0.36, 0, w*0.36].forEach((zs) => {
    addMesh(g, new THREE.BoxGeometry(l*0.98, skidH, 0.08), matTimber, 0, skidH/2, zs);
  });
  // Main birch plywood box body
  const bh = h - skidH;
  const body = addMesh(g, new THREE.BoxGeometry(l, bh, w), matCrate, 0, skidH + bh/2, 0);
  // Subtle top bevelled perimeter frame battens
  const bW = 0.055;
  [-w/2+bW/2, w/2-bW/2].forEach((zs) => addMesh(g, new THREE.BoxGeometry(l+0.01, bW, bW), matTimber, 0, h - bW/2, zs));
  [-l/2+bW/2, l/2-bW/2].forEach((xs) => addMesh(g, new THREE.BoxGeometry(bW, bW, w+0.01), matTimber, xs, h - bW/2, 0));
  // 8 metallic galvanized L-corner brackets
  [-l/2, l/2].forEach((xs) => {
    [-w/2, w/2].forEach((zs) => {
      [skidH + 0.04, h - 0.04].forEach((ys) => {
        const sx = xs < 0 ? 1 : -1, sz = zs < 0 ? 1 : -1;
        addMesh(g, new THREE.BoxGeometry(0.11, 0.09, 0.11), matGalv, xs + sx*0.035, ys, zs + sz*0.035);
      });
    });
  });
  // 2 white polypropylene strapping bands with crimp buckles
  [-l*0.24, l*0.24].forEach((xs) => {
    addMesh(g, new THREE.BoxGeometry(0.024, bh + 0.014, w + 0.016), matPolyStrap, xs, skidH + bh/2, 0);
    addMesh(g, new THREE.BoxGeometry(0.042, 0.018, 0.06), matGalv, xs, h + 0.008, 0);
  });
  return g;
}

function buildWrappedTarpaulin(l, w, h, isTrolley = false) {
  const g = new THREE.Group();
  if (isTrolley) {
    // Stepped trapezoidal tarpaulin silhouette matching real photo p04_packed.jpg & load_4_1.jpg!
    addMesh(g, new THREE.BoxGeometry(l, 0.14, w), matOrange, 0, 0.07, 0);
    const geo1 = new THREE.BoxGeometry(l*0.97, h*0.44, w*0.96, 8, 3, 8);
    rippleGeom(geo1, 0.022, 11);
    addMesh(g, geo1, makeScaledTarpMaterials(l*0.97, w*0.96, h*0.44), 0, 0.14 + h*0.22, 0);
    const geo2 = new THREE.BoxGeometry(l*0.64, h*0.40, w*0.68, 8, 4, 8);
    rippleGeom(geo2, 0.028, 29);
    addMesh(g, geo2, makeScaledTarpMaterials(l*0.64, w*0.68, h*0.40), 0, 0.14 + h*0.60, 0);
  } else {
    const segX = Math.max(4, Math.min(20, Math.round(l * 1.4)));
    const segZ = Math.max(3, Math.min(8, Math.round(w * 3)));
    const geo = new THREE.BoxGeometry(l, h, w, segX, 3, segZ);
    rippleGeom(geo, Math.min(0.024, w * 0.032), Math.round(l * 10 + w * 7));
    addMesh(g, geo, makeScaledTarpMaterials(l, w, h), 0, h/2, 0);
    // White binding straps around long bundles
    const cnt = Math.max(2, Math.min(7, Math.floor(l / 2.4)));
    for (let i = 1; i <= cnt; i++) {
      const xs = -l/2 + (l * i) / (cnt + 1);
      addMesh(g, new THREE.BoxGeometry(0.032, h + 0.022, w + 0.022), matPolyStrap, xs, h/2, 0);
    }
  }
  return g;
}

function rippleGeom(geo, amp, seed) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = Math.sin(x * 3.1 + seed) * Math.cos(z * 5.2 - seed * 0.5) * amp
            + Math.sin(x * 7.4 + y * 4.1) * amp * 0.35;
    pos.setY(i, y + n * 0.65);
    pos.setZ(i, z + n * 0.35);
  }
  geo.computeVertexNormals();
}

function buildMainGirderEquip(n, l, w, h) {
  const g = new THREE.Group();
  const isBox = (n === 1 || n === 2);
  const webT = isBox ? w * 0.84 : w * 0.34;
  // Center girder web / box beam (world-scaled enamel painted steel — ZERO stretching!)
  addMesh(g, new THREE.BoxGeometry(l - 0.14, h * 0.82, webT), getOrangeSteelMats(l - 0.14, webT, h * 0.82), 0, h * 0.50, 0);
  // Top & bottom flanges
  addMesh(g, new THREE.BoxGeometry(l - 0.06, h * 0.10, w * 0.96), getOrangeSteelMats(l - 0.06, w * 0.96, h * 0.10), 0, h * 0.92, 0);
  addMesh(g, new THREE.BoxGeometry(l - 0.06, h * 0.09, w * 0.96), getOrangeSteelMats(l - 0.06, w * 0.96, h * 0.09), 0, h * 0.06, 0);
  // Top steel crane rail bar on 20/5t box girders
  if (isBox) {
    addMesh(g, new THREE.BoxGeometry(l - 0.10, 0.06, 0.08), matDarkSteel, 0, h * 0.99, 0);
  }
  // Vertical stiffener ribs
  const ribs = Math.max(4, Math.floor(l / 2.2));
  for (let i = 1; i < ribs; i++) {
    const rx = -l/2 + (l * i) / ribs;
    addMesh(g, new THREE.BoxGeometry(0.05, h * 0.82, w * 0.92), matOrange, rx, h * 0.50, 0);
  }
  // Machined shot-blasted gray bolted steel end plates + dark bolt heads
  [-l/2 + 0.03, l/2 - 0.03].forEach((ex) => {
    const sx = ex < 0 ? -1 : 1;
    addMesh(g, new THREE.BoxGeometry(0.06, h * 0.90, w * 0.98), matEndPlate, ex, h * 0.48, 0);
    [-w*0.36, w*0.36].forEach((bz) => {
      [h*0.18, h*0.48, h*0.78].forEach((by) => {
        addMesh(g, new THREE.BoxGeometry(0.025, 0.036, 0.036), matDarkSteel, ex + sx*0.035, by, bz);
      });
    });
  });
  return g;
}

function buildEndCarriageEquip(l, w, h) {
  const g = new THREE.Group();
  const cw = w * 0.42;
  [-w*0.27, w*0.27].forEach((zs) => {
    addMesh(g, new THREE.BoxGeometry(l, h*0.64, cw), matOrange, 0, h*0.36, zs);
    // Flanged steel travel wheels protruding at ends
    [-l*0.42, l*0.42].forEach((wx) => {
      const wg = new THREE.CylinderGeometry(0.11, 0.11, cw*0.85, 16); wg.rotateX(Math.PI/2);
      addMesh(g, wg, matDarkSteel, wx, 0.12, zs);
    });
    // Blue travel drive motor on top
    addMesh(g, new THREE.CylinderGeometry(0.09, 0.09, 0.24, 14), matBlueMotor, 0.28, h*0.80, zs);
    addMesh(g, new THREE.BoxGeometry(0.14, 0.18, 0.14), matEndPlate, 0.12, h*0.76, zs);
  });
  return g;
}

function buildTrolleyEquip(l, w, h) {
  const g = new THREE.Group();
  // Heavy welded orange chassis frame
  addMesh(g, new THREE.BoxGeometry(l*0.98, 0.18, w*0.96), matOrange, 0, 0.22, 0);
  // 4 flanged travel wheels
  [-l*0.38, l*0.38].forEach((wx) => [-w*0.45, w*0.45].forEach((wz) => {
    const wg = new THREE.CylinderGeometry(0.16, 0.16, 0.12, 18); wg.rotateX(Math.PI/2);
    addMesh(g, wg, matDarkSteel, wx, 0.16, wz);
  }));
  // Twin grooved hoist drums
  const dg1 = new THREE.CylinderGeometry(0.28, 0.28, 1.05, 22); dg1.rotateZ(Math.PI/2);
  addMesh(g, dg1, matDarkSteel, -0.25, 0.72, -0.35);
  addMesh(g, new THREE.BoxGeometry(0.95, 0.62, 0.62), matTealMotor, -0.25, 0.62, 0.42);
  // Secondary 5t hoist motor
  const dg2 = new THREE.CylinderGeometry(0.20, 0.20, 0.76, 18); dg2.rotateZ(Math.PI/2);
  addMesh(g, dg2, matTealMotor, 0.62, 0.62, -0.38);
  // Electrical cabinet
  addMesh(g, new THREE.BoxGeometry(0.72, 0.68, 0.48), matGalv, 0.78, 0.65, 0.48);
  // Gearbox housing
  addMesh(g, new THREE.BoxGeometry(0.45, 0.56, 0.34), matEndPlate, -0.92, 0.62, -0.18);
  return g;
}

function buildHoistUnitEquip(l, w, h) {
  const g = new THREE.Group();
  // Wire-rope drum + dark teal motor housing
  const dg = new THREE.CylinderGeometry(Math.min(w, h)*0.30, Math.min(w, h)*0.30, l*0.62, 20);
  dg.rotateZ(Math.PI/2);
  addMesh(g, dg, matTealMotor, -l*0.08, h*0.42, 0);
  const mg = new THREE.CylinderGeometry(Math.min(w, h)*0.22, Math.min(w, h)*0.22, l*0.26, 16);
  mg.rotateZ(Math.PI/2);
  addMesh(g, mg, matBlueMotor, l*0.28, h*0.42, 0);
  addMesh(g, new THREE.BoxGeometry(l*0.22, h*0.36, w*0.34), matEndPlate, -l*0.10, h*0.80, 0);
  return g;
}

function buildPlatformEquip(l, w, h) {
  const g = new THREE.Group();
  addMesh(g, new THREE.BoxGeometry(l*0.92, 0.08, w*0.96), matOrange, 0, 0.08, 0);
  [-l*0.42, l*0.42].forEach((px) => {
    addMesh(g, new THREE.BoxGeometry(0.05, h*0.92, 0.05), matOrange, px, h*0.48, -w*0.44);
    addMesh(g, new THREE.BoxGeometry(0.05, h*0.92, 0.05), matOrange, px, h*0.48, w*0.44);
  });
  addMesh(g, new THREE.BoxGeometry(l*0.90, 0.05, 0.05), matOrange, 0, h*0.94, -w*0.44);
  addMesh(g, new THREE.BoxGeometry(l*0.90, 0.05, 0.05), matOrange, 0, h*0.52, -w*0.44);
  addMesh(g, new THREE.BoxGeometry(l*0.90, 0.05, 0.05), matOrange, 0, h*0.94, w*0.44);
  return g;
}

// Create all 19 packages
for (const item of DB.items) {
  const meta = partMeta(item.n);
  const l = item.l / 1000, w = item.w / 1000, h = item.h / 1000;
  const cx = mmX(item.x + item.l / 2);
  const cy = mmY(item.z);
  const cz = mmZ(item.y + item.w / 2);

  const root = new THREE.Group();
  root.position.set(cx, cy, cz);
  scene.add(root);

  // Packed Tara representation
  let packedGroup;
  if (meta.pack === "case") {
    packedGroup = buildWoodenCrate(l, w, h);
  } else if (meta.pack === "nude") {
    // #2 main girder ships bare steel even in real photo!
    packedGroup = buildMainGirderEquip(item.n, l, w, h);
  } else {
    packedGroup = buildWrappedTarpaulin(l, w, h, item.n === 4);
  }
  root.add(packedGroup);

function buildHoistAndElecEquip(l, w, h, isHeavy = false) {
  const g = new THREE.Group();
  // Low pallet base
  addMesh(g, new THREE.BoxGeometry(l*0.92, 0.08, w*0.92), matTimber, 0, 0.04, 0);
  if (isHeavy) {
    // Heavy crane-orange hook block + steel electrical cabinet + cable drum
    addMesh(g, new THREE.BoxGeometry(l*0.42, h*0.58, w*0.48), matOrange, -l*0.20, 0.08 + h*0.29, -w*0.14);
    addMesh(g, new THREE.CylinderGeometry(0.18, 0.18, w*0.36, 18), matDarkSteel, -l*0.20, 0.08 + h*0.34, w*0.24);
    addMesh(g, new THREE.BoxGeometry(l*0.34, h*0.72, w*0.46), matElecCab, l*0.22, 0.08 + h*0.36, 0);
  } else {
    // Glossy green wire-rope hoist + powder-coated steel electrical control cabinet
    const dg = new THREE.CylinderGeometry(Math.min(w, h)*0.22, Math.min(w, h)*0.22, l*0.56, 20);
    dg.rotateZ(Math.PI/2);
    addMesh(g, dg, matTealMotor, -l*0.12, 0.08 + h*0.32, -w*0.18);
    const mg = new THREE.CylinderGeometry(Math.min(w, h)*0.16, Math.min(w, h)*0.16, l*0.22, 16);
    mg.rotateZ(Math.PI/2);
    addMesh(g, mg, matBlueMotor, l*0.20, 0.08 + h*0.32, -w*0.18);
    addMesh(g, new THREE.BoxGeometry(l*0.38, h*0.58, w*0.36), matElecCab, l*0.14, 0.08 + h*0.29, w*0.22);
    addMesh(g, new THREE.BoxGeometry(l*0.28, h*0.28, w*0.26), matOrange, -l*0.22, 0.08 + h*0.14, w*0.24);
  }
  return g;
}

  // Unwrapped / Equipment representation (pure painted metal machinery!)
  let equipGroup;
  if ([1, 2, 7, 10, 13, 17].includes(item.n)) {
    equipGroup = buildMainGirderEquip(item.n, l, w, h);
  } else if ([3, 8, 11, 14, 18].includes(item.n)) {
    equipGroup = buildEndCarriageEquip(l, w, h);
  } else if (item.n === 4) {
    equipGroup = buildTrolleyEquip(l, w, h);
  } else if (item.n === 5) {
    equipGroup = buildPlatformEquip(l, w, h);
  } else if (item.n === 16) {
    equipGroup = buildHoistUnitEquip(l, w, h);
  } else {
    equipGroup = buildHoistAndElecEquip(l, w, h, item.n === 6);
  }
  equipGroup.visible = false;
  root.add(equipGroup);

  // Selection / hover gold rim overlay box
  const hlGeo = new THREE.BoxGeometry(l + 0.06, h + 0.06, w + 0.06);
  const hlBox = new THREE.Mesh(hlGeo, regClip(matHighlight.clone()));
  hlBox.position.set(0, h / 2, 0);
  hlBox.visible = false;
  root.add(hlBox);

  const hlEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(hlGeo),
    regClip(new THREE.LineBasicMaterial({ color: 0xd9ac69 }))
  );
  hlBox.add(hlEdges);

  // Invisible hit collider for reliable crisp raycasting
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(l, h, w),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, h / 2, 0);
  hitMesh.userData.pkgId = item.n;
  root.add(hitMesh);
  pickMeshes.push(hitMesh);

  pkgObjects[item.n] = { root, packedGroup, equipGroup, hlBox, item, baseY: cy };
}

// ==============================================================================
// 2D PROJECTED LABELS & DIMENSION LINES
// ==============================================================================
const labelsLayer = $("#labelsLayer");
const labelEls = {};
for (const item of DB.items) {
  const el = document.createElement("button");
  el.className = "lbl3d";
  el.textContent = "#" + String(item.n).padStart(2, "0");
  el.addEventListener("click", (e) => { e.stopPropagation(); selectPkg(item.n, false); });
  el.addEventListener("mouseenter", () => { hoveredId = item.n; updateHighlights(); });
  el.addEventListener("mouseleave", () => { hoveredId = null; updateHighlights(); });
  labelsLayer.appendChild(el);
  labelEls[item.n] = el;
}

const dimTags = [
  { id: "dimL", text: "17 500 mm", pos: new THREE.Vector3(0, 0.16, -2.25), lim: false },
  { id: "dimW", text: "3 000 mm", pos: new THREE.Vector3(9.45, 0.90, 0), lim: false },
  { id: "dimH", text: "3 920 mm", pos: new THREE.Vector3(-8.2, 3.98, 0.7), lim: false },
  { id: "dimLim", text: "4 000 mm LIMIT", pos: new THREE.Vector3(6.6, 4.18, -1.55), lim: true },
];
const dimTagEls = dimTags.map((d) => {
  const el = document.createElement("div");
  el.className = "dimTag" + (d.lim ? " lim" : "");
  el.textContent = d.text;
  labelsLayer.appendChild(el);
  return { ...d, el };
});

// Subtle 3D dimension guide lines
const dimsGroup = new THREE.Group();
scene.add(dimsGroup);
const dimLineMat = new THREE.LineBasicMaterial({ color: 0x11282f, transparent: true, opacity: 0.45 });
const limLineMat = new THREE.LineBasicMaterial({ color: 0xc93d2d, transparent: true, opacity: 0.65 });
function addLine(p1, p2, mat = dimLineMat) {
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...p1), new THREE.Vector3(...p2)]);
  dimsGroup.add(new THREE.Line(geo, mat));
}
addLine([mmX(0), 0.04, -2.15], [mmX(17500), 0.04, -2.15]);
addLine([mmX(0), 0.04, -1.75], [mmX(0), 0.04, -2.30]);
addLine([mmX(17500), 0.04, -1.75], [mmX(17500), 0.04, -2.30]);
addLine([mmX(18200), 1.05, -1.5], [mmX(18200), 1.05, 1.5]);
// 4.00 m height clearance corner ticks
addLine([mmX(100), 4.00, 1.65], [mmX(17400), 4.00, 1.65], limLineMat);
addLine([mmX(100), 4.00, -1.65], [mmX(17400), 4.00, -1.65], limLineMat);

// ==============================================================================
// CUSTOM DAMPED SPHERICAL ORBIT / PAN / ZOOM CONTROLLER
// ==============================================================================
const camState = {
  theta: -2.32, phi: 1.20, radius: 25.5,
  target: new THREE.Vector3(-0.5, 1.85, 0),
  tTheta: -2.32, tPhi: 1.20, tRadius: 25.5,
  tTarget: new THREE.Vector3(-0.5, 1.85, 0),
};
function applyPreset(name, instant = false) {
  cutActive = (name === "cut");
  $("#cutCtrl").hidden = !cutActive;
  $$("#camBar button").forEach((b) => b.classList.toggle("on", b.dataset.cam === name));
  const aspectBoost = camera.aspect < 1.1 ? (1.18 / Math.max(0.58, camera.aspect)) : 1.0;

  if (name === "iso") {
    camState.tTheta = -2.32; camState.tPhi = 1.20; camState.tRadius = 25.5 * aspectBoost;
    camState.tTarget.set(-0.5, 1.85, 0);
  } else if (name === "top") {
    camState.tTheta = 0.0; camState.tPhi = 0.06; camState.tRadius = 28.0 * aspectBoost;
    camState.tTarget.set(-0.4, 1.5, 0);
  } else if (name === "side") {
    camState.tTheta = Math.PI; camState.tPhi = 1.48; camState.tRadius = 26.5 * aspectBoost;
    camState.tTarget.set(-0.4, 1.95, 0);
  } else if (name === "rear") {
    camState.tTheta = Math.PI / 2 - 0.14; camState.tPhi = 1.32; camState.tRadius = 11.5 * aspectBoost;
    camState.tTarget.set(5.4, 2.05, 0);
  } else if (name === "cut") {
    camState.tTheta = Math.PI / 2 - 0.04; camState.tPhi = 1.40; camState.tRadius = 9.2 * aspectBoost;
    camState.tTarget.set(mmX(cutStationX * 1000) - 0.4, 2.15, 0);
  }
  updateClipping();
  updateHighlights();
  if (instant) {
    camState.theta = camState.tTheta;
    camState.phi = camState.tPhi;
    camState.radius = camState.tRadius;
    camState.target.copy(camState.tTarget);
  }
  updateSpreadTag();
  renderNow();
}

function updateCamera() {
  const sinPhi = Math.sin(camState.phi);
  camera.position.set(
    camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta),
    Math.max(0.28, camState.target.y + camState.radius * Math.cos(camState.phi)),
    camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta)
  );
  camera.lookAt(camState.target);
}

// Mouse / Touch Interaction
let dragging = false, panMode = false, moved = false, lastX = 0, lastY = 0;
let pinchDist = 0;
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

function hitTest(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const visMeshes = pickMeshes.filter((m) => m.parent.visible);
  const hits = raycaster.intersectObjects(visMeshes, false);
  return hits.length ? hits[0].object.userData.pkgId : null;
}

canvas.addEventListener("pointerdown", (e) => {
  dragging = true; moved = false;
  panMode = (e.button === 2 || e.shiftKey || e.button === 1);
  lastX = e.clientX; lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (dragging) {
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    if (Math.hypot(dx, dy) > 2) moved = true;
    if (panMode) {
      const sc = camState.radius * 0.0012;
      const right = new THREE.Vector3().crossVectors(camera.getWorldDirection(new THREE.Vector3()), camera.up).normalize();
      const up = new THREE.Vector3(0, 1, 0);
      camState.tTarget.addScaledVector(right, -dx * sc);
      camState.tTarget.addScaledVector(up, dy * sc);
    } else {
      camState.tTheta -= dx * 0.0068;
      camState.tPhi = Math.max(0.05, Math.min(1.52, camState.tPhi - dy * 0.0062));
    }
    return;
  }
  const hid = hitTest(e.clientX, e.clientY);
  if (hid !== hoveredId) {
    hoveredId = hid;
    updateHighlights();
  }
  const tip = $("#tip");
  if (hid) {
    const it = getItem(hid);
    const rect = stage.getBoundingClientRect();
    tip.hidden = false;
    tip.style.left = Math.min(rect.width - 265, Math.max(12, e.clientX - rect.left + 14)) + "px";
    tip.style.top = Math.min(rect.height - 80, Math.max(12, e.clientY - rect.top + 14)) + "px";
    tip.innerHTML = `<b>#${String(hid).padStart(2,"0")} · ${NAMES[hid][langIdx()]}</b><br><small>${it.l}×${it.w}×${it.h} mm · ${fmtKg(it.kg)}</small>`;
    canvas.style.cursor = "pointer";
  } else {
    tip.hidden = true;
    canvas.style.cursor = dragging ? "grabbing" : "grab";
  }
});
canvas.addEventListener("pointerup", (e) => {
  if (!moved) {
    const cid = hitTest(e.clientX, e.clientY);
    if (cid) selectPkg(cid, false);
  }
  dragging = false;
});
canvas.addEventListener("pointerleave", () => { $("#tip").hidden = true; });
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener("wheel", (e) => {
  e.preventDefault();
  camState.tRadius = Math.max(4.5, Math.min(48, camState.tRadius * (e.deltaY > 0 ? 1.1 : 0.91)));
}, { passive: false });

canvas.addEventListener("touchstart", (e) => {
  if (e.touches.length === 2) {
    pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  }
}, { passive: true });
canvas.addEventListener("touchmove", (e) => {
  if (e.touches.length === 2) {
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    if (pinchDist > 0) camState.tRadius = Math.max(4.5, Math.min(48, camState.tRadius * (pinchDist / d)));
    pinchDist = d;
  }
}, { passive: true });

// ==============================================================================
// VISIBILITY, MODES, HIGHLIGHTS & ANIMATION LOOP
// ==============================================================================
function updateVisibility() {
  cabGroup.visible = showCab;
  framesGroup.visible = showFrames;
  strapsGroup.visible = showStraps;
  dimsGroup.visible = showDims;
  sleepersGroup.visible = showFrames || activeLevel === "all" || activeLevel === "3";

  for (const item of DB.items) {
    const o = pkgObjects[item.n];
    let vis = (activeLevel === "all" || String(item.tier) === activeLevel);
    if (isolatedId !== null) vis = (item.n === isolatedId);
    o.root.visible = vis;
    o.packedGroup.visible = (viewMode === "packed");
    o.equipGroup.visible = (viewMode === "equip");
  }
  updateHighlights();
}

function updateHighlights() {
  for (const item of DB.items) {
    const o = pkgObjects[item.n];
    const isSel = (item.n === selectedId);
    const isHov = (item.n === hoveredId);
    o.hlBox.visible = !cutActive && (isSel || isHov) && o.root.visible;
    if (o.hlBox.visible) {
      o.hlBox.material.opacity = isSel ? 0.24 : 0.14;
      o.hlBox.material.color.set(isSel ? "#d9ac69" : "#ffffff");
    }
    const le = labelEls[item.n];
    le.classList.toggle("on", isSel || isHov);
    le.classList.toggle("dim", selectedId !== null && !isSel);
  }
}

const GIRDER_LBL_FRAC = { 7: 0.30, 10: 0.42, 2: 0.55, 1: 0.68, 17: 0.48 };
const tmpV = new THREE.Vector3();
function updateLabels() {
  const rect = stage.getBoundingClientRect();
  const w = rect.width, h = rect.height;
  const cutXmm = cutStationX * 1000;
  for (const item of DB.items) {
    const o = pkgObjects[item.n];
    const el = labelEls[item.n];
    if (!showLabels || !o.root.visible) { el.hidden = true; continue; }
    if (cutActive && !(item.x <= cutXmm && item.x + item.l >= cutXmm)) {
      el.hidden = true;
      continue;
    }
    const frac = (!cutActive && GIRDER_LBL_FRAC[item.n] !== undefined) ? GIRDER_LBL_FRAC[item.n] : 0.5;
    const lx = cutActive ? mmX(cutXmm) : mmX(item.x + item.l * frac);
    tmpV.set(lx, o.root.position.y + item.h / 1000 + 0.08, o.root.position.z);
    tmpV.project(camera);
    if (tmpV.z > 1 || tmpV.z < -1) { el.hidden = true; continue; }
    const sx = (tmpV.x * 0.5 + 0.5) * w;
    const sy = (-tmpV.y * 0.5 + 0.5) * h;
    if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) { el.hidden = true; continue; }
    el.hidden = false;
    el.style.left = sx + "px";
    el.style.top = sy + "px";
  }
  for (const dt of dimTagEls) {
    if (!showDims) { dt.el.hidden = true; continue; }
    if (dt.id === "dimLim") dt.el.textContent = T("dimLimit");
    tmpV.copy(dt.pos).project(camera);
    if (tmpV.z > 1 || tmpV.z < -1) { dt.el.hidden = true; continue; }
    dt.el.hidden = false;
    dt.el.style.left = ((tmpV.x * 0.5 + 0.5) * w) + "px";
    dt.el.style.top = ((-tmpV.y * 0.5 + 0.5) * h) + "px";
  }
}

function updateSpreadTag() {
  const tag = $("#spreadTag");
  if (cutActive) {
    tag.hidden = false;
    tag.textContent = T("cutBanner") + cutStationX.toFixed(1) + " m";
  } else if (spreadPct > 0) {
    tag.hidden = false;
    tag.textContent = T("spreadBanner") + spreadPct + "%";
  } else {
    tag.hidden = true;
  }
}

function renderNow() {
  updateCamera();
  renderer.render(scene, camera);
  updateLabels();
}

function resize() {
  const rect = stage.getBoundingClientRect();
  const w = Math.max(100, Math.round(rect.width));
  const h = Math.max(100, Math.round(rect.height));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderNow();
}
new ResizeObserver(resize).observe(stage);

function animate() {
  requestAnimationFrame(animate);
  const k = 0.16;
  camState.theta += (camState.tTheta - camState.theta) * k;
  camState.phi += (camState.tPhi - camState.phi) * k;
  camState.radius += (camState.tRadius - camState.radius) * k;
  camState.target.lerp(camState.tTarget, k);

  spreadCur += (spreadPct - spreadCur) * 0.14;
  const f = spreadCur / 100;
  for (const item of DB.items) {
    const o = pkgObjects[item.n];
    const lift = item.tier === 2 ? f * 1.9 : item.tier === 3 ? f * 3.8 : 0;
    o.root.position.y = o.baseY + lift;
  }
  sleepersGroup.position.y = f * 2.85;
  strapsGroup.visible = showStraps && spreadCur < 2;

  renderNow();
}

// ==============================================================================
// RIGHT RAIL: MANIFEST WITH REAL THUMBNAILS + PHOTO-RICH DETAIL CARD
// ==============================================================================
function renderManifest() {
  const box = $("#manifest");
  const list = DB.items.slice().sort((a, b) => a.n - b.n);
  box.innerHTML = list.map((it) => {
    const m = partMeta(it.n);
    const cl = CLASSES[m.cls];
    const vis = (activeLevel === "all" || String(it.tier) === activeLevel);
    if (!vis) return "";
    const thumb = pkgImg(it.n, "p");
    return `<button class="mrow${selectedId===it.n?" on":""}" data-n="${it.n}" style="--c:${cl.color}">
      <span class="thumb"><img src="${thumb}" alt="#${it.n}" loading="lazy" decoding="async"></span>
      <span class="num">#${String(it.n).padStart(2,"0")}<i></i></span>
      <span><div class="nm">${NAMES[it.n][langIdx()]}</div><div class="dim">${it.l}×${it.w}×${it.h} mm · T${it.tier}</div></span>
      <span class="wt">${fmtKg(it.kg)}<small>${m.pack==="case"?T("badgeCrate"):m.pack==="nude"?T("badgeBare"):T("badgeTarp")}</small></span>
    </button>`;
  }).join("");
  $$("#manifest .mrow").forEach((btn) => {
    btn.addEventListener("click", () => selectPkg(Number(btn.dataset.n), true));
  });
}

function getPkgNote(n) {
  if ([1,2,7,10,13,17].includes(n)) return T("noteGird");
  if ([6,9,12,15,16,19].includes(n)) return T("noteCase");
  if (n === 4) return T("noteTrolley");
  if (n === 5) return T("notePlat");
  return T("noteDef");
}

function renderDetail() {
  const det = $("#detail");
  const man = $("#manifest");
  if (selectedId === null) {
    det.hidden = true;
    man.hidden = false;
    $("#asideTitle").textContent = T("manifestTitle");
    renderManifest();
    return;
  }
  const it = getItem(selectedId);
  const m = partMeta(selectedId);
  const cl = CLASSES[m.cls];
  const tierTxt = it.tier === 1 ? T("tDeck") : it.tier === 2 ? T("tMid") : T("tTop");
  const packTxt = m.pack === "case" ? T("pCase") : m.pack === "nude" ? T("pNude") : T("pBundle");
  const srcP = pkgImg(selectedId, "p");
  const srcB = pkgImg(selectedId, "b");
  const prevN = selectedId === 1 ? 19 : selectedId - 1;
  const nextN = selectedId === 19 ? 1 : selectedId + 1;

  man.hidden = true;
  det.hidden = false;
  $("#asideTitle").textContent = m.mark + " · " + tierTxt;

  det.innerHTML = `
    <div class="detTop">
      <div>
        <span class="detBadge"><i></i>${m.mark}</span>
        <div class="detTitle">${NAMES[selectedId][langIdx()]}</div>
        <div class="detSub">${cl[lang]}</div>
      </div>
      <button class="closeDet" id="btnCloseDet" aria-label="Close">✕</button>
    </div>

    <div class="photoGrid">
      <button class="photoCard" data-lb="p">
        <div class="phWrap"><img src="${srcP}" alt="Packed" decoding="async"><span class="phZoom">⤢</span></div>
        <div class="phCap">${T("phPacked")} <span>${T("zoomHint")}</span></div>
      </button>
      <button class="photoCard" data-lb="b">
        <div class="phWrap"><img src="${srcB}" alt="Equipment" decoding="async"><span class="phZoom">⤢</span></div>
        <div class="phCap">${T("phBefore")} <span>${T("zoomHint")}</span></div>
      </button>
    </div>

    <table class="specTbl">
      <tr><td>${T("spPack")}</td><td>${packTxt}</td></tr>
      <tr><td>${T("spDim")}</td><td>${it.l} × ${it.w} × ${it.h} mm</td></tr>
      <tr><td>${T("spGross")}</td><td>${fmtKg(it.kg)} / ${fmtKg(m.net)}</td></tr>
      <tr><td>${T("spPos")}</td><td>${it.x}, ${it.y}, ${it.z} mm</td></tr>
      <tr><td>${T("spTop")}</td><td>${it.z + it.h} mm</td></tr>
      <tr><td>${T("spTurn")}</td><td>${it.turn === "yaw" ? T("turnYaw") : T("turnStd")}</td></tr>
    </table>

    <div class="detNote">${getPkgNote(selectedId)}</div>

    <div class="detBtns">
      <button class="pri" id="btnFocus">${T("locBtn")}</button>
      <button id="btnIsolate">${isolatedId === selectedId ? T("isoOff") : T("isoBtn")}</button>
    </div>

    <div class="detNav">
      <button id="btnPrevPkg">‹ #${String(prevN).padStart(2,"0")}</button>
      <button id="btnBackList">${T("backList")}</button>
      <button id="btnNextPkg">#${String(nextN).padStart(2,"0")} ›</button>
    </div>
  `;

  $("#btnCloseDet").onclick = () => { selectedId = null; isolatedId = null; updateVisibility(); renderDetail(); };
  $("#btnBackList").onclick = () => { selectedId = null; isolatedId = null; updateVisibility(); renderDetail(); };
  $("#btnPrevPkg").onclick = () => selectPkg(prevN, true);
  $("#btnNextPkg").onclick = () => selectPkg(nextN, true);
  $("#btnFocus").onclick = () => focusPkg(selectedId);
  $("#btnIsolate").onclick = () => {
    isolatedId = (isolatedId === selectedId) ? null : selectedId;
    updateVisibility();
    renderDetail();
  };
  $$("#detail .photoCard").forEach((card) => {
    card.onclick = () => openLightbox("pkg", selectedId, card.dataset.lb);
  });
}

function focusPkg(n) {
  const o = pkgObjects[n];
  if (!o) return;
  const it = o.item;
  cutActive = false; $("#cutCtrl").hidden = true; updateClipping();
  camState.tTarget.set(o.root.position.x, o.root.position.y + it.h / 2000, o.root.position.z);
  const span = Math.max(it.l, it.w, it.h) / 1000;
  camState.tRadius = Math.max(5.5, Math.min(20, span * 1.45 + 3.8));
  camState.tTheta = -0.68;
  camState.tPhi = 1.15;
}

function selectPkg(n, doFocus = false) {
  selectedId = n;
  updateVisibility();
  renderDetail();
  if (doFocus) focusPkg(n);
}

// ==============================================================================
// FULL-SCREEN LIGHTBOX GALLERY (PACKAGES + REAL DISPATCH PHOTOS)
// ==============================================================================
function openLightbox(kind, id, mode = "p") {
  lbState = { kind, id, mode };
  $("#lightbox").hidden = false;
  renderLightbox();
}
function closeLightbox() {
  lbState = null;
  $("#lightbox").hidden = true;
}
function renderLightbox() {
  if (!lbState) return;
  const { kind, id, mode } = lbState;
  const isD = (kind === "dispatch");
  $("#lbModeP").hidden = isD;
  $("#lbModeB").hidden = isD;

  if (isD) {
    const idx = PHOTOS.dispatch.findIndex((d) => d.id === id);
    const cur = PHOTOS.dispatch[idx >= 0 ? idx : 0];
    $("#lbTag").textContent = "LIVE · " + (idx + 1) + "/" + PHOTOS.dispatch.length;
    $("#lbTitle").textContent = T("dispatchTitle");
    $("#lbSub").textContent = "17.5 m Step-Deck · 19 Pkgs";
    $("#lbImg").src = MEDIA_BASE + cur.id + ".webp";
    $("#lbCap").textContent = DISPATCH_CAPS[cur.key][lang];
    $("#lbDots").innerHTML = PHOTOS.dispatch.map((d, i) =>
      `<button class="lbDot${d.id===cur.id?" on":""}" data-did="${d.id}">${i+1}</button>`
    ).join("");
    $$("#lbDots .lbDot").forEach((b) => b.onclick = () => { lbState.id = b.dataset.did; renderLightbox(); });
  } else {
    const it = getItem(id);
    const m = partMeta(id);
    $("#lbTag").textContent = m.mark;
    $("#lbTitle").textContent = NAMES[id][langIdx()];
    $("#lbSub").textContent = `${it.l}×${it.w}×${it.h} mm · ${fmtKg(it.kg)}`;
    $("#lbImg").src = pkgImg(id, mode);
    $("#lbModeP").classList.toggle("on", mode === "p");
    $("#lbModeB").classList.toggle("on", mode === "b");
    $("#lbCap").textContent = (mode === "p" ? T("phPacked") : T("phBefore")) + " — " + getPkgNote(id);
    $("#lbDots").innerHTML = `<button class="lbDot${mode==="p"?" on":""}" data-m="p">${T("phPacked")}</button><button class="lbDot${mode==="b"?" on":""}" data-m="b">${T("phBefore")}</button>`;
    $$("#lbDots .lbDot").forEach((b) => b.onclick = () => { lbState.mode = b.dataset.m; renderLightbox(); });
  }
}
function lbStep(dir) {
  if (!lbState) return;
  if (lbState.kind === "dispatch") {
    const arr = PHOTOS.dispatch;
    const i = arr.findIndex((d) => d.id === lbState.id);
    lbState.id = arr[(i + dir + arr.length) % arr.length].id;
  } else {
    lbState.id = ((lbState.id - 1 + dir + 19) % 19) + 1;
    selectPkg(lbState.id, false);
  }
  renderLightbox();
}
$("#lbClose").onclick = closeLightbox;
$("#lbPrev").onclick = () => lbStep(-1);
$("#lbNext").onclick = () => lbStep(1);
$("#lbModeP").onclick = () => { if (lbState) { lbState.mode = "p"; renderLightbox(); } };
$("#lbModeB").onclick = () => { if (lbState) { lbState.mode = "b"; renderLightbox(); } };
$("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
window.addEventListener("keydown", (e) => {
  if (!lbState) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") lbStep(-1);
  else if (e.key === "ArrowRight") lbStep(1);
});

// ==============================================================================
// UI WIRING & LANGUAGE SWITCHER
// ==============================================================================
function applyLang(l) {
  lang = l;
  const dir = (l === "ar") ? "rtl" : "ltr";
  const root = $("#main"), lb = $("#lightbox");
  if (root) { root.lang = l === "zh" ? "zh-CN" : l; root.dir = dir; }
  if (lb) { lb.lang = l === "zh" ? "zh-CN" : l; lb.dir = dir; }
  $$(".model-langs button").forEach((b) => b.classList.toggle("on", b.dataset.lang === l));
  $$("[data-t]").forEach((el) => {
    const k = el.dataset.t;
    if (el.querySelector(".sw")) {
      const sw = el.querySelector(".sw").outerHTML;
      el.innerHTML = sw + T(k);
    } else {
      el.textContent = T(k);
    }
  });
  $$("[data-t-html]").forEach((el) => { el.innerHTML = T(el.dataset.tHtml); });
  updateSpreadTag();
  updateLabels();
  renderDetail();
  if (lbState) renderLightbox();
}

$$(".model-langs button").forEach((b) => b.onclick = () => applyLang(b.dataset.lang));
$$("#camBar button").forEach((b) => b.onclick = () => applyPreset(b.dataset.cam));
$$("#modeBar button").forEach((b) => b.onclick = () => {
  viewMode = b.dataset.mode;
  $$("#modeBar button").forEach((x) => x.classList.toggle("on", x.dataset.mode === viewMode));
  updateVisibility();
});
$$("#layerButtons button").forEach((b) => b.onclick = () => {
  activeLevel = b.dataset.level;
  isolatedId = null;
  $$("#layerButtons button").forEach((x) => x.classList.toggle("on", x.dataset.level === activeLevel));
  updateVisibility();
  renderManifest();
});
$("#spreadRange").oninput = (e) => {
  spreadPct = Number(e.target.value);
  $("#spreadOut").textContent = spreadPct + "%";
  updateSpreadTag();
};
$("#cutRange").oninput = (e) => {
  cutStationX = Number(e.target.value);
  $("#cutOut").textContent = cutStationX.toFixed(1) + " m";
  updateClipping();
  updateSpreadTag();
};
$$("#cutCtrl button[data-cutx]").forEach((b) => b.onclick = () => {
  cutStationX = Number(b.dataset.cutx);
  $("#cutRange").value = cutStationX;
  $("#cutOut").textContent = cutStationX.toFixed(1) + " m";
  camState.tTarget.set(mmX(cutStationX * 1000) - 0.4, 2.15, 0);
  updateClipping();
  updateSpreadTag();
});

$("#zoomIn").onclick = () => { camState.tRadius = Math.max(4.5, camState.tRadius * 0.8); };
$("#zoomOut").onclick = () => { camState.tRadius = Math.min(48, camState.tRadius * 1.25); };
$("#resetView").onclick = () => { selectedId = null; isolatedId = null; spreadPct = 0; $("#spreadRange").value = 0; $("#spreadOut").textContent = "0%"; applyPreset("iso"); updateVisibility(); renderDetail(); };
$("#openDispatch").onclick = () => openLightbox("dispatch", "d_rear");
$("#btnDispatchTop").onclick = () => openLightbox("dispatch", "d_rear");
$("#engBar").onclick = () => openLightbox("dispatch", "d_rear");

const toggleBind = (sel, get, set) => {
  $(sel).onclick = () => { set(!get()); $(sel).classList.toggle("on", get()); updateVisibility(); renderNow(); };
};
toggleBind("#tCab", () => showCab, (v) => showCab = v);
toggleBind("#tFrame", () => showFrames, (v) => showFrames = v);
toggleBind("#tStraps", () => showStraps, (v) => showStraps = v);
toggleBind("#tLbl", () => showLabels, (v) => showLabels = v);
toggleBind("#tDim", () => showDims, (v) => showDims = v);

const menuButton = $(".menu-toggle"), mobileNav = $("#mobile-nav");
if (menuButton && mobileNav) {
  const setMenu = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.hidden = !open;
  };
  menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileNav.hidden && !lbState) { setMenu(false); menuButton.focus(); }
  });
}
const yr = $("#year");
if (yr) yr.textContent = new Date().getFullYear();

// Expose tiny API for automated Playwright visual verification
window.__OM3D_API = {
  setLang: (l) => applyLang(l),
  setCam: (c) => applyPreset(c, true),
  setMode: (m) => { viewMode = m; $$("#modeBar button").forEach((x) => x.classList.toggle("on", x.dataset.mode === m)); updateVisibility(); renderNow(); },
  setSpread: (p) => { spreadPct = p; spreadCur = p; $("#spreadRange").value = p; $("#spreadOut").textContent = p + "%"; for (const it of DB.items) { const o = pkgObjects[it.n]; o.root.position.y = o.baseY + (it.tier===2?(p/100)*1.9:it.tier===3?(p/100)*3.8:0); } sleepersGroup.position.y = (p/100)*2.85; updateSpreadTag(); renderNow(); },
  setCut: (x) => { cutStationX = x; $("#cutRange").value = x; $("#cutOut").textContent = x.toFixed(1) + " m"; applyPreset("cut", true); },
  select: (n) => selectPkg(n, true),
  openLightbox: (k, id, m) => openLightbox(k, id, m),
  closeLightbox: () => closeLightbox(),
  focusTruck: () => { cutActive = false; $("#cutCtrl").hidden = true; updateClipping(); camState.tTarget.set(mmX(-1450), 1.85, 0); camState.tTheta = -2.28; camState.tPhi = 1.28; camState.tRadius = 8.4; camState.target.copy(camState.tTarget); camState.theta = camState.tTheta; camState.phi = camState.tPhi; camState.radius = camState.tRadius; renderNow(); },
  renderNow: () => renderNow(),
};

// Boot!
applyLang("en");
applyPreset("iso", true);
updateVisibility();
resize();
animate();
window.__OM3D_READY = true;
})();
