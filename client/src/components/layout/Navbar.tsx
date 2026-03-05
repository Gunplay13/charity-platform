"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, Heart, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Campaigns', href: '/campaigns' },
  { name: 'Transparency', href: '/transparency' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check if we're on the home page with hero
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    
    // Check if user is logged in
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        // When scrolled or not on home page, use solid/blurred background
        scrolled || !isHomePage
          ? 'bg-background/95 backdrop-blur-md shadow-sm border-b'
          : 'bg-transparent',
        // Add padding-top when on home page to account for hero section
        isHomePage && !scrolled ? 'pt-4' : 'py-3'
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 group-hover:bg-green-700 transition-colors">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <span className={cn(
              "text-lg font-bold transition-colors",
              scrolled || !isHomePage ? 'text-foreground' : 'text-white'
            )}>
              Charity Platform
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  pathname === item.href
                    ? 'text-green-600 bg-green-50'
                    : scrolled || !isHomePage 
                      ? 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA & Theme Toggle */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/donate">
              <Button 
                size="sm" 
                className={cn(
                  "gap-2",
                  scrolled || !isHomePage 
                    ? '' 
                    : 'bg-green-600 hover:bg-green-700 border-0'
                )}
              >
                <Globe className="h-4 w-4" />
                Donate Now
              </Button>
            </Link>
            {isLoggedIn ? (
              <Link href="/admin/dashboard">
                <Button 
                  variant={scrolled || !isHomePage ? "outline" : "ghost"} 
                  size="sm"
                  className={scrolled || !isHomePage ? '' : 'text-white border-white/30 hover:bg-white/10'}
                >
                  Dashboard
                </Button>
              </Link>
            ) : (
              <Link href="/admin/login">
                <Button 
                  variant={scrolled || !isHomePage ? "ghost" : "ghost"} 
                  size="sm"
                  className={scrolled || !isHomePage ? '' : 'text-white'}
                >
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className={cn(
              "md:hidden p-2 rounded-md",
              scrolled || !isHomePage ? '' : 'text-white'
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 bg-background rounded-lg shadow-lg p-4 border">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'px-4 py-3 text-base font-medium rounded-md transition-colors',
                    pathname === item.href
                      ? 'text-green-600 bg-green-50'
                      : 'text-foreground hover:bg-muted'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Link href="/donate" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <Globe className="h-4 w-4 mr-2" />
                    Donate Now
                  </Button>
                </Link>
                {isLoggedIn ? (
                  <Link href="/admin/dashboard" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Link href="/admin/login" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
