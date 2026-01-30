import CryptoJS from 'crypto-js';
import QRCode from 'qrcode';

export const generateHash = (data: string): string => {
  return CryptoJS.SHA256(data).toString();
};

export const generateJourneyHash = (materialId: string, timestamp: number): string => {
  const data = `${materialId}-${timestamp}`;
  return generateHash(data);
};

export const generateStepHash = (previousHash: string, step: string, timestamp: number, actor: string): string => {
  const data = `${previousHash}-${step}-${timestamp}-${actor}`;
  return generateHash(data);
};

export const generateQRCode = async (journeyHash: string): Promise<string> => {
  try {
    const qrData = `${process.env.NEXT_PUBLIC_APP_URL}/journey/${journeyHash}`;
    return await QRCode.toDataURL(qrData);
  } catch (error) {
    throw new Error('Failed to generate QR code');
  }
};

export const verifyJourneyIntegrity = (journeySteps: any[]): boolean => {
  if (journeySteps.length === 0) return true;
  
  for (let i = 1; i < journeySteps.length; i++) {
    const currentStep = journeySteps[i];
    const previousStep = journeySteps[i - 1];
    
    const expectedHash = generateStepHash(
      previousStep.hash,
      currentStep.step,
      new Date(currentStep.timestamp).getTime(),
      currentStep.actor
    );
    
    if (currentStep.hash !== expectedHash) {
      return false;
    }
  }
  
  return true;
};