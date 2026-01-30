import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(1)}km`;
};

export const getQualityGradeColor = (grade: string): string => {
  switch (grade) {
    case 'A': return 'text-green-600 bg-green-100';
    case 'B': return 'text-yellow-600 bg-yellow-100';
    case 'C': return 'text-orange-600 bg-orange-100';
    default: return 'text-gray-600 bg-gray-100';
  }
};

export const getMaterialTypeIcon = (type: string): string => {
  const icons: Record<string, string> = {
    'Plastic': '♻️',
    'Metal': '🔩',
    'Paper': '📄',
    'Textile': '🧵',
    'E-waste': '💻',
    'Glass': '🥃',
    'Organic': '🌱',
  };
  return icons[type] || '📦';
};