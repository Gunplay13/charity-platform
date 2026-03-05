'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { campaignsApi, paymentsApi } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { 
  Heart, 
  Search, 
  ArrowRight, 
  TrendingUp,
  Users,
  Calendar,
  Target,
  DollarSign,
  Sparkles
} from 'lucide-react';

interface Campaign {
  id: string;
  title: string;
  shortDescription: string;
  slug: string;
  goal: number;
  raised: number;
  donorCount: number;
  category: string;
  heroImage?: string;
  status: string;
}

const PRESET_AMOUNTS = [10, 25, 50, 100];

export default function DonatePage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Donation form state
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showGeneralDonation, setShowGeneralDonation] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [donationAmount, setDonationAmount] = useState(0);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await campaignsApi.getAll();
        const activeCampaigns = (response.data.data || []).filter(
          (c: Campaign) => c.status === 'ACTIVE'
        );
        setCampaigns(activeCampaigns);
      } catch (error) {
        console.error('Error fetching campaigns:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  const categories = ['all', 'Water & Sanitation', 'Education', 'Healthcare', 'Emergency Relief', 'Agriculture'];

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || campaign.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDonate = (campaignId: string) => {
    router.push(`/donate/${campaignId}`);
  };

  const handleGeneralDonate = () => {
    setShowGeneralDonation(true);
    // Scroll to donation form
    document.getElementById('general-donation-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProceedToPayment = () => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
    if (!amount || amount < 1) {
      alert('Please select or enter a valid donation amount');
      return;
    }
    setDonationAmount(amount);
    setShowPaymentModal(true);
  };

  const handlePaymentMethodSelect = async (method: string) => {
    setSelectedPaymentMethod(method);
    setIsProcessing(true);

    try {
      if (method === 'card') {
        // Stripe checkout
        const response = await paymentsApi.createStripeCheckoutSession({
          amount: donationAmount,
          isGeneralFund: true,
          campaignTitle: 'General Fund'
        });
        if (response.data.success && response.data.data.url) {
          window.location.href = response.data.data.url;
        } else {
          alert('Failed to create checkout session. Please try again.');
        }
      } else if (method === 'cashapp') {
        // Cash App - redirect to Cash App link
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/payments/cashapp/link`);
        const data = await response.json();
        if (data.success && data.data.link) {
          window.location.href = data.data.link;
        } else {
          alert('Cash App link not available. Please try another payment method.');
        }
      } else if (method === 'crypto') {
        // Show crypto payment instructions
        alert(`Bitcoin Donation Address: \n\nPlease send ${donationAmount} USD worth of BTC to the address that will be displayed after confirmation.\n\nThis is a demo - in production, a unique wallet address will be generated.`);
      } else if (method === 'zelle') {
        // Show Zelle instructions
        alert(`Zelle Payment Instructions:\n\nPlease send your donation of $${donationAmount} to:\n\nEmail: donate@charityplatform.org\n\nInclude your email in the memo so we can send your receipt.`);
      } else if (method === 'paypal') {
        // PayPal checkout
        alert('PayPal integration would redirect to PayPal checkout. In production, this would create a PayPal order.');
      }
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const closePaymentModal = () => {
    setShowPaymentModal(false);
    setSelectedPaymentMethod('card');
  };

  const totalRaised = campaigns.reduce((sum, c) => sum + (c.raised || 0), 0);
  const totalDonors = campaigns.reduce((sum, c) => sum + (c.donorCount || 0), 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Modern styled */}
      <div className="relative bg-gradient-to-r from-green-600 to-green-800 py-16 md:py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC41Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Make a Difference Today
          </h1>
          <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto">
            Your donation helps us create lasting change in communities around the world. 
            Choose a campaign to support or make a general donation.
          </p>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{formatCurrency(totalRaised)}</p>
              <p className="text-gray-500">Total Raised</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{totalDonors.toLocaleString()}</p>
              <p className="text-gray-500">Total Donors</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{campaigns.length}</p>
              <p className="text-gray-500">Active Campaigns</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* General Donation Option */}
        <section className="mb-12" id="general-donation-form">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <Heart className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Support Our Mission</h2>
                    <p className="text-gray-600">
                      Your general donation helps fund our most urgent needs and allows us to respond quickly to emergencies.
                    </p>
                  </div>
                </div>
                <Button size="lg" className="gap-2" onClick={handleGeneralDonate}>
                  Donate General Fund
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Donation Form */}
              {showGeneralDonation && (
                <div className="mt-8 pt-8 border-t border-green-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-green-600" />
                    Choose Your Donation Amount
                  </h3>
                  
                  {/* Preset Amount Buttons */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {PRESET_AMOUNTS.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount('');
                        }}
                        className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                          selectedAmount === amount
                            ? 'bg-green-600 text-white shadow-md'
                            : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount Input */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Or enter a custom amount
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <DollarSign className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        min="1"
                        step="0.01"
                        placeholder="Enter amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Donate Button */}
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleProceedToPayment}
                    disabled={isProcessing || (!selectedAmount && !customAmount)}
                  >
                    {isProcessing ? 'Processing...' : `Donate ${customAmount ? `$${customAmount}` : selectedAmount ? `$${selectedAmount}` : ''} Now`}
                  </Button>

                  <p className="text-xs text-gray-500 text-center mt-3">
                    Select your preferred payment method after clicking Donate
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Filter Section */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === 'all' ? 'All' : category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Campaigns Grid */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Support a Campaign</h2>
          {filteredCampaigns.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No campaigns found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCampaigns.map((campaign) => (
                <Card key={campaign.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video relative bg-gray-200">
                    {campaign.heroImage ? (
                      <img
                        src={campaign.heroImage}
                        alt={campaign.title}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Heart className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                        {campaign.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1">{campaign.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{campaign.shortDescription}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-500">Raised</span>
                          <span className="font-medium">{formatCurrency(campaign.raised || 0)}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${Math.min(((campaign.raised || 0) / campaign.goal) * 100, 100)}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatCurrency(campaign.goal)} goal
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{campaign.donorCount || 0} donors</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          <span>{Math.round(((campaign.raised || 0) / campaign.goal) * 100)}%</span>
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full mt-4" 
                      onClick={() => handleDonate(campaign.id)}
                    >
                      Donate Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Other Ways to Help */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Ways to Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Become a Monthly Donor</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Monthly donations provide steady support that allows us to plan long-term programs.
                </p>
                <Link href="/register">
                  <Button variant="outline" size="sm">Sign Up</Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Target className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Start a Fundraiser</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Create your own fundraising campaign and invite friends and family to donate.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Volunteer With Us</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Give your time and skills to support our programs and operations.
                </p>
                <Link href="/contact">
                  <Button variant="outline" size="sm">Contact Us</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Payment Method Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
            <div className="bg-green-600 px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Select Payment Method</h3>
                <p className="text-green-100 text-sm">Donating ${donationAmount}</p>
              </div>
              <button
                onClick={closePaymentModal}
                className="text-white hover:text-green-200 text-2xl font-bold"
                title="Go Back"
              >
                ←
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600 mb-4">Choose how you&apos;d like to pay:</p>
              
              <div className="space-y-3">
                {/* Card / Stripe */}
                <button
                  onClick={() => handlePaymentMethodSelect('card')}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Credit/Debit Card</p>
                    <p className="text-sm text-gray-500">Secure payment via Stripe</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </button>

                {/* Cash App */}
                <button
                  onClick={() => handlePaymentMethodSelect('cashapp')}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💚</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Cash App</p>
                    <p className="text-sm text-gray-500">Pay with Cash App</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </button>

                {/* Bitcoin/Crypto */}
                <button
                  onClick={() => handlePaymentMethodSelect('crypto')}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">₿</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Bitcoin/Crypto</p>
                    <p className="text-sm text-gray-500">Send cryptocurrency</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </button>

                {/* Zelle */}
                <button
                  onClick={() => handlePaymentMethodSelect('zelle')}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl font-bold text-purple-600">Z</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Zelle</p>
                    <p className="text-sm text-gray-500">Instant bank transfer</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </button>

                {/* PayPal */}
                <button
                  onClick={() => handlePaymentMethodSelect('paypal')}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-left"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl font-bold text-blue-700">P</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">PayPal</p>
                    <p className="text-sm text-gray-500">Pay with PayPal</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 flex justify-end">
              <button
                onClick={closePaymentModal}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
