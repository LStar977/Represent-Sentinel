import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { BarChart3, Users, FileText } from 'lucide-react';
import { useLocation } from 'wouter';

interface AnalyticsData {
  totalUsers: number;
  totalAnalyzed: number;
  users: Array<{
    email: string;
    name: string;
    isPaid: boolean;
    isAdmin: boolean;
    createdAt: string;
  }>;
}

export default function Analytics() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Redirect if not admin
    if (user && user.isAdmin !== 'true') {
      setLocation('/');
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch('/api/analytics');
        if (response.ok) {
          const data = await response.json();
          setAnalytics(data);
        }
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.isAdmin === 'true') {
      fetchAnalytics();
    }
  }, [user, setLocation]);

  if (loading) {
    return <div className="p-6 text-center text-muted-foreground">Loading analytics...</div>;
  }

  if (!analytics) {
    return <div className="p-6 text-center text-muted-foreground">Failed to load analytics</div>;
  }

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl pb-4 pt-6 px-6 lg:px-12 border-b border-white/5">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight" data-testid="text-page-title">Analytics</h1>
      </div>

      <div className="p-6 lg:px-12 space-y-8 max-w-6xl lg:mx-auto">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-white/5 rounded-xl p-6 space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <Users className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Total Users</span>
            </div>
            <p className="text-3xl font-bold" data-testid="text-total-users">{analytics.totalUsers}</p>
            <p className="text-xs text-muted-foreground">Registered accounts</p>
          </div>

          <div className="bg-card border border-white/5 rounded-xl p-6 space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <FileText className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Texts Analyzed</span>
            </div>
            <p className="text-3xl font-bold" data-testid="text-total-analyzed">{analytics.totalAnalyzed}</p>
            <p className="text-xs text-muted-foreground">Total analyses completed</p>
          </div>

          <div className="bg-card border border-white/5 rounded-xl p-6 space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <BarChart3 className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Paid Users</span>
            </div>
            <p className="text-3xl font-bold" data-testid="text-paid-users">{analytics.users.filter(u => u.isPaid).length}</p>
            <p className="text-xs text-muted-foreground">Active subscriptions</p>
          </div>
        </div>

        {/* Users List */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Users className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">User Directory</h3>
          </div>
          <div className="bg-card border border-white/5 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2.5">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.users.map((u, idx) => (
                    <tr key={u.email} className={idx !== analytics.users.length - 1 ? "border-b border-white/5" : ""}>
                      <td className="px-6 py-3 text-sm text-foreground font-mono" data-testid={`text-email-${idx}`}>{u.email}</td>
                      <td className="px-6 py-3 text-sm text-muted-foreground">{u.name}</td>
                      <td className="px-6 py-3 text-sm">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${u.isPaid ? 'bg-green-500/10 text-green-500' : 'bg-muted/50 text-muted-foreground'}`} data-testid={`text-status-${idx}`}>
                          {u.isPaid ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${u.isAdmin ? 'bg-primary/10 text-primary' : 'bg-white/5 text-muted-foreground'}`} data-testid={`text-role-${idx}`}>
                          {u.isAdmin ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm text-muted-foreground" data-testid={`text-joined-${idx}`}>{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
