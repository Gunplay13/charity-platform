"use client"

import Link from 'next/link'
import { ArrowLeft, RefreshCw, Shield, DollarSign, Mail, Phone, MapPin } from 'lucide-react'

export default function RefundPolicyPage() {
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
              <RefreshCw className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Refund Policy</h1>
          <p className="mt-4 text-lg text-green-100">
            Our commitment to transparent and ethical donation practices.
          </p>
          <p className="mt-2 text-sm text-green-200">
            Last updated: January 2025
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {/* Our Commitment */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-600" />
              Our Commitment
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>Charity Platform is committed to responsible stewardship of your donations. We understand that donors want assurance that their contributions are used effectively and ethically.</p>
            </div>
          </section>

          {/* Donation Classification */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Donation Classification</h2>
            <div className="space-y-4 text-gray-600">
              <p>All donations made to Charity Platform are considered charitable contributions and are generally non-refundable. This is because:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Donations are immediately deployed to support our charitable programs</li>
                <li>IRS regulations require us to use donations for charitable purposes</li>
                <li>Administrative costs have already been incurred to process your donation</li>
              </ul>
            </div>
          </section>

          {/* Refund Eligibility */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              When Refunds May Be Considered
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We may consider refunds in the following exceptional circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Duplicate Donations:</strong> If you were charged multiple times for a single donation, we will gladly refund the duplicate amount.</li>
                <li><strong>Unauthorized Transactions:</strong> If you believe your card was used without your authorization, please contact us immediately.</li>
                <li><strong>Technical Errors:</strong> In cases where a technical error resulted in an incorrect donation amount.</li>
              </ul>
            </div>
          </section>

          {/* How to Request */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">How to Request a Refund</h2>
            <div className="space-y-4 text-gray-600">
              <p>To request a refund, please contact us within 30 days of your donation with:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Your full name and email address used for the donation</li>
                <li>Date and amount of donation</li>
                <li>Last 4 digits of the card used</li>
                <li>Reason for the refund request</li>
              </ul>
              <p className="mt-4">We will review your request within 5-7 business days and respond with our decision.</p>
            </div>
          </section>

          {/* Tax Deductibility */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Tax Deductibility</h2>
            <div className="space-y-4 text-gray-600">
              <p>Charity Platform is a registered 501(c)(3) nonprofit organization. Your donations are tax-deductible to the extent allowed by law.</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>EIN: 12-3456789</li>
                <li>We will provide a receipt for your records</li>
                <li>Consult your tax advisor for specific deduction questions</li>
              </ul>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-green-50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Us About Refunds</h2>
            <p className="text-gray-600 mb-4">
              If you have questions about donations or need to request a refund, please contact us:
            </p>
            <div className="space-y-2 text-gray-700">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-green-600" />
                refunds@charityplatform.org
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
