"use client"

import Link from 'next/link'
import { ArrowLeft, Shield, FileText, Scale, Gavel } from 'lucide-react'

export default function TermsOfServicePage() {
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
              <Scale className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Terms of Service</h1>
          <p className="mt-4 text-lg text-green-100">
            Please read these terms carefully before using our website and services.
          </p>
          <p className="mt-2 text-sm text-green-200">
            Last updated: January 2025
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {/* Acceptance of Terms */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-green-600" />
              Acceptance of Terms
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this website.</p>
            </div>
          </section>

          {/* Use License */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Use License</h2>
            <div className="space-y-4 text-gray-600">
              <p>Permission is granted to temporarily use this website for personal, non-commercial use only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Transfer the materials to another person</li>
                <li>Attempt to reverse engineer any software on this website</li>
              </ul>
            </div>
          </section>

          {/* Donation Terms */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-600" />
              Donation Terms
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>When you make a donation through our platform:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>All donations are voluntary and non-refundable unless required by law</li>
                <li>Donations are processed securely through Stripe payment processing</li>
                <li>You will receive an email confirmation of your donation</li>
                <li>Donations may be tax-deductible to the extent allowed by law</li>
                <li>We reserve the right to refuse any donation</li>
              </ul>
            </div>
          </section>

          {/* User Contributions */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">User Contributions</h2>
            <div className="space-y-4 text-gray-600">
              <p>Users may contribute content, including testimonials and comments. By submitting content, you:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Grant us the right to use, reproduce, and modify your content</li>
                <li>Represent that you own or have the right to use the content</li>
                <li>Agree that your content will not violate any third-party rights</li>
              </ul>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Disclaimer</h2>
            <div className="space-y-4 text-gray-600">
              <p>The materials on this website are provided "as is". We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including without limitation:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Implied warranties or conditions of merchantability</li>
                <li>Fitness for a particular purpose</li>
                <li>Non-infringement of intellectual property</li>
              </ul>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
            <div className="space-y-4 text-gray-600">
              <p>In no event shall Charity Platform or its affiliates be liable for any damages arising out of the use or inability to use the materials on this website, even if we have been notified of the possibility of such damages.</p>
            </div>
          </section>

          {/* Governing Law -->
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Gavel className="h-5 w-5 text-green-600" />
              Governing Law
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>These terms and conditions are governed by and construed in accordance with the laws of the State of New York, and you irrevocably submit to the exclusive jurisdiction of the state and federal courts located in New York County, New York.</p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-green-50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="space-y-2 text-gray-700">
              <p>Email: legal@charityplatform.org</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Charity Lane, New York, NY 10001</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
