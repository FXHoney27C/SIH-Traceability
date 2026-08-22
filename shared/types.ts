export type UserRole = 
  | 'farmer' 
  | 'lab_analyst' 
  | 'processor' 
  | 'manufacturer' 
  | 'consumer' 
  | 'ayush_auditor';

export type SourceType = 'CULTIVATED' | 'WILD_COLLECTED';

export type HerbStatus = 
  | 'HARVESTED' 
  | 'GEO_TAGGED' 
  | 'LAB_TESTED' 
  | 'PROCESSED' 
  | 'MANUFACTURED' 
  | 'DISTRIBUTED' 
  | 'REJECTED';

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  elevationMeters?: number;
  locationName: string;
  region: string;
  state: string;
  country: string;
}

export interface LabTestMetrics {
  moisturePercent: number; // e.g. 7.8% (standard < 10%)
  microbialLoadCFU: number; // e.g. < 50 CFU/g
  heavyMetalsPPM: {
    lead: number; // < 10 ppm
    arsenic: number; // < 3 ppm
    cadmium: number; // < 0.3 ppm
    mercury: number; // < 1 ppm
  };
  activePhytochemicalPercent: number; // e.g. 96.4% Withanolides / Saponins / Eugenol
  pesticideResidue: 'NON_DETECTED' | 'TRACE_SAFE' | 'EXCEEDS_LIMIT';
  volatileOilPercent?: number; // for Tulsi/Cinnamon
  ashContentPercent: number; // e.g. 4.2%
  foreignMatterPercent: number; // e.g. 0.3%
  qualityScore: number; // 0 to 100
  testDate: string;
  testingLabName: string;
  analystName: string;
  certificateHash: string;
  passed: boolean;
}

export interface AIBotanicalAnalysis {
  speciesMatch: boolean;
  confidenceScore: number;
  likelySpecies: string;
  commonAyurvedicName: string;
  morphologyAnalysis: string;
  adulterationRisk: 'Low' | 'Moderate' | 'High';
  adulterantDetails?: string;
  keyCharacteristics: string[];
  ayurvedicGrade: 'A+' | 'A' | 'B' | 'Fail';
  pharmacopoeiaComplianceStatus: string;
  recommendedStorage: string;
  aiSummary: string;
  analyzedAt: string;
}

export interface BlockchainBlock {
  blockNumber: number;
  timestamp: string;
  stageName: string;
  stageIcon: string;
  actorName: string;
  actorRole: string;
  organization: string;
  location: string;
  actionDetails: string;
  previousHash: string;
  blockHash: string;
  nonce: number;
  merkleRoot: string;
  smartContractAddress: string;
  isVerified: boolean;
}

export interface HerbBatch {
  id: string; // e.g. AT-ASH-2026-001
  herbName: string; // Ashwagandha
  botanicalName: string; // Withania somnifera (L.) Dunal
  localName: string; // Asgandh / Indian Ginseng
  plantPart: string; // Roots / Leaves / Whole Herb / Bark / Rhizome
  sourceType: SourceType;
  quantityKg: number;
  harvestDate: string;
  farmer: {
    name: string;
    avatar?: string;
    phone?: string;
    fpoOrCoop: string; // Farmer Producer Organization
    experienceYears: number;
    organicCertified: boolean;
    certificationNumber: string;
  };
  geoLocation: GeoLocation;
  images: string[];
  status: HerbStatus;
  aiVerification?: AIBotanicalAnalysis;
  labTest?: LabTestMetrics;
  processingDetails?: {
    processorName: string;
    processType: string; // e.g. Solar Drying & Coarse Pulverization
    temperatureC: number;
    completionDate: string;
    yieldKg: number;
  };
  manufacturerDetails?: {
    manufacturerName: string;
    formulationName: string;
    mfgLicenseNo: string;
    gmpCertified: boolean;
    batchLotNo: string;
    mfgDate: string;
    expiryDate: string;
  };
  productDetails?: {
    productName: string;
    brand: string;
    sku: string;
    dosageForm: 'Churna (Powder)' | 'Vati (Tablet)' | 'Capsule' | 'Asava / Arishta' | 'Resin / Extract';
    recommendedDosage: string;
    netWeight: string;
    mrpInr: number;
    qrCodeId: string;
  };
  blockchainLedger: BlockchainBlock[];
  createdTimestamp: string;
}

export interface MapMarkerPoint {
  id: string;
  batchId: string;
  title: string;
  type: 'COLLECTION' | 'LAB' | 'PROCESSING' | 'MANUFACTURER' | 'RETAIL';
  coordinates: [number, number]; // [lat, lng]
  locationName: string;
  date: string;
  actor: string;
  status: string;
  accentColor: string;
}
