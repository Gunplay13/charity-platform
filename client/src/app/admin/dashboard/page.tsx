'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { isAuthenticated, getAdminUser, getToken, clearAuth, AdminUser } from '@/lib/adminAuth';
import { 
  DollarSign, 
  Users, 
  Megaphone, 
  TrendingUp,
  Loader2
} from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface DashboardStats {
  overview: {
    totalRaised: number;
    totalDonations: number;
    periodRaised: number;
    periodDonations: number;
    totalCampaigns: number;
    activeCampaigns: number;
    totalUsers: number;
  };
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [stats, setStats] = useState<DashboardStats['overview'] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const checkAuth = async () => {
      // Check authentication
      if (!isAuthenticated()) {
        router.push('/admin/login');
        return;
      }

      // Get stored user
      const storedUser = getAdminUser();
      if (storedUser) {
        setUser(storedUser);
      }

      // Fetch profile and dashboard data
      try {
        const token = getToken();
        
        // Fetch profile
        const profileResponse = await fetch(`${API_URL}/admin/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!profileResponse.ok) {
          throw new Error('Failed to fetch profile');
        }

        const profileData = await profileResponse.json();
        
        if (profileData.success && profileData.data) {
          setUser(profileData.data);
        }

        // Fetch dashboard stats
        const dashboardResponse = await fetch(`${API_URL}/admin/dashboard`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (dashboardResponse.ok) {
          const dashboardData = await dashboardResponse.json();
          if (dashboardData.success && dashboardData.data) {
            setStats(dashboardData.data.overview);
          }
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    clearAuth();
    router.push('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
          {error}
        </div>
        <Button onClick={handleLogout}>Return to Login</Button>
      </div>
    );
  }

  const statCards: { title: string; value: string | number; description: string; icon: React.ComponentType<{ className?: string }>; color: string }[] = [
    {
      title: 'Total Raised',
      value: stats ? `$${stats.totalRaised.toLocaleString()}` : '$0',
      description: 'All time donations',
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Total Donations',
      value: stats?.totalDonations || 0,
      description: 'All time count',
      icon: TrendingUp,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Campaigns',
      value: stats?.activeCampaigns || 0,
      description: `${stats?.totalCampaigns || 0} total campaigns`,
      icon: Megaphone,
      color: 'bg-purple-500',
    },
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      description: 'Registered users',
      icon: Users,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Welcome back, {user?.firstName} {user?.lastName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
            {user?.role}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Period Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Last 30 Days</CardTitle>
            <CardDescription>Recent donation activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Raised</span>
                <span className="text-xl font-bold text-green-600">
                  ${stats?.periodRaised?.toLocaleString() || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Donations</span>
                <span className="text-xl font-bold">
                  {stats?.periodDonations || 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common admin tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <a
                href="/admin/campaigns"
                className="block p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <p className="font-medium text-gray-900">Manage Campaigns</p>
                <p className="text-sm text-gray-500">View and edit campaigns</p>
              </a>
              <a
                href="/admin/donations"
                className="block p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <p className="font-medium text-gray-900">View Donations</p>
                <p className="text-sm text-gray-500">Browse all donations</p>
              </a>
              <a
                href="/admin/reports"
                className="block p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <p className="font-medium text-gray-900">Financial Reports</p>
                <p className="text-sm text-gray-500">View and upload reports</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
