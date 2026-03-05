'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { campaignsApi, donationsApi, paymentsApi } from '@/lib/api';
import { ArrowLeft, CreditCard, Wallet, CheckCircle } from 'lucide-react';

interface Campaign {
  id: string;
  title: string;
  shortDescription: string;
  heroImage?: string;
  goal: number;
  raised: number;
}

export default function DonatePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const campaignId = params.campaignId as string;
  
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState(searchParams.get('amount') || '');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const response = await campaignsApi.getAll();
        const found = (response.data.data || []).find((c: Campaign) => c.id === campaignId);
        setCampaign(found || null);
      } catch (error) {
        console.error('Error fetching campaign:', error);
      } finally {
        setLoading(false);
      }
    };

    if (campaignId) {
      fetchCampaign();
    }
  }, [campaignId]);

  const handleDonate = async () => {
    if (!amount || !donorEmail) return;
    
    setIsProcessing(true);
    try {
      // Create Stripe checkout session
      const response = await paymentsApi.createStripeCheckoutSession({
        amount: parseFloat(amount),
        campaignId: campaignId,
        campaignTitle: campaign?.title || 'Campaign',
        isGeneralFund: false,
      });

      if (response.data.success && response.data.data.url) {
        // Redirect to Stripe Checkout
        window.location.href = response.data.data.url;
      } else {
        alert('Failed to create checkout session. Please try again.');
      }
      
    } catch (error) {
      console.error('Error processing donation:', error);
      alert('Failed to process donation. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Campaign not found</h2>
          <Link href="/campaigns">
            <Button className="mt-4">Browse Campaigns</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href={`/campaigns/${campaign.id}`}>
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Campaign
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardContent className="p-6">
                <h1 className="text-2xl font-bold">{campaign.title}</h1>
                <p className="text-gray-500 mt-2">{campaign.shortDescription}</p>
                
                {campaign.heroImage && (
                  <div className="mt-4 relative h-48 rounded-lg overflow-hidden">
                    <Image 
                      src={campaign.heroImage} 
                      alt={campaign.title} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Make a Donation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Amount</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 25, 50, 100, 250, 500].map((amt) => (
                      <Button
                        key={amt}
                        variant={amount === String(amt) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setAmount(String(amt))}
                      >
                        ${amt}
                      </Button>
                    ))}
                  </div>
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={amount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
                    min="1"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Payment Method</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={paymentMethod === 'card' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setPaymentMethod('card')}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Card
                    </Button>
                    <Button
                      variant={paymentMethod === 'crypto' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setPaymentMethod('crypto')}
                    >
                      <Wallet className="mr-2 h-4 w-4" />
                      Crypto
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium">Name (optional)</label>
                    <input
                      id="name"
                      type="text"
                      value={donorName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDonorName(e.target.value)}
                      placeholder="Your name"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium">Email *</label>
                    <input
                      id="email"
                      type="email"
                      value={donorEmail}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDonorEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-medium">Message (optional)</label>
                    <input
                      id="message"
                      type="text"
                      value={message}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
                      placeholder="Leave a message of support"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="anonymous"
                      checked={isAnonymous}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIsAnonymous(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="anonymous" className="text-sm font-normal">
                      Make this donation anonymous
                    </label>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={handleDonate}
                  disabled={!amount || !donorEmail || isProcessing}
                >
                  {isProcessing ? 'Processing...' : `Donate $${amount || 0}`}
                </Button>

                <p className="text-xs text-center text-gray-500">
                  Your donation is tax-deductible. You will receive a receipt via email.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
