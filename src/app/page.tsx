'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-green-600">♻️ CircularMarket</span>
            </div>
            <div className="flex space-x-4">
              <Link href="/auth/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transform Waste into Wealth
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              India's first blockchain-powered marketplace connecting waste generators 
              with recyclers and manufacturers. Turn your waste into valuable resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                  Start Trading Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Problem We're Solving</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              India generates 62 million tonnes of waste annually, but only 43% gets treated. 
              Waste generators struggle to find buyers, while manufacturers need raw materials.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">🗑️ Waste Crisis</CardTitle>
              </CardHeader>
              <CardContent>
                <p>62M tonnes of waste generated annually with poor recycling rates</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-orange-600">🔍 Discovery Gap</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Waste generators can't find recyclers, recyclers can't find materials</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">📊 Lack of Trust</CardTitle>
              </CardHeader>
              <CardContent>
                <p>No transparency in material journey and quality verification</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How CircularMarket Works</h2>
            <p className="text-lg text-gray-600">Simple steps to turn waste into wealth</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">1. List Materials</h3>
              <p className="text-gray-600">Upload photos, set quality grade, and list your recyclable materials</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Smart Matching</h3>
              <p className="text-gray-600">Our AI finds the best matches based on location, price, and quality</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Connect & Trade</h3>
              <p className="text-gray-600">Express interest, negotiate, and complete transactions securely</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">4. Track Journey</h3>
              <p className="text-gray-600">Blockchain-powered tracking with QR codes for full transparency</p>
            </div>
          </div>
        </div>
      </section>

      {/* User Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who Can Join?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">🏭</div>
                <CardTitle>Waste Generators</CardTitle>
                <CardDescription>Industries, offices, households</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">♻️</div>
                <CardTitle>Recyclers</CardTitle>
                <CardDescription>Processing facilities, recycling plants</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">🏗️</div>
                <CardTitle>Manufacturers</CardTitle>
                <CardDescription>Companies needing raw materials</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-2">👷</div>
                <CardTitle>Informal Workers</CardTitle>
                <CardDescription>Waste pickers, collectors</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join the Circular Economy?</h2>
          <p className="text-xl mb-8">Start trading recyclable materials today and make a positive impact</p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; 2024 CircularMarket. Building a sustainable future for India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}