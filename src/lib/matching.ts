import { Material, User, MatchResult } from '@/types';

const EARTH_RADIUS_KM = 6371;

export const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return EARTH_RADIUS_KM * c;
};

export const calculateMatchScore = (material: Material, user: User, preferences?: any): MatchResult => {
  // Proximity Score (0-1)
  const distance = calculateDistance(
    material.location.lat,
    material.location.lng,
    user.location.lat,
    user.location.lng
  );
  const proximityScore = Math.max(0, 1 - (distance / 100)); // 100km max range
  
  // Price Compatibility (0-1) - simplified for demo
  const priceCompatibility = 0.8; // Would be based on user's budget/price range
  
  // Quantity Match (0-1) - simplified for demo
  const quantityMatch = 0.9; // Would be based on user's quantity needs
  
  // Quality Grade Score (0-1)
  const qualityScores = { 'A': 1.0, 'B': 0.8, 'C': 0.6 };
  const qualityGrade = qualityScores[material.qualityGrade];
  
  // Calculate final match score using the formula
  const matchScore = (proximityScore * 0.4) + (priceCompatibility * 0.3) + (quantityMatch * 0.2) + (qualityGrade * 0.1);
  
  return {
    material,
    matchScore: Math.round(matchScore * 100),
    proximityScore: Math.round(proximityScore * 100),
    priceCompatibility: Math.round(priceCompatibility * 100),
    quantityMatch: Math.round(quantityMatch * 100),
    qualityGrade: Math.round(qualityGrade * 100),
  };
};

export const findMatches = (materials: Material[], user: User): MatchResult[] => {
  return materials
    .map(material => calculateMatchScore(material, user))
    .filter(result => result.matchScore > 30) // Only show matches above 30%
    .sort((a, b) => b.matchScore - a.matchScore);
};