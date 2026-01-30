'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, getQualityGradeColor, getMaterialTypeIcon } from '@/lib/utils';

interface Material {
  _id: string;
  title: string;
  type: string;
  quantity: number;
  unit: string;
  qualityGrade: string;
  description: string;
  images: string[];
  price: number;
  location: {
    address: string;
  };
  generatorId: {
    name: string;
    verified: boolean;
  };
  createdAt: string;
}

interface MatchResult {
  material: Material;
  matchScore: number;
  proximityScore: number;
}

export default function BrowseMaterialsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    qualityGrade: '',
    maxDistance: '50',
  });

  const materialTypes = ['Plastic', 'Metal', 'Paper', 'Textile', 'E-waste', 'Glass', 'Organic'];
  const qualityGrades = ['A', 'B', 'C'];

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
    fetchMatches();
  }, [router]);

  const fetchMatches = async () => {
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams({
        q: searchQuery,
        type: filters.type,
        qualityGrade: filters.qualityGrade,
        maxDistance: filters.maxDistance,
      });

      const response = await fetch(`/api/materials/search?${params}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMatches(data.matches || []);
      }
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setLoading(true);
    fetchMatches();
  };

  const handleExpressInterest = async (materialId: string) => {
    // In a real app, this would create a transaction or send a notification
    alert('Interest expressed! The seller will be notified.');
  };

  if (!user) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-2xl font-bold text-green-600">
                ♻️ CircularMarket
              </Link>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Materials</h1>
          <p className="text-gray-600">Discover recyclable materials with AI-powered smart matching</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search & Filters</CardTitle>
            <CardDescription>Find materials that match your requirements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Search materials..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} disabled={loading}>
                  {loading ? 'Searching...' : 'Search'}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Material Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">All Types</option>
                    {materialTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quality Grade
                  </label>
                  <select
                    value={filters.qualityGrade}
                    onChange={(e) => setFilters({ ...filters, qualityGrade: e.target.value })}
                    className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">All Grades</option>
                    {qualityGrades.map(grade => (
                      <option key={grade} value={grade}>Grade {grade}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Distance (km)
                  </label>
                  <select
                    value={filters.maxDistance}
                    onChange={(e) => setFilters({ ...filters, maxDistance: e.target.value })}
                    className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="10">10 km</option>
                    <option value="25">25 km</option>
                    <option value="50">50 km</option>
                    <option value="100">100 km</option>
                  </select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg text-gray-600">Searching for matches...</div>
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-lg text-gray-600 mb-4">No materials found matching your criteria</div>
            <p className="text-gray-500">Try adjusting your search filters or expanding the distance range</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">
                {matches.length} Smart Matches Found
              </h2>
              <div className="text-sm text-gray-600">
                Sorted by match score
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matches.map((match) => (
                <Card key={match.material._id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{getMaterialTypeIcon(match.material.type)}</span>
                        <div>
                          <CardTitle className="text-lg">{match.material.title}</CardTitle>
                          <CardDescription>{match.material.type}</CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                          {match.matchScore}% Match
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {match.material.images.length > 0 && (
                      <img
                        src={match.material.images[0]}
                        alt={match.material.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    )}

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Quantity:</span>
                        <span className="font-medium">{match.material.quantity} {match.material.unit}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Price:</span>
                        <span className="font-medium">{formatCurrency(match.material.price)}/{match.material.unit}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Quality:</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getQualityGradeColor(match.material.qualityGrade)}`}>
                          Grade {match.material.qualityGrade}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Location:</span>
                        <span className="text-sm">{match.material.location.address.split(',')[0]}</span>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">Seller:</span>
                          <span className="text-sm font-medium">{match.material.generatorId.name}</span>
                          {match.material.generatorId.verified && (
                            <span className="text-green-600 text-xs">✓ Verified</span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {match.material.description}
                      </p>

                      <div className="flex space-x-2">
                        <Button
                          onClick={() => handleExpressInterest(match.material._id)}
                          className="flex-1"
                        >
                          Express Interest
                        </Button>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}