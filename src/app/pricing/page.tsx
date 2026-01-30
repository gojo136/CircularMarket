'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: '/month',
      description: 'Perfect for getting started',
      features: [
        '5 material listings per month',
        'Basic search and filters',
        'Standard support',
        'Mobile app access',
        'Basic analytics',
      ],
      limitations: [
        'Limited to 5 listings',
        'No priority matching',
        'Basic journey tracking',
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: '₹999',
      period: '/month',
      description: 'For growing businesses',
      features: [
        'Unlimited material listings',
        'Priority smart matching',
        'Advanced analytics dashboard',
        'SMS/WhatsApp notifications',
        'Quality verification badges',
        'Custom branding',
        'Priority support',
        'Bulk operations',
      ],
      limitations: [],
      cta: 'Start Pro Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '₹4,999',
      period: '/month',
      description: 'For large organizations',
      features: [
        'Everything in Pro',
        'Dedicated account manager',
        'Custom integrations',
        'White-label solution',
        'Advanced reporting',
        'SLA guarantee',
        'Custom workflows',
        'API access',
        'Multi-location support',
      ],
      limitations: [],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  const commissionBreakdown = {
    materialPrice: 10000,
    platformFee: 300,
    sellerReceives: 9700,
    buyerPays: 10300,
  };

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your needs. All plans include our core features 
            with no hidden fees.
          </p>
        </div>

        {/* Commission Model */}
        <Card className="mb-16 bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">💰 Commission Model</CardTitle>
            <CardDescription className="text-green-600">
              We only succeed when you do. Here's how our 3% commission works:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  ₹{commissionBreakdown.materialPrice.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Material Price</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">
                  -₹{commissionBreakdown.platformFee.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Platform Fee (3%)</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  ₹{commissionBreakdown.sellerReceives.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Seller Receives</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  ₹{commissionBreakdown.buyerPays.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Buyer Pays</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'border-green-500 shadow-lg scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations.map((limitation, limitIndex) => (
                    <li key={limitIndex} className="flex items-center text-gray-500">
                      <span className="text-gray-400 mr-3">✗</span>
                      <span className="text-sm">{limitation}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${plan.popular ? '' : 'variant-outline'}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle>Feature Comparison</CardTitle>
            <CardDescription>Compare all features across our plans</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Feature</th>
                    <th className="text-center py-3 px-4">Free</th>
                    <th className="text-center py-3 px-4">Pro</th>
                    <th className="text-center py-3 px-4">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-3 px-4">Material Listings</td>
                    <td className="text-center py-3 px-4">5/month</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Smart Matching</td>
                    <td className="text-center py-3 px-4">✓</td>
                    <td className="text-center py-3 px-4">✓ Priority</td>
                    <td className="text-center py-3 px-4">✓ Priority</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Journey Tracking</td>
                    <td className="text-center py-3 px-4">Basic</td>
                    <td className="text-center py-3 px-4">Advanced</td>
                    <td className="text-center py-3 px-4">Advanced</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Analytics</td>
                    <td className="text-center py-3 px-4">Basic</td>
                    <td className="text-center py-3 px-4">Advanced</td>
                    <td className="text-center py-3 px-4">Custom</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Support</td>
                    <td className="text-center py-3 px-4">Standard</td>
                    <td className="text-center py-3 px-4">Priority</td>
                    <td className="text-center py-3 px-4">Dedicated</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">API Access</td>
                    <td className="text-center py-3 px-4">✗</td>
                    <td className="text-center py-3 px-4">✗</td>
                    <td className="text-center py-3 px-4">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">How does the commission work?</h3>
                <p className="text-gray-600">
                  We charge a 3% commission on successful transactions. The seller pays 3% less, 
                  and the buyer pays 3% more than the listed price. This ensures fair pricing for both parties.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Can I change plans anytime?</h3>
                <p className="text-gray-600">
                  Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, 
                  and we'll prorate any charges.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Is there a free trial for Pro plans?</h3>
                <p className="text-gray-600">
                  Yes, we offer a 14-day free trial for Pro plans. No credit card required to start.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-600">
                  We accept all major credit cards, debit cards, UPI, net banking, and digital wallets 
                  popular in India.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Waste Management?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of businesses already using CircularMarket
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg">Start Free Trial</Button>
            </Link>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}