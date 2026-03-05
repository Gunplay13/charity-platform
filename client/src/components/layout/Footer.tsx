"use client"

import Link from 'next/link'
import { Heart, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">Charity Platform</span>
            </Link>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              Making a difference, one donation at a time. Join us in creating a better world through charitable giving.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-green-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Our Campaigns
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Donate Now
                </Link>
              </li>
              <li>
                <Link href="/transparency" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Transparency
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-green-400">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/support" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Other Ways to Give
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-green-400">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start space-x-3 text-sm text-gray-400">
                <MapPin className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>123 Charity Lane, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <Phone className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <Mail className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span>contact@charityplatform.org</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <Globe className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span>www.charityplatform.org</span>
              </li>
            </ul>
            {/* Donate CTA */}
            <Link href="/donate" className="inline-block mt-6">
              <span className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors cursor-pointer">
                <Heart className="h-4 w-4 mr-2" />
                Donate Now
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-center md:text-left text-sm text-gray-500">
              © {new Date().getFullYear()} Charity Platform. All rights reserved. 
              <span className="mx-2">•</span>
              EIN: 12-3456789
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
              <Link href="/privacy-policy" className="hover:text-gray-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-gray-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="/refund-policy" className="hover:text-gray-400 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
