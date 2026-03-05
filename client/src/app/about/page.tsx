'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { publicApi } from '@/lib/api';
import { Users, Globe, Heart, Award, ArrowLeft, Target, TrendingUp, HandHeart } from 'lucide-react';

interface BoardMember {
  id: string;
  name: string;
  title: string;
  bio?: string;
  photo?: string;
}

export default function AboutPage() {
  const [boardMembers, setBoardMembers] = useState<BoardMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await publicApi.getBoardMembers();
        setBoardMembers(response.data.data || []);
      } catch (error) {
        console.error('Error fetching board members:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach every challenge with empathy and understanding, putting the needs of others first.',
    },
    {
      icon: Globe,
      title: 'Impact',
      description: 'We focus on creating sustainable, long-term solutions that transform communities.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in the power of collective action to create meaningful change.',
    },
    {
      icon: Award,
      title: 'Integrity',
      description: 'We maintain transparency and accountability in all our operations and communications.',
    },
  ];

  const impactStats = [
    { value: '50,000+', label: 'Lives Impacted', icon: Users },
    { value: '45', label: 'Countries Served', icon: Globe },
    { value: '10,000+', label: 'Active Donors', icon: HandHeart },
    { value: '250+', label: 'Projects Completed', icon: Target },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Modern styled */}
      <div className="relative bg-gradient-to-r from-green-700 to-green-900 py-16 md:py-24 overflow-hidden">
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
          <h1 className="text-3xl md:text-5xl font-bold text-white">About Us</h1>
          <p className="mt-4 text-lg md:text-xl text-green-100 max-w-3xl mx-auto">
            We are dedicated to making a lasting difference in the lives of those who need it most
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe in a world where everyone has access to basic needs: clean water, 
                quality education, healthcare, and the opportunity to thrive. Our mission is to 
                connect compassionate donors with impactful causes, creating lasting change together.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through transparency, accountability, and community engagement, we ensure that 
                every donation creates real, measurable impact in the lives of those we serve.
              </p>
            </div>
            <div className="relative h-64 md:h-80 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Globe className="h-24 w-24 text-green-300" />
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-green-300/30 rounded-full" />
              <div className="absolute bottom-8 left-8 w-12 h-12 bg-green-400/30 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Values</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300 border-gray-100">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-green-100 rounded-full">
                    <value.icon className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-green-700 to-green-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Our Impact</h2>
            <p className="mt-4 text-green-100 max-w-2xl mx-auto">
              Together with our donors and partners, we have made a significant difference
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-4">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-green-200 mt-2 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board Members Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Meet Our Leadership</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Guided by experienced professionals dedicated to our mission
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
            </div>
          ) : boardMembers.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-xl">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p>Board members information coming soon</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {boardMembers.map((member) => (
                <Card key={member.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-gray-100">
                  <div className="aspect-square relative bg-gray-100">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                        <Users className="h-12 w-12 text-gray-300" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-500">{member.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Join Us in Making a Difference</h2>
          <p className="mt-4 text-lg text-gray-600">
            Your support can help us continue our mission
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="text-base bg-green-600 hover:bg-green-700">
                <Heart className="mr-2 h-5 w-5" />
                Donate Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-base">
                Contact Us
                <ArrowLeft className="ml-2 h-5 w-5 rotate-180" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
