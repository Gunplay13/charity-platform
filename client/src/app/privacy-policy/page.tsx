"use client"

import Link from 'next/link'
import { ArrowLeft, Shield, Lock, Eye, Mail, Phone, MapPin } from 'lucide-react'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-700 to-green-900 py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC41Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')]" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link 
            href="/" 
            className="inline-flex items-center text-green-200 hover:text-white mb-6 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/10 rounded-full">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="mt-4 text-lg text-green-100">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="mt-2 text-sm text-green-200">
            Last updated: January 2025
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {/* Information We Collect */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Eye className="h-5 w-5 text-green-600" />
              Information We Collect
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We collect information you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Name and contact information when you register, donate, or contact us</li>
                <li>Payment information for donations (processed securely through Stripe)</li>
                <li>Communication preferences</li>
                <li>Information you provide when participating in surveys or feedback</li>
              </ul>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">How We Use Information</h2>
            <div className="space-y-4 text-gray-600">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Process your donations and send receipts</li>
                <li>Communicate with you about our programs and campaigns</li>
                <li>Provide customer support</li>
                <li>Comply with legal obligations</li>
                <li>Improve our services</li>
              </ul>
            </div>
          </section>

          {/* Information Sharing */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Information Sharing</h2>
            <div className="space-y-4 text-gray-600">
              <p>We do not sell, trade, or otherwise transfer your personal information to outside parties except:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Trusted third parties who assist us in operating our website and conducting our mission</li>
                <li>When required by law or to protect our rights</li>
              </ul>
              <p className="mt-4">Your payment information is never shared with third parties for marketing purposes.</p>
            </div>
          </section>

          {/* Data Security */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Lock className="h-5 w-5 text-green-600" />
              Data Security
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We implement appropriate security measures to protect your personal information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>SSL encryption for all data transmission</li>
                <li>Secure payment processing through Stripe</li>
                <li>Regular security assessments</li>
                <li>Limited access to personal information</li>
              </ul>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Cookies</h2>
            <div className="space-y-4 text-gray-600">
              <p>We use cookies to enhance your experience. You can choose to disable cookies through your browser settings, but this may affect your ability to use some features of our website.</p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <div className="space-y-4 text-gray-600">
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of communications</li>
              </ul>
            </div>
          </section>

          {/* Contact Us */}
          <section className="bg-green-50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <div className="space-y-2 text-gray-700">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-green-600" />
                privacy@charityplatform.org
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-green-600" />
                +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-green-600" />
                123 Charity Lane, New York, NY 10001
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
