"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  Heart, 
  Users, 
  Globe, 
  Award, 
  ArrowRight, 
  CheckCircle,
  Shield,
  Zap
} from 'lucide-react'
import { formatCurrency, formatNumber, calculateProgress } from '@/lib/utils'
import { publicApi } from '@/lib/api'

export default function HomePage() {
  const [campaigns, setCampaigns] = useState<any[]>([])
  const [stats, setStats] = useState<any[]>([])
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [boardMembers, setBoardMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [campaignsRes, statsRes, testimonialsRes, boardRes] = await Promise.all([
          publicApi.getFeaturedTestimonials(),
          publicApi.getImpactStats(),
          publicApi.getFeaturedTestimonials(),
          publicApi.getBoardMembers(),
        ])
        setCampaigns(campaignsRes.data.data || [])
        setStats(statsRes.data.data || [])
        setTestimonials(testimonialsRes.data.data || [])
        setBoardMembers(boardRes.data.data || [])
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Making a{' '}
              <span className="text-primary">Difference</span>
              <br />
              Together
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of donors who are transforming lives around the world. 
              Every contribution, no matter the size, creates lasting change.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate">
                <Button size="lg" className="gap-2 text-lg px-8">
                  <Heart className="h-5 w-5" />
                  Donate Now
                </Button>
              </Link>
              <Link href="/campaigns">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Campaigns
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Users, label: 'Lives Impacted', value: '50,000+' },
              { icon: Globe, label: 'Countries Served', value: '45' },
              { icon: Heart, label: 'Active Donors', value: '10,000+' },
              { icon: Award, label: 'Projects Completed', value: '250+' },
            ].map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="mt-4 text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              We believe in a world where everyone has access to basic needs: clean water, 
              quality education, healthcare, and the opportunity to thrive.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Clean Water',
                description: 'Providing access to safe, clean drinking water for communities in need.',
                image: '/images/mission/water.jpg',
              },
              {
                title: 'Quality Education',
                description: 'Ensuring every child has access to quality education and learning resources.',
                image: '/images/mission/education.jpg',
              },
              {
                title: 'Healthcare',
                description: 'Delivering essential healthcare services to underserved communities.',
                image: '/images/mission/healthcare.jpg',
              },
            ].map((item, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="aspect-video relative bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <Globe className="h-16 w-16 opacity-20" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Featured Campaigns</h2>
              <p className="mt-2 text-muted-foreground">Support our active initiatives</p>
            </div>
            <Link href="/campaigns">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.slice(0, 6).map((campaign: any, index: number) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden h-full flex flex-col">
                  <div className="aspect-video relative bg-muted">
                    {campaign.heroImage ? (
                      <Image
                        src={campaign.heroImage}
                        alt={campaign.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        <Heart className="h-12 w-12 opacity-20" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold">{campaign.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground flex-1">
                      {campaign.shortDescription}
                    </p>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">{formatCurrency(campaign.raised)}</span>
                        <span className="text-muted-foreground">of {formatCurrency(campaign.goal)}</span>
                      </div>
                      <Progress value={calculateProgress(campaign.raised, campaign.goal)} />
                      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                        <span>{calculateProgress(campaign.raised, campaign.goal).toFixed(0)}% funded</span>
                        <span>{campaign.donorCount || 0} donors</span>
                      </div>
                    </div>
                    <Link href={`/campaigns/${campaign.slug}`} className="mt-4">
                      <Button className="w-full">Donate</Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Why Give With Us?</h2>
            <p className="mt-4 text-muted-foreground">Transparency, impact, and trust</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: '100% Transparent',
                description: 'Every dollar is tracked. View our public ledger and financial reports.',
              },
              {
                icon: Zap,
                title: 'Real Impact',
                description: 'See the tangible results of your donations through photo galleries and updates.',
              },
              {
                icon: CheckCircle,
                title: 'Verified Campaigns',
                description: 'All campaigns are verified and monitored for compliance and effectiveness.',
              },
            ].map((feature, index) => (
              <Card key={index} className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">What Our Donors Say</h2>
            <p className="mt-4 text-muted-foreground">Join our community of changemakers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial: any, index: number) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-primary" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium">
                      {testimonial.name?.charAt(0) || 'D'}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Board Members Preview */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Meet Our Leadership</h2>
              <p className="mt-2 text-muted-foreground">Guided by experienced professionals</p>
            </div>
            <Link href="/about">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {boardMembers.slice(0, 4).map((member: any, index: number) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-muted overflow-hidden relative">
                  <Image
                    src={member.photo || '/images/board/placeholder.jpg'}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.title}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Make a Difference?</h2>
          <p className="mt-4 text-xl opacity-90">
            Your contribution today can change a life tomorrow. Join us in creating lasting change.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <Heart className="mr-2 h-5 w-5" />
                Donate Now
              </Button>
            </Link>
            <Link href="/campaigns">
              <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Explore Campaigns
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
