import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Search, HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="text-center">
        {/* Large 404 Text */}
        <h1 className="text-[150px] font-bold text-gray-200 leading-none select-none">
          404
        </h1>
        
        {/* Error Message */}
        <div className="mt-[-40px] relative z-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Sorry, we couldn't find the page you're looking for. The page might have been moved or deleted.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="gap-2 bg-green-600 hover:bg-green-700">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/campaigns">
              <Button variant="outline" className="gap-2">
                <Search className="h-4 w-4" />
                Browse Campaigns
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="ghost" className="gap-2">
                <HelpCircle className="h-4 w-4" />
                Get Help
              </Button>
            </Link>
          </div>
        </div>

        {/* Additional Help Text */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-400">
            Need assistance?{' '}
            <Link href="/contact" className="text-green-600 hover:text-green-700 font-medium">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
