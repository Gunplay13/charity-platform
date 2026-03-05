"use client"

import { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Heart, 
  Copy, 
  Check, 
  QrCode,
  Bitcoin,
  Wallet,
  Mail,
  Shield,
  Gift,
  CreditCard
} from 'lucide-react'

export default function SupportPage() {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  // Demo addresses (replace with actual addresses in production)
  const cashAppTag = "$CharityPlatform"
  const bitcoinAddress = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
  const paypalUrl = "https://paypal.me/charityplatform"

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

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
              <Gift className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Support Our Mission</h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            There are many ways to give. Choose the option that works best for you to make a difference.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Trust Banner */}
        <div className="bg-green-50 border border-green-100 rounded-xl p-6 mb-12">
          <div className="flex items-start gap-4">
            <Shield className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-900">100% of Your Donation Goes to Our Mission</h3>
              <p className="text-green-700 text-sm mt-1">
                All donations support our charitable programs. We are a registered 501(c)(3) nonprofit organization (EIN: 12-3456789). Your generosity creates lasting change in communities around the world.
              </p>
            </div>
          </div>
        </div>

        {/* Payment Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* PayPal Option */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-blue-600 p-6 text-center">
              <CreditCard className="h-10 w-10 text-white mx-auto mb-3" />
              <h3 className="text-white font-bold text-lg">PayPal</h3>
              <p className="text-blue-100 text-sm">Fast & Secure</p>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm mb-6">
                Send your donation securely through PayPal. It's fast, free, and secure.
              </p>
              <a 
                href={paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition-colors"
              >
                Donate with PayPal
              </a>
            </div>
          </div>

          {/* Cash App Option */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-green-600 p-6 text-center">
              <Wallet className="h-10 w-10 text-white mx-auto mb-3" />
              <h3 className="text-white font-bold text-lg">Cash App</h3>
              <p className="text-green-100 text-sm">Instant Transfer</p>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm mb-4">
                Send money instantly using your Cash App.
              </p>
              
              {/* Cash Tag */}
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Cash App Tag</label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-gray-100 text-gray-800 py-2 px-3 rounded-lg text-sm font-mono">
                    {cashAppTag}
                  </code>
                  <button
                    onClick={() => copyToClipboard(cashAppTag, 'cashapp')}
                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    title="Copy to clipboard"
                  >
                    {copiedField === 'cashapp' ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                <QrCode className="h-16 w-16 text-gray-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400">Scan with Cash App</p>
              </div>
            </div>
          </div>

          {/* Bitcoin Option */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-orange-500 p-6 text-center">
              <Bitcoin className="h-10 w-10 text-white mx-auto mb-3" />
              <h3 className="text-white font-bold text-lg">Bitcoin</h3>
              <p className="text-orange-100 text-sm">Cryptocurrency</p>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm mb-4">
                Support us with Bitcoin. Your donation will be converted to support our programs.
              </p>
              
              {/* Bitcoin Address */}
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Bitcoin Address</label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-gray-100 text-gray-800 py-2 px-2 rounded-lg text-xs font-mono break-all">
                    {bitcoinAddress}
                  </code>
                  <button
                    onClick={() => copyToClipboard(bitcoinAddress, 'bitcoin')}
                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                    title="Copy to clipboard"
                  >
                    {copiedField === 'bitcoin' ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                <QrCode className="h-16 w-16 text-gray-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400">Scan with Wallet</p>
              </div>
            </div>
          </div>

        </div>

        {/* Alternative: Stripe Donation */}
        <div className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
          <div className="text-center">
            <Heart className="h-10 w-10 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Prefer Card Payments?</h2>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              You can also donate securely using credit/debit cards through our Stripe-powered donation system.
            </p>
            <Link 
              href="/donate"
              className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Donate with Card
            </Link>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Questions about other donation methods?{' '}
            <Link href="/contact" className="text-green-600 hover:text-green-700 font-medium">
              Contact us
            </Link>
          </p>
        </div>

      </div>
    </div>
  )
}
