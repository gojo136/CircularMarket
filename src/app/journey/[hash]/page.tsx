'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface JourneyStep {
  step: string;
  timestamp: string;
  location: string;
  actor: string;
  hash: string;
  photoUrl?: string;
}

interface Material {
  _id: string;
  title: string;
  type: string;
  journeyHash: string;
  journeySteps: JourneyStep[];
  generatorId: {
    name: string;
  };
}

export default function JourneyTrackingPage() {
  const router = useRouter();
  const params = useParams();
  const [material, setMaterial] = useState<Material | null>(null);
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState<string>('');
  const [verificationStatus, setVerificationStatus] = useState<'verified' | 'invalid' | 'checking'>('checking');

  const journeyHash = params?.hash as string;

  useEffect(() => {
    if (journeyHash) {
      fetchJourneyData();
      generateQRCode();
    }
  }, [journeyHash]);

  const fetchJourneyData = async () => {
    try {
      // In a real app, this would fetch from API
      // For demo, we'll simulate the data
      const mockMaterial: Material = {
        _id: '1',
        title: 'Plastic Bottles (Grade A)',
        type: 'Plastic',
        journeyHash: journeyHash,
        generatorId: {
          name: 'EcoWaste Solutions'
        },
        journeySteps: [
          {
            step: 'Collection',
            timestamp: '2024-01-15T10:00:00Z',
            location: 'Mumbai, Maharashtra',
            actor: 'Waste Collector #123',
            hash: 'a1b2c3d4e5f6...',
            photoUrl: 'https://via.placeholder.com/300x200?text=Collection+Photo'
          },
          {
            step: 'Verification',
            timestamp: '2024-01-15T14:30:00Z',
            location: 'Quality Control Center, Mumbai',
            actor: 'QC Inspector #456',
            hash: 'b2c3d4e5f6g7...',
            photoUrl: 'https://via.placeholder.com/300x200?text=Verification+Photo'
          },
          {
            step: 'Transport',
            timestamp: '2024-01-16T08:00:00Z',
            location: 'En route to Pune',
            actor: 'Transport Vehicle #789',
            hash: 'c3d4e5f6g7h8...',
          },
          {
            step: 'Processing',
            timestamp: '2024-01-16T16:45:00Z',
            location: 'RecycleTech Facility, Pune',
            actor: 'Processing Unit #101',
            hash: 'd4e5f6g7h8i9...',
            photoUrl: 'https://via.placeholder.com/300x200?text=Processing+Photo'
          }
        ]
      };

      setMaterial(mockMaterial);
      setVerificationStatus('verified');
    } catch (error) {
      console.error('Error fetching journey data:', error);
      setVerificationStatus('invalid');
    } finally {
      setLoading(false);
    }
  };

  const generateQRCode = async () => {
    try {
      // In a real app, this would call the blockchain utility
      // For demo, we'll use a placeholder QR code
      setQrCode('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==');
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const getStepIcon = (step: string) => {
    const icons: Record<string, string> = {
      'Collection': '🗑️',
      'Verification': '✅',
      'Transport': '🚛',
      'Processing': '⚙️',
      'Delivery': '📦'
    };
    return icons[step] || '📋';
  };

  const getStepColor = (step: string) => {
    const colors: Record<string, string> = {
      'Collection': 'bg-blue-100 text-blue-800',
      'Verification': 'bg-green-100 text-green-800',
      'Transport': 'bg-yellow-100 text-yellow-800',
      'Processing': 'bg-purple-100 text-purple-800',
      'Delivery': 'bg-gray-100 text-gray-800'
    };
    return colors[step] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600 mb-2">Verifying Journey...</div>
          <div className="text-sm text-gray-500">Checking blockchain integrity</div>
        </div>
      </div>
    );
  }

  if (verificationStatus === 'invalid' || !material) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">❌ Invalid Journey</CardTitle>
            <CardDescription>This journey hash could not be verified</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              The journey hash you're trying to access is either invalid or has been tampered with.
            </p>
            <Link href="/">
              <Button>Return Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-green-600">
                ♻️ CircularMarket
              </Link>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Verification Status */}
        <Card className="mb-8 border-green-200 bg-green-50">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <span className="text-3xl">✅</span>
              <div>
                <CardTitle className="text-green-800">Journey Verified</CardTitle>
                <CardDescription className="text-green-600">
                  Blockchain integrity confirmed • Hash: {journeyHash.substring(0, 16)}...
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Material Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span className="text-2xl">📦</span>
              <span>{material.title}</span>
            </CardTitle>
            <CardDescription>
              Generated by {material.generatorId.name} • Type: {material.type}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Journey Hash</h3>
                <div className="bg-gray-100 p-3 rounded font-mono text-sm break-all">
                  {material.journeyHash}
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3">QR Code</h3>
                <div className="bg-white p-4 rounded border inline-block">
                  {qrCode ? (
                    <img src={qrCode} alt="Journey QR Code" className="w-32 h-32" />
                  ) : (
                    <div className="w-32 h-32 bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500">QR Code</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Journey Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Material Journey Timeline</CardTitle>
            <CardDescription>
              Complete blockchain-verified journey from collection to processing
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {material.journeySteps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Timeline Line */}
                  {index < material.journeySteps.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-300"></div>
                  )}
                  
                  <div className="flex items-start space-x-4">
                    {/* Step Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-white border-2 border-green-500 rounded-full flex items-center justify-center">
                        <span className="text-xl">{getStepIcon(step.step)}</span>
                      </div>
                    </div>
                    
                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <div className="bg-white border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStepColor(step.step)}`}>
                              {step.step}
                            </span>
                            <span className="text-sm text-gray-600">
                              {new Date(step.timestamp).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <div className="space-y-2">
                              <div>
                                <span className="text-sm font-medium text-gray-700">Location:</span>
                                <span className="ml-2 text-sm text-gray-600">{step.location}</span>
                              </div>
                              <div>
                                <span className="text-sm font-medium text-gray-700">Actor:</span>
                                <span className="ml-2 text-sm text-gray-600">{step.actor}</span>
                              </div>
                              <div>
                                <span className="text-sm font-medium text-gray-700">Hash:</span>
                                <span className="ml-2 text-sm text-gray-600 font-mono">
                                  {step.hash.substring(0, 20)}...
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          {step.photoUrl && (
                            <div>
                              <img
                                src={step.photoUrl}
                                alt={`${step.step} photo`}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="mt-8 flex justify-center space-x-4">
          <Button variant="outline">
            Download Certificate
          </Button>
          <Button variant="outline">
            Share Journey
          </Button>
          <Button>
            Report Issue
          </Button>
        </div>
      </div>
    </div>
  );
}