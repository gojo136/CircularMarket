'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  verified: boolean;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({
    totalMaterials: 0,
    totalTransactions: 0,
    totalRevenue: 0,
    matchScore: 85,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  const getRoleSpecificContent = () => {
    if (!user) return null;

    switch (user.role) {
      case 'waste_generator':
        return {
          title: 'Waste Generator Dashboard',
          icon: '🏭',
          actions: [
            { label: 'List New Material', href: '/materials/new', primary: true },
            { label: 'Browse Buyers', href: '/materials/browse' },
            { label: 'Track Journey', href: '/journey' },
          ],
          stats: [
            { label: 'Materials Listed', value: stats.totalMaterials, icon: '📦' },
            { label: 'Total Sales', value: formatCurrency(stats.totalRevenue), icon: '💰' },
            { label: 'Active Listings', value: '12', icon: '📋' },
            { label: 'Avg Match Score', value: `${stats.matchScore}%`, icon: '🎯' },
          ]
        };
      case 'recycler':
        return {
          title: 'Recycler Dashboard',
          icon: '♻️',
          actions: [
            { label: 'Browse Materials', href: '/materials/browse', primary: true },
            { label: 'My Purchases', href: '/transactions' },
            { label: 'Quality Verification', href: '/verification' },
          ],
          stats: [
            { label: 'Materials Processed', value: '45', icon: '⚙️' },
            { label: 'Total Purchases', value: formatCurrency(stats.totalRevenue), icon: '💳' },
            { label: 'Quality Score', value: '4.8/5', icon: '⭐' },
            { label: 'Processing Capacity', value: '500kg/day', icon: '📊' },
          ]
        };
      case 'manufacturer':
        return {
          title: 'Manufacturer Dashboard',
          icon: '🏗️',
          actions: [
            { label: 'Find Raw Materials', href: '/materials/browse', primary: true },
            { label: 'Supplier Network', href: '/suppliers' },
            { label: 'Sustainability Report', href: '/reports' },
          ],
          stats: [
            { label: 'Raw Materials Sourced', value: '128', icon: '📦' },
            { label: 'Total Procurement', value: formatCurrency(stats.totalRevenue), icon: '💰' },
            { label: 'Supplier Rating', value: '4.9/5', icon: '⭐' },
            { label: 'Carbon Saved', value: '2.5T CO₂', icon: '🌱' },
          ]
        };
      case 'informal_worker':
        return {
          title: 'Informal Worker Dashboard',
          icon: '👷',
          actions: [
            { label: 'List Collected Waste', href: '/materials/new', primary: true },
            { label: 'Find Collection Jobs', href: '/jobs' },
            { label: 'Earnings Tracker', href: '/earnings' },
          ],
          stats: [
            { label: 'Materials Collected', value: '89', icon: '🗑️' },
            { label: 'Total Earnings', value: formatCurrency(stats.totalRevenue), icon: '💰' },
            { label: 'Collection Routes', value: '8', icon: '🗺️' },
            { label: 'Efficiency Score', value: '92%', icon: '📈' },
          ]
        };
      default:
        return null;
    }
  };

  if (!user) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  const content = getRoleSpecificContent();
  if (!content) return null;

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
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user.name}</span>
              {!user.verified && (
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                  Unverified
                </span>
              )}
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-3">{content.icon}</span>
            <h1 className="text-3xl font-bold text-gray-900">{content.title}</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            {content.actions.map((action, index) => (
              <Link key={index} href={action.href}>
                <Button variant={action.primary ? 'default' : 'outline'}>
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {content.stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <span className="text-2xl">{stat.icon}</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Materials</CardTitle>
              <CardDescription>Your latest material listings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Plastic Bottles (Grade A)</p>
                    <p className="text-sm text-gray-600">500kg • ₹15/kg</p>
                  </div>
                  <span className="text-green-600 text-sm">Available</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Cardboard Sheets (Grade B)</p>
                    <p className="text-sm text-gray-600">200kg • ₹8/kg</p>
                  </div>
                  <span className="text-yellow-600 text-sm">Reserved</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Smart Matches</CardTitle>
              <CardDescription>AI-powered material recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                  <div>
                    <p className="font-medium">Metal Scraps Available</p>
                    <p className="text-sm text-gray-600">2.5km away • 95% match</p>
                  </div>
                  <Button size="sm">View</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                  <div>
                    <p className="font-medium">E-waste Collection</p>
                    <p className="text-sm text-gray-600">1.2km away • 88% match</p>
                  </div>
                  <Button size="sm">View</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}