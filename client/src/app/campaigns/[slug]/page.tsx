'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { campaignsApi } from '@/lib/api';
import { formatCurrency, calculateProgress } from '@/lib/utils';
import { Heart, Users, Calendar, ArrowLeft, Share2 } from 'lucide-react';

interface Campaign {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  slug: string;
  goal: number;
  raised: number;
  donorCount: number;
  heroImage?: string;
  images?: string[];
  status: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export default function CampaignDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [donationAmount, setDonationAmount] = useState('');
  const [isDonating, setIsDonating] = useState(false);

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const response = await campaignsApi.getBySlug(slug);
        setCampaign(response.data.data);
      } catch (error) {
        console.error('Error fetching campaign:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchCampaign();
    }
  }, [slug]);

  const handleDonate = () => {
    if (campaign && donationAmount) {
      window.location.href = `/donate/${campaign.id}?amount=${donationAmount}`;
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

  const progress = calculateProgress(campaign.raised, campaign.goal);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gray-900">
        {campaign.heroImage ? (
          <Image
            src={campaign.heroImage}
            alt={campaign.title}
            fill
            className="object-cover opacity-50"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700" />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold">{campaign.title}</h1>
            <p className="mt-4 text-xl opacity-90">{campaign.shortDescription}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link href="/campaigns">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Campaigns
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Campaign Image Gallery */}
            {campaign.images && campaign.images.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {campaign.images.slice(0, 4).map((image, index) => (
                  <div key={index} className="aspect-video relative rounded-lg overflow-hidden">
                    <Image src={image} alt={`Campaign image ${index + 1}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}

            {/* Campaign Details */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">About This Campaign</h2>
                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: campaign.description }} />
              </CardContent>
            </Card>

            {/* Campaign Info */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-gray-500">Donors</p>
                    <p className="font-semibold">{campaign.donorCount || 0}</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-gray-500">Started</p>
                    <p className="font-semibold">{new Date(campaign.createdAt).toLocaleDateString()}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Donation Card */}
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <p className="text-sm text-gray-500">Raised</p>
                  <p className="text-4xl font-bold text-green-600">{formatCurrency(campaign.raised)}</p>
                  <p className="text-sm text-gray-500">of {formatCurrency(campaign.goal)} goal</p>
                </div>

                <Progress value={progress} className="mb-4" />

                <div className="flex justify-between text-sm text-gray-500 mb-6">
                  <span>{progress.toFixed(0)}% funded</span>
                  <span>{campaign.donorCount || 0} donors</span>
                </div>

                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[25, 50, 100].map((amount) => (
                    <Button
                      key={amount}
                      variant={donationAmount === String(amount) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setDonationAmount(String(amount))}
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">Custom Amount</label>
                  <input
                    type="number"
                    min="1"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={handleDonate}
                  disabled={!donationAmount || isDonating}
                >
                  <Heart className="mr-2 h-5 w-5" />
                  {isDonating ? 'Processing...' : 'Donate Now'}
                </Button>

                <div className="mt-4 flex gap-2">
                  <Button variant="outline" className="flex-1" size="sm">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Status Badge */}
            <div className="text-center">
              <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${
                campaign.status === 'ACTIVE' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {campaign.status === 'ACTIVE' ? 'Active Campaign' : 'Completed'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
