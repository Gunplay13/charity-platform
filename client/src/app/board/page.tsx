'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { publicApi } from '@/lib/api';
import { Users, ArrowLeft, Linkedin, Twitter, Mail, ExternalLink } from 'lucide-react';

interface BoardMember {
  id: string;
  name: string;
  title: string;
  bio?: string;
  photo?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
}

export default function BoardPage() {
  const [boardMembers, setBoardMembers] = useState<BoardMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBoardMembers = async () => {
      try {
        const response = await publicApi.getBoardMembers();
        setBoardMembers(response.data.data || []);
      } catch (err) {
        console.error('Error fetching board members:', err);
        setError('Failed to load board members');
      } finally {
        setLoading(false);
      }
    };

    fetchBoardMembers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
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
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/10 rounded-full">
              <Users className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Our Board of Directors</h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Meet the dedicated leaders who guide our organization's mission and ensure accountability
          </p>
        </div>
      </div>

      {/* Board Members Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <div className="bg-red-50 text-red-600 px-6 py-4 rounded-lg inline-block">
                <p>{error}</p>
              </div>
            </div>
          ) : boardMembers.length === 0 ? (
            <div className="text-center py-20">
              <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Board member information will be available soon.</p>
              <p className="text-gray-400 mt-2">Please check back later.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {boardMembers.map((member) => (
                  <Card key={member.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-gray-100 group">
                    {/* Photo */}
                    <div className="aspect-square relative bg-gray-100 overflow-hidden">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
                          <Users className="h-16 w-16 text-green-200" />
                        </div>
                      )}
                    </div>
                    
                    {/* Content */}
                    <CardContent className="p-5">
                      <h3 className="font-bold text-lg text-gray-900 text-center">{member.name}</h3>
                      <p className="text-green-600 text-sm text-center font-medium mt-1">{member.title}</p>
                      
                      {member.bio && (
                        <p className="text-gray-500 text-sm mt-3 line-clamp-3 text-center">
                          {member.bio}
                        </p>
                      )}
                      
                      {/* Social Links */}
                      <div className="flex justify-center gap-3 mt-4 pt-4 border-t border-gray-100">
                        {member.linkedin && (
                          <a 
                            href={member.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-blue-600 transition-colors p-1"
                            title="LinkedIn"
                          >
                            <Linkedin className="h-5 w-5" />
                          </a>
                        )}
                        {member.twitter && (
                          <a 
                            href={member.twitter} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-sky-500 transition-colors p-1"
                            title="Twitter"
                          >
                            <Twitter className="h-5 w-5" />
                          </a>
                        )}
                        {member.email && (
                          <a 
                            href={`mailto:${member.email}`}
                            className="text-gray-400 hover:text-green-600 transition-colors p-1"
                            title="Email"
                          >
                            <Mail className="h-5 w-5" />
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Interested in Joining Our Board?</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We're always looking for passionate individuals who share our mission to make a difference.
          </p>
          <div className="mt-8">
            <Link 
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
            >
              Contact Us
              <ExternalLink className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
