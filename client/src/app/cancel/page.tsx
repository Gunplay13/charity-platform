'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { XCircle, Heart, ArrowLeft, Home } from 'lucide-react';

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 pb-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center">
              <XCircle className="h-12 w-12 text-gray-500" />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Donation Cancelled
          </h1>
          
          <p className="text-gray-600 mb-6">
            Your donation was cancelled and no charges have been made to your account. 
            We hope you'll consider supporting our cause in the future.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Heart className="h-5 w-5" />
              <span className="font-medium">Every contribution makes a difference</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link href="/donate">
              <Button className="w-full gap-2">
                <ArrowLeft className="h-4 w-4" />
                Try Again
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full gap-2">
                <Home className="h-4 w-4" />
                Return Home
              </Button>
            </Link>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            If you experienced any issues, please contact us.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
