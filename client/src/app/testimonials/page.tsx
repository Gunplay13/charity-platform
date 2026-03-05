'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { publicApi } from '@/lib/api';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  isFeatured?: boolean;
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await publicApi.getTestimonials();
        setTestimonials(response.data.data || []);
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">Testimonials</h1>
          <p className="mt-4 text-xl opacity-90">
            Hear from our donors and the communities we serve
          </p>
        </div>
      </div>

      {/* Featured Testimonial */}
      {testimonials.filter(t => t.isFeatured).length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold">Featured Stories</h2>
            </div>
            <Card className="bg-primary/5 border-none shadow-none">
              <CardContent className="p-8">
                <Quote className="h-12 w-12 text-primary/30 mb-4" />
                <blockquote className="text-xl md:text-2xl italic text-center mb-6">
                  &ldquo;{testimonials.find(t => t.isFeatured)?.content}&rdquo;
                </blockquote>
                <div className="text-center">
                  <div className="font-semibold">{testimonials.find(t => t.isFeatured)?.name}</div>
                  <div className="text-gray-500 text-sm">{testimonials.find(t => t.isFeatured)?.role}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* All Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">What Our Donors Say</h2>
            <p className="mt-2 text-gray-600">Join our community of changemakers</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No testimonials yet. Be the first to share your experience!
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="flex flex-col">
                  <CardContent className="p-6 flex-1">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < testimonial.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <blockquote className="text-gray-600 mb-4 flex-1">
                      &ldquo;{testimonial.content}&rdquo;
                    </blockquote>
                    <div className="border-t pt-4">
                      <div className="font-semibold">{testimonial.name}</div>
                      {testimonial.role && (
                        <div className="text-sm text-gray-500">{testimonial.role}</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold">Share Your Story</h2>
          <p className="mt-2 opacity-90">
            Have you made a donation? We&apos;d love to hear about your experience.
          </p>
          <Button 
            variant="secondary" 
            size="lg" 
            className="mt-6"
            onClick={() => window.location.href = 'mailto:contact@charityplatform.org'}
          >
            Contact Us
          </Button>
        </div>
      </section>
    </div>
  );
}
