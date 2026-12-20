export type Language = 'pt-BR';

export interface CepLookupResult {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge?: string;
  gia?: string;
  ddd?: string;
  erro?: boolean;
}

export type WasteType =
  | 'common' // Lixo Comum / Domiciliar / Rejeitos
  | 'recyclable' // Materiais Recicláveis / Coleta Seletiva
  | 'organic' // Orgânico / Compostagem
  | 'rubble' // Entulho / Restos de Obras
  | 'bulky' // Móveis, Sofás, Cata-Treco
  | 'electronic' // Lixo Eletrônico, Baterias
  | 'special'; // Óleo, Lâmpadas, Remédios, Ecopontos

export type CollectionShift = 'morning' | 'afternoon' | 'night' | 'custom';

export type VerificationStatus =
  | 'official_verified' // Confirmado por órgão oficial / prefeitura
  | 'in_verification' // Em conferência com a concessionária
  | 'community_reported' // Relatado por moradores locais
  | 'unavailable'; // Dados ainda não disponíveis

export interface CollectionScheduleItem {
  id: string;
  wasteType: WasteType;
  daysOfWeek: number[]; // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
  shift: CollectionShift;
  timeWindow?: string; // e.g. "07:00 às 11:00" ou "A partir das 19:00"
  frequencyDescription?: string; // e.g. "Segundas, Quartas e Sextas"
  sourceName: string;
  sourceUrl?: string;
  lastUpdated: string;
  validUntil?: string;
  notes?: string;
}

export interface NeighborhoodData {
  id: string;
  name: string;
  cityId: string;
  verificationStatus: VerificationStatus;
  officialHelpline?: string; // e.g. "156"
  officialPortalUrl?: string;
  schedules: CollectionScheduleItem[];
  knownStreets?: string[];
  lastAuditDate: string;
}

export interface CityData {
  id: string;
  name: string;
  state: string;
  country: string;
  countryCode: 'BR' | 'AR' | 'PT' | 'US';
  coordinates: {
    lat: number;
    lng: number;
  };
  officialProviderName: string; // e.g. "Loga & EcoUrbis / Prefeitura de SP"
  officialHelpline: string; // e.g. "SP156"
  officialPortalUrl: string;
  neighborhoods: NeighborhoodData[];
}

export interface ServiceAlert {
  id: string;
  cityId: string;
  neighborhoodId?: string; // Optional: alert for specific neighborhood
  wasteType?: WasteType;
  title: string;
  message: string;
  type: 'holiday' | 'maintenance' | 'weather' | 'delay';
  startDate: string;
  endDate: string;
  officialSource: string;
  active: boolean;
}

export interface MissedCollectionReport {
  id: string;
  cityId: string;
  cityName: string;
  neighborhood: string;
  street: string;
  wasteType: WasteType;
  reportedDate: string;
  scheduledShift: string;
  description?: string;
  status: 'pending_review' | 'verified_by_moderator' | 'forwarded_to_prefeitura' | 'resolved';
  confirmationsCount: number;
  createdAt: string;
}

export interface NotificationSettings {
  enabled: boolean;
  remindTiming: 'eve_20h' | 'morning_7h' | '2h_before';
  selectedWasteTypes: WasteType[];
  sound: boolean;
}

export interface RecyclingItem {
  id: string;
  name: {
    'pt-BR': string;
    en: string;
    es: string;
  };
  category: WasteType;
  binColor: 'green' | 'blue' | 'yellow' | 'red' | 'brown' | 'gray' | 'orange';
  canRecycle: boolean;
  instructions: {
    'pt-BR': string;
    en: string;
    es: string;
  };
  alternatives?: {
    'pt-BR': string;
    en: string;
    es: string;
  };
}

export interface RadarZoneStatus {
  status: 'confirmed_source' | 'scheduled_normal' | 'disrupted' | 'no_data';
  headline: string;
  details: string;
  lastCheckedTime: string;
  hasGpsIntegration: boolean;
  concessionaireName: string;
}

export type ReviewCategory = 'sugestao' | 'horarios' | 'usabilidade' | 'elogio' | 'outro';

export interface AppReview {
  id: string;
  citizenName: string;
  neighborhood: string;
  cityId: string;
  cityName: string;
  rating: number; // 1 a 5 estrelas
  category: ReviewCategory;
  comment: string;
  wouldRecommend: boolean;
  createdAt: string;
  helpfulCount: number;
  adminReply?: {
    message: string;
    repliedAt: string;
    authorName: string;
  };
  verifiedCitizen?: boolean;
}
