import { useAuth } from '@/hooks/useAuth';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function Admin() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [paymentsEnabled, setPaymentsEnabled] = useState(false);
  const [monthlyPrice, setMonthlyPrice] = useState('0');
  const [analysisLimit, setAnalysisLimit] = useState('0');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/payment-settings');
        if (response.ok) {
          const settings = await response.json();
          setPaymentsEnabled(settings.paymentsEnabled === 'true');
          setMonthlyPrice(settings.monthlyPrice);
          setAnalysisLimit(settings.analysisLimit?.toString() || '0');
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
        toast({
          title: 'Error',
          description: 'Failed to load payment settings',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.isAdmin === 'true') {
      fetchSettings();
    }
  }, [user, toast]);

  if (!user || user.isAdmin !== 'true') {
    return (
      <div className="flex items-center justify-center h-screen text-center space-y-4">
        <div>
          <h2 className="text-2xl font-bold">Access Denied</h2>
          <p className="text-muted-foreground">You don't have permission to access this page</p>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/payment-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentsEnabled,
          monthlyPrice,
          analysisLimit: parseInt(analysisLimit),
        }),
      });

      if (!response.ok) throw new Error('Failed to save settings');

      toast({
        title: 'Settings Saved',
        description: 'Payment settings have been updated successfully.',
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: 'Error',
        description: 'Failed to save payment settings',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="animate-in slide-in-from-right duration-500 pb-8">
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft />
          </Button>
        </Link>
        <span className="font-semibold">Admin Panel</span>
        <div className="w-10" />
      </div>

      <div className="px-6 py-6 max-w-2xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Payment Settings</h1>
          <p className="text-muted-foreground">Configure how users can access Sentinel</p>
        </div>

        <div className="bg-card border border-white/5 rounded-lg p-6 space-y-6">
          {/* Enable/Disable Payments */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-semibold">Payments</Label>
                <p className="text-sm text-muted-foreground">
                  {paymentsEnabled ? 'Payments are enabled - users must pay to use the service' : 'Payments are disabled - the service is free'}
                </p>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={paymentsEnabled}
                  onChange={(e) => setPaymentsEnabled(e.target.checked)}
                  className="w-5 h-5 rounded"
                  data-testid="checkbox-payments-enabled"
                />
                <span className="text-sm">{paymentsEnabled ? 'Enabled' : 'Disabled'}</span>
              </label>
            </div>
          </div>

          {paymentsEnabled && (
            <>
              {/* Monthly Price */}
              <div className="space-y-2">
                <Label htmlFor="monthly-price" className="text-sm font-semibold">
                  Monthly Price (USD)
                </Label>
                <Input
                  id="monthly-price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={monthlyPrice}
                  onChange={(e) => setMonthlyPrice(e.target.value)}
                  className="bg-card border-white/10"
                  data-testid="input-monthly-price"
                />
                <p className="text-xs text-muted-foreground">How much users pay per month</p>
              </div>

              {/* Analysis Limit */}
              <div className="space-y-2">
                <Label htmlFor="analysis-limit" className="text-sm font-semibold">
                  Analysis Limit per Month
                </Label>
                <Input
                  id="analysis-limit"
                  type="number"
                  min="0"
                  value={analysisLimit}
                  onChange={(e) => setAnalysisLimit(e.target.value)}
                  className="bg-card border-white/10"
                  data-testid="input-analysis-limit"
                />
                <p className="text-xs text-muted-foreground">0 = unlimited analyses</p>
              </div>
            </>
          )}

          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full"
            data-testid="button-save-settings"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>

        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 space-y-2">
          <p className="text-sm font-semibold text-blue-400">Current Configuration</p>
          <div className="text-sm space-y-1 text-foreground/80">
            <p>• Payments: <span className="font-semibold">{paymentsEnabled ? 'Enabled' : 'Disabled'}</span></p>
            {paymentsEnabled && (
              <>
                <p>• Monthly Price: <span className="font-semibold">${monthlyPrice}</span></p>
                <p>• Analysis Limit: <span className="font-semibold">{analysisLimit === '0' ? 'Unlimited' : analysisLimit}</span></p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
