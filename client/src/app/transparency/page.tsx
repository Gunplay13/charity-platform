import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  TrendingUp, 
  DollarSign, 
  Users, 
  FileText, 
  CheckCircle,
  ArrowRight,
  Heart
} from 'lucide-react';

export default function TransparencyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Transparency & Accountability
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            We believe in complete transparency. Every dollar you donate is tracked, 
            reported, and makes a measurable impact.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardContent className="p-6 text-center">
              <DollarSign className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <p className="text-3xl font-bold">$2.5M+</p>
              <p className="text-gray-500">Total Raised</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <p className="text-3xl font-bold">50,000+</p>
              <p className="text-gray-500">Lives Impacted</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <p className="text-3xl font-bold">92%</p>
              <p className="text-gray-500">Goes to Programs</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <p className="text-3xl font-bold">4.5★</p>
              <p className="text-gray-500">Charity Rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Financial Transparency Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            How Your Donations Are Used
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Program Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Direct Program Funding</span>
                      <span className="text-green-600 font-bold">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Program Support</span>
                      <span className="text-green-600 font-bold">7%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{ width: '7%' }}></div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    92% of all donations go directly to funding our charitable programs and projects worldwide.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  Operational Costs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Fundraising</span>
                      <span className="text-blue-600 font-bold">5%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blue-600 h-3 rounded-full" style={{ width: '5%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Administration</span>
                      <span className="text-blue-600 font-bold">3%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blue-600 h-3 rounded-full" style={{ width: '3%' }}></div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    We keep operational costs low to maximize the impact of your donations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Certifications & Audits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Certifications & Audits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Annual Audit</h3>
                <p className="text-gray-500 text-sm">
                  Our finances are independently audited annually by certified public accountants.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">501(c)(3) Nonprofit</h3>
                <p className="text-gray-500 text-sm">
                  We are a registered 501(c)(3) nonprofit organization. Your donation is tax-deductible.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">GuideStar Platinum</h3>
                <p className="text-gray-500 text-sm">
                  We have earned GuideStar's highest transparency rating for our commitment to openness.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Financial Reports */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Financial Reports
          </h2>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="font-medium">Annual Report 2023</p>
                      <p className="text-sm text-gray-500">Complete financial overview</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Download PDF
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="font-medium">Q4 2023 Financial Statement</p>
                      <p className="text-sm text-gray-500">Quarterly breakdown</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Download PDF
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="font-medium">Impact Report 2023</p>
                      <p className="text-sm text-gray-500">Program outcomes & metrics</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Download PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-8">
              <Heart className="h-12 w-12 mx-auto text-green-600 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Make a Difference?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Your donation directly supports our programs and helps create lasting change 
                in communities around the world. Every contribution, no matter the size, makes an impact.
              </p>
              <Link href="/donate">
                <Button size="lg" className="gap-2">
                  Donate Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
