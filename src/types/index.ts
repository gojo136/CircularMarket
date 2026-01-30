export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'WASTE_GENERATOR' | 'RECYCLER' | 'MANUFACTURER' | 'INFORMAL_WORKER';
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  verified: boolean;
  createdAt: Date;
}

export interface Material {
  id: string;
  title: string;
  type: 'PLASTIC' | 'METAL' | 'PAPER' | 'TEXTILE' | 'E_WASTE' | 'GLASS' | 'ORGANIC';
  quantity: number;
  unit: string;
  qualityGrade: 'A' | 'B' | 'C';
  description: string;
  images: string[];
  price: number;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  generatorId: string;
  status: 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'IN_TRANSIT';
  journeyHash: string;
  journeySteps: JourneyStep[];
  createdAt: Date;
}

export interface JourneyStep {
  step: 'COLLECTION' | 'VERIFICATION' | 'TRANSPORT' | 'PROCESSING' | 'DELIVERY';
  timestamp: Date;
  location: string;
  actor: string;
  hash: string;
  photoUrl?: string;
}

export interface Transaction {
  id: string;
  materialId: string;
  buyerId: string;
  sellerId: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  price: number;
  quantity: number;
  commission: number;
  journeyHash: string;
  timestamp: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'MATERIAL_MATCH' | 'TRANSACTION' | 'JOURNEY_UPDATE' | 'VERIFICATION';
  message: string;
  sentVia: 'IN_APP' | 'SMS' | 'WHATSAPP';
  timestamp: Date;
  read: boolean;
}

export interface MatchResult {
  material: Material;
  matchScore: number;
  proximityScore: number;
  priceCompatibility: number;
  quantityMatch: number;
  qualityGrade: number;
}