'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { campaignsApi, publicApi } from '@/lib/api';
import { formatCurrency, calculateProgress } from '@/lib/utils';
import { Heart, Search, ArrowLeft } from 'lucide-react';

interface Campaign {
  id: string;
  title: string;
  shortDescription: string;
  slug: string;
  goal: number;
  raised: number;
  donorCount: number;
  heroImage?: string;
  status: string;
}

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await campaignsApi.getAll();
        setCampaigns(response.data.data || []);
      } catch (error) {
        console.error('Error fetching campaigns:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.shortDescription?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'active') return matchesSearch && campaign.status === 'ACTIVE';
    if (filter === 'completed') return matchesSearch && campaign.status === 'COMPLETED';
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Modern styled */}
      <div className="relative bg-gradient-to-r from-green-700 to-green-900 py-16 md:py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC41Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link 
            href="/" 
            className="inline-flex items-center text-green-200 hover:text-white mb-6 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Our Campaigns</h1>
          <p className="mt-4 text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Support our initiatives and make a lasting difference in communities around the world
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
          {/* Search */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 flex-wrap justify-center">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              All
            </Button>
            <Button
              variant={filter === 'active' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('active')}
              className={filter === 'active' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              Active
            </Button>
            <Button
              variant={filter === 'completed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('completed')}
              className={filter === 'completed' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              Completed
            </Button>
          </div>
        </div>

        {/* Campaigns Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
            <Heart className="h-16 w-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No campaigns found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign) => (
              <Card key={campaign.id} className="overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300 border-gray-100">
                <div className="aspect-video relative bg-gray-100">
                  {campaign.heroImage ? (
                    <Image
                      src={campaign.heroImage}
                      alt={campaign.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                      <Heart className="h-12 w-12 text-gray-300" />
                    </div>
                  )}
                  {/* Status Badge */}
                  {campaign.status === 'ACTIVE' && (
                    <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                      Active
                    </div>
                  )}
                </div>
                <CardContent className="p-5 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{campaign.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                    {campaign.shortDescription}
                  </p>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-semibold text-gray-900">{formatCurrency(campaign.raised)}</span>
                      <span className="text-gray-500">of {formatCurrency(campaign.goal)}</span>
                    </div>
                    <Progress value={calculateProgress(campaign.raised, campaign.goal)} className="h-2" />
                    <div className="mt-2 flex justify-between text-xs text-gray-500">
                      <span>{calculateProgress(campaign.raised, campaign.goal).toFixed(0)}% funded</span>
                      <span>{campaign.donorCount || 0} donors</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-5 pt-0">
                  <Link href={`/campaigns/${campaign.slug}`} className="w-full">
                    <Button className="w-full bg-green-600 hover:bg-green-700">Donate Now</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
