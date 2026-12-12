// Demo data for the Road vertical. Source: transport-SaaS supabase/seed/demo.sql (read-only).
// Fictional companies and addresses only, localized for EN / EL / TR.

import { Language } from '../../services/i18n';

export type DeliveryStatus = 'submitted' | 'pending' | 'error';

export interface RoadDelivery {
  id: string;
  recipient: string;
  city: string;
  weightKg: number | null;
  cost: number | null;
  status: DeliveryStatus;
  daysAgo: number;
  error?: string;
}

export interface RoadRoute {
  name: string;
  date: string;
  stops: string[];
  km: number | null;
  minutes: number | null;
  optimized: boolean;
}

export interface RoadVehicle {
  plate: string;
  capacityKg: number;
  loadKg: number;
  driver: string;
  whatsapp: string | null;
}

type LocalizedText = { el: string; en: string; tr: string };

const pickLang = (lang: Language, text: LocalizedText): string => text[lang] ?? text.en;

interface LocalizedRoadDelivery {
  id: string;
  recipient: LocalizedText;
  city: LocalizedText;
  weightKg: number | null;
  cost: number | null;
  status: DeliveryStatus;
  daysAgo: number;
  error?: LocalizedText;
}

const CITY_LABELS = {
  piraeus: { el: 'Πειραιάς', en: 'Piraeus', tr: 'Pire' },
  marousi: { el: 'Μαρούσι', en: 'Marousi', tr: 'Marousi' },
  acharnes: { el: 'Αχαρνές', en: 'Acharnes', tr: 'Acharnes' },
  aspropyrgos: { el: 'Ασπρόπυργος', en: 'Aspropyrgos', tr: 'Aspropyrgos' },
  neaIonia: { el: 'Νέα Ιωνία', en: 'Nea Ionia', tr: 'Nea Ionia' },
  kallithea: { el: 'Καλλιθέα', en: 'Kallithea', tr: 'Kallithea' },
  rafina: { el: 'Ραφήνα', en: 'Rafina', tr: 'Rafina' },
  peristeri: { el: 'Περιστέρι', en: 'Peristeri', tr: 'Peristeri' },
  koropi: { el: 'Κορωπί', en: 'Koropi', tr: 'Koropi' },
  egaleo: { el: 'Αιγάλεω', en: 'Egaleo', tr: 'Egaleo' },
  elefsina: { el: 'Ελευσίνα', en: 'Elefsina', tr: 'Elefsina' },
  glyfada: { el: 'Γλυφάδα', en: 'Glyfada', tr: 'Glyfada' },
  chalandri: { el: 'Χαλάνδρι', en: 'Chalandri', tr: 'Chalandri' },
} as const;

const RAW_DELIVERIES: LocalizedRoadDelivery[] = [
  {
    id: 'DA-13001',
    recipient: { el: 'ΑΦΟΙ ΔΟΚΙΜΟΠΟΥΛΟΙ Α.Ε.', en: 'DOKIMOPOULOS BROS S.A.', tr: 'DOKIMOPOULOS KARDEŞLER A.Ş.' },
    city: CITY_LABELS.piraeus,
    weightKg: 86.5,
    cost: 38,
    status: 'submitted',
    daysAgo: 13,
  },
  {
    id: 'DA-12001',
    recipient: { el: 'ΤΕΧΝΟΔΟΜΗ ΜΑΡΟΥΣΙ Α.Ε.', en: 'TECHNODOMI MAROUSI S.A.', tr: 'TECHNODOMI MAROUSI A.Ş.' },
    city: CITY_LABELS.marousi,
    weightKg: 44.2,
    cost: 32,
    status: 'submitted',
    daysAgo: 12,
  },
  {
    id: 'DA-11002',
    recipient: { el: 'ΑΧΑΡΝΑΙ ΜΕΤΑΛΛΙΚΑ', en: 'ACHARNAI METALS LTD', tr: 'ACHARNAI METAL LTD.' },
    city: CITY_LABELS.acharnes,
    weightKg: 980,
    cost: 95,
    status: 'submitted',
    daysAgo: 11,
  },
  {
    id: 'DA-10001',
    recipient: { el: 'LOGISTICS ΑΣΠΡΟΠΥΡΓΟΥ Α.Ε.', en: 'ASPROPYRGOS LOGISTICS S.A.', tr: 'ASPROPYRGOS LOJİSTİK A.Ş.' },
    city: CITY_LABELS.aspropyrgos,
    weightKg: 145.6,
    cost: 78,
    status: 'submitted',
    daysAgo: 10,
  },
  {
    id: 'DA-09001',
    recipient: { el: 'ΝΕΑ ΙΩΝΙΑ ΕΝΔΥΣΗ Ο.Ε.', en: 'NEA IONIA APPAREL G.P.', tr: 'NEA IONIA TEKSTİL KOL. ŞTİ.' },
    city: CITY_LABELS.neaIonia,
    weightKg: 38.4,
    cost: 41,
    status: 'error',
    daysAgo: 9,
    error: {
      el: 'Το ΑΦΜ παραλήπτη δεν βρέθηκε στο μητρώο της ΑΑΔΕ.',
      en: 'Recipient Tax ID (AFM) was not found in the AADE registry.',
      tr: 'Alıcı vergi numarası (AFM) AADE sicilinde bulunamadı.',
    },
  },
  {
    id: 'DA-08002',
    recipient: { el: 'ΨΥΓΕΙΑ ΚΑΛΛΙΘΕΑΣ Ο.Ε.', en: 'KALLITHEA COLD STORAGE G.P.', tr: 'KALLITHEA SOĞUK DEPO ŞTİ.' },
    city: CITY_LABELS.kallithea,
    weightKg: 268,
    cost: 112,
    status: 'submitted',
    daysAgo: 8,
  },
  {
    id: 'DA-07001',
    recipient: { el: 'ΡΑΦΗΝΑ ΙΧΘΥΟΠΩΛΕΙΑ', en: 'RAFINA SEAFOOD MARKET', tr: 'RAFINA DENİZ ÜRÜNLERİ' },
    city: CITY_LABELS.rafina,
    weightKg: null,
    cost: null,
    status: 'pending',
    daysAgo: 7,
  },
  {
    id: 'DA-06002',
    recipient: { el: 'ΠΕΡΙΣΤΕΡΙ ΧΑΡΤΙΚΑ Ε.Π.Ε.', en: 'PERISTERI PAPER SUPPLIES LTD', tr: 'PERISTERI KAĞIT ÜRÜNLERİ LTD.' },
    city: CITY_LABELS.peristeri,
    weightKg: 63.75,
    cost: 29,
    status: 'error',
    daysAgo: 6,
    error: {
      el: 'Λήξη χρόνου αναμονής από την ΑΑΔΕ. Δοκιμάστε νέα υποβολή.',
      en: 'AADE gateway timed out. Please retry the submission.',
      tr: 'AADE bağlantısı zaman aşımına uğradı. Lütfen gönderimi yeniden deneyin.',
    },
  },
  {
    id: 'DA-05002',
    recipient: { el: 'LOGISTICS ΑΣΠΡΟΠΥΡΓΟΥ Α.Ε.', en: 'ASPROPYRGOS LOGISTICS S.A.', tr: 'ASPROPYRGOS LOJİSTİK A.Ş.' },
    city: CITY_LABELS.aspropyrgos,
    weightKg: 512,
    cost: 96,
    status: 'submitted',
    daysAgo: 5,
  },
  {
    id: 'DA-04002',
    recipient: { el: 'ΚΟΡΩΠΙ ΑΓΡΟΤΙΚΑ', en: 'KOROPI AGRO SUPPLIES', tr: 'KOROPI TARIM ÜRÜNLERİ' },
    city: CITY_LABELS.koropi,
    weightKg: 245,
    cost: 52,
    status: 'submitted',
    daysAgo: 4,
  },
  {
    id: 'DA-02001',
    recipient: { el: '—', en: '—', tr: '—' },
    city: CITY_LABELS.egaleo,
    weightKg: 12,
    cost: null,
    status: 'pending',
    daysAgo: 2,
  },
  {
    id: 'DA-01002',
    recipient: { el: 'ΤΕΧΝΟΔΟΜΗ ΜΑΡΟΥΣΙ Α.Ε.', en: 'TECHNODOMI MAROUSI S.A.', tr: 'TECHNODOMI MAROUSI A.Ş.' },
    city: CITY_LABELS.marousi,
    weightKg: 29.6,
    cost: 30,
    status: 'error',
    daysAgo: 1,
    error: {
      el: 'Μη έγκυρα διαπιστευτήρια myDATA. Ελέγξτε τις ρυθμίσεις.',
      en: 'Invalid myDATA credentials. Please check your configuration.',
      tr: 'Geçersiz myDATA kimlik bilgileri. Lütfen ayarlarınızı kontrol edin.',
    },
  },
  {
    id: 'DA-00001',
    recipient: { el: 'ΑΧΑΡΝΑΙ ΜΕΤΑΛΛΙΚΑ', en: 'ACHARNAI METALS LTD', tr: 'ACHARNAI METAL LTD.' },
    city: CITY_LABELS.acharnes,
    weightKg: 967.4,
    cost: 84,
    status: 'submitted',
    daysAgo: 0,
  },
];

interface LocalizedRoadRoute {
  name: LocalizedText;
  date: string;
  stops: LocalizedText[];
  km: number | null;
  minutes: number | null;
  optimized: boolean;
}

const RAW_ROUTES: LocalizedRoadRoute[] = [
  {
    name: { el: 'Δυτικά προάστια', en: 'Western Suburbs', tr: 'Batı Banliyöleri' },
    date: '28/10/2026',
    stops: [CITY_LABELS.peristeri, CITY_LABELS.aspropyrgos, CITY_LABELS.elefsina],
    km: 58.4,
    minutes: 84,
    optimized: true,
  },
  {
    name: { el: 'Νότια παραλιακή', en: 'Southern Coastline', tr: 'Güney Sahil Hattı' },
    date: '31/10/2026',
    stops: [CITY_LABELS.piraeus, CITY_LABELS.kallithea, CITY_LABELS.glyfada],
    km: 41.2,
    minutes: 63,
    optimized: true,
  },
  {
    name: { el: 'Κέντρο & Πειραιάς', en: 'Centre & Piraeus', tr: 'Merkez & Pire' },
    date: '01/11/2026',
    stops: [CITY_LABELS.piraeus, CITY_LABELS.kallithea, CITY_LABELS.neaIonia, CITY_LABELS.peristeri],
    km: 33.8,
    minutes: 52,
    optimized: true,
  },
  {
    name: { el: 'Βόρεια προάστια', en: 'Northern Suburbs', tr: 'Kuzey Banliyöleri' },
    date: '01/11/2026',
    stops: [CITY_LABELS.marousi, CITY_LABELS.acharnes, CITY_LABELS.neaIonia, CITY_LABELS.chalandri],
    km: null,
    minutes: null,
    optimized: false,
  },
  {
    name: { el: 'Ανατολική Αττική', en: 'Eastern Attica', tr: 'Doğu Attika' },
    date: '02/11/2026',
    stops: [CITY_LABELS.koropi, CITY_LABELS.rafina, CITY_LABELS.glyfada],
    km: null,
    minutes: null,
    optimized: false,
  },
  {
    name: { el: 'Θριάσιο & Ελευσίνα', en: 'Thriassio & Elefsina', tr: 'Thriassio & Elefsina' },
    date: '02/11/2026',
    stops: [CITY_LABELS.aspropyrgos, CITY_LABELS.elefsina, CITY_LABELS.peristeri],
    km: null,
    minutes: null,
    optimized: false,
  },
];

interface LocalizedRoadVehicle {
  plate: LocalizedText;
  capacityKg: number;
  loadKg: number;
  driver: LocalizedText;
  whatsapp: string | null;
}

const RAW_FLEET: LocalizedRoadVehicle[] = [
  {
    plate: { el: 'ΙΖΧ 4512', en: 'IZX 4512', tr: 'IZX 4512' },
    capacityKg: 1200,
    loadKg: 860,
    driver: { el: 'Γιώργος Παπαδάκης', en: 'Giorgos Papadakis', tr: 'Giorgos Papadakis' },
    whatsapp: '+306900000101',
  },
  {
    plate: { el: 'ΙΚΡ 8830', en: 'IKR 8830', tr: 'IKR 8830' },
    capacityKg: 1500,
    loadKg: 1120,
    driver: { el: 'Νίκος Βλαχόπουλος', en: 'Nikos Vlachopoulos', tr: 'Nikos Vlachopoulos' },
    whatsapp: '+306900000102',
  },
  {
    plate: { el: 'ΙΝΤ 2047', en: 'INT 2047', tr: 'INT 2047' },
    capacityKg: 2200,
    loadKg: 1650,
    driver: { el: 'Δημήτρης Σταματίου', en: 'Dimitris Stamatiou', tr: 'Dimitris Stamatiou' },
    whatsapp: '+306900000103',
  },
  {
    plate: { el: 'ΙΟΒ 6691', en: 'IOB 6691', tr: 'IOB 6691' },
    capacityKg: 900,
    loadKg: 410,
    driver: { el: 'Κώστας Ανδρεάδης', en: 'Kostas Andreadis', tr: 'Kostas Andreadis' },
    whatsapp: null,
  },
];

export const getRoadDeliveries = (lang: Language): RoadDelivery[] =>
  RAW_DELIVERIES.map(d => ({
    id: d.id,
    recipient: pickLang(lang, d.recipient),
    city: pickLang(lang, d.city),
    weightKg: d.weightKg,
    cost: d.cost,
    status: d.status,
    daysAgo: d.daysAgo,
    error: d.error ? pickLang(lang, d.error) : undefined,
  }));

export const getRoadRoutes = (lang: Language): RoadRoute[] =>
  RAW_ROUTES.map(r => ({
    name: pickLang(lang, r.name),
    date: r.date,
    stops: r.stops.map(s => pickLang(lang, s)),
    km: r.km,
    minutes: r.minutes,
    optimized: r.optimized,
  }));

export const getRoadFleet = (lang: Language): RoadVehicle[] =>
  RAW_FLEET.map(v => ({
    plate: pickLang(lang, v.plate),
    capacityKg: v.capacityKg,
    loadKg: v.loadKg,
    driver: pickLang(lang, v.driver),
    whatsapp: v.whatsapp,
  }));

export const ROAD_DELIVERIES: RoadDelivery[] = getRoadDeliveries('el');
export const ROAD_ROUTES: RoadRoute[] = getRoadRoutes('el');
export const ROAD_FLEET: RoadVehicle[] = getRoadFleet('el');

// Indicative kg CO2e per km per vehicle class (transport-SaaS RoadCarbon). Source still to be confirmed.
export const ROAD_CO2_PER_KM = { van: 0.21, truck7: 0.55, truck18: 0.8 } as const;
