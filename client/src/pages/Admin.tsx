import { useAuth } from '@/hooks/useAuth';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Check } from 'lucide-react';
import { Link } from 'wouter';
import { cn } from '@/lib/utils';

const PRICE_PRESETS = ['0', '5', '10', '20', '50', '100'];
const LIMIT_PRESETS = [0, 10, 50, 100, 500, 1000];

export default function Admin() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [paymentsEnabled, setPaymentsEnabled] = useState(false);
  const [monthlyPrice, setMonthlyPrice] = useState('0');
  const [analysisLimit, setAnalysisLimit] = useState('0');
  const [oneTimePrice, setOneTimePrice] = useState('0');
  const [oneTimeAnalysisCount, setOneTimeAnalysisCount] = useState('100');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/payment-settings');
        if (response.ok) {
          const settings = await response.json();
          setPaymentsEnabled(settings.paymentsEnabled === 'true');
          setMonthlyPrice(settings.monthlyPrice || '0');
          setAnalysisLimit(settings.analysisLimit?.toString() || '0');
          setOneTimePrice(settings.oneTimePrice || '0');
          setOneTimeAnalysisCount(settings.oneTimeAnalysisCount?.toString() || '100');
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

  const handleClaimAdmin = async () => {
    try {
      const response = await fetch('/api/claim-admin', { method: 'POST' });
      if (response.ok) {
        toast({
          title: 'Success',
          description: 'You are now an admin! Refresh the page to see the admin features.',
        });
        window.location.reload();
      } else {
        const error = await response.json();
        toast({
          title: 'Error',
          description: error.message || 'Failed to claim admin status',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to claim admin status',
        variant: 'destructive',
      });
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-center space-y-4">
        <div>
          <h2 className="text-2xl font-bold">Loading...</h2>
        </div>
      </div>
    );
  }

  if (user.isAdmin !== 'true') {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center space-y-6 max-w-md">
          <div>
            <h2 className="text-3xl font-bold mb-2">Admin Panel</h2>
            <p className="text-muted-foreground">No admin account exists yet. Claim admin status to manage payments and view analytics.</p>
          </div>
          <Button 
            onClick={handleClaimAdmin}
            className="w-full"
            data-testid="button-claim-admin"
          >
            Claim Admin Status
          </Button>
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
          oneTimePrice,
          oneTimeAnalysisCount: parseInt(oneTimeAnalysisCount),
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
              {/* Monthly Subscription Section */}
              <div className="space-y-4 border-t border-white/5 pt-6">
                <h3 className="font-semibold text-base">Monthly Subscription</h3>
                
                {/* Monthly Price */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">Select Monthly Price</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {PRICE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setMonthlyPrice(preset)}
                        className={cn(
                          "py-2 px-3 rounded-lg border-2 transition-all font-medium text-sm",
                          monthlyPrice === preset
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-white/10 bg-card hover:border-white/20"
                        )}
                        data-testid={`button-price-${preset}`}
                      >
                        {preset === '0' ? 'Free' : `$${preset}`}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Custom price"
                      value={monthlyPrice}
                      onChange={(e) => setMonthlyPrice(e.target.value)}
                      className="bg-card border-white/10 flex-1"
                      data-testid="input-monthly-price-custom"
                    />
                    <span className="text-muted-foreground flex items-center px-3">USD/mo</span>
                  </div>
                </div>

                {/* Analysis Limit */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">Monthly Analysis Limit</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {LIMIT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setAnalysisLimit(preset.toString())}
                        className={cn(
                          "py-2 px-3 rounded-lg border-2 transition-all font-medium text-sm",
                          analysisLimit === preset.toString()
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-white/10 bg-card hover:border-white/20"
                        )}
                        data-testid={`button-limit-${preset}`}
                      >
                        {preset === 0 ? 'Unlimited' : preset}
                      </button>
                    ))}
                  </div>
                  <Input
                    type="number"
                    min="0"
                    placeholder="Custom limit"
                    value={analysisLimit}
                    onChange={(e) => setAnalysisLimit(e.target.value)}
                    className="bg-card border-white/10"
                    data-testid="input-analysis-limit-custom"
                  />
                </div>
              </div>

              {/* One-Time Purchase Section */}
              <div className="space-y-4 border-t border-white/5 pt-6">
                <h3 className="font-semibold text-base">One-Time Purchase</h3>
                
                {/* One-Time Price */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">One-Time Purchase Price</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {PRICE_PRESETS.map((preset) => (
                      <button
                        key={`onetime-${preset}`}
                        onClick={() => setOneTimePrice(preset)}
                        className={cn(
                          "py-2 px-3 rounded-lg border-2 transition-all font-medium text-sm",
                          oneTimePrice === preset
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-white/10 bg-card hover:border-white/20"
                        )}
                        data-testid={`button-onetime-price-${preset}`}
                      >
                        {preset === '0' ? 'Free' : `$${preset}`}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Custom price"
                      value={oneTimePrice}
                      onChange={(e) => setOneTimePrice(e.target.value)}
                      className="bg-card border-white/10 flex-1"
                      data-testid="input-onetime-price-custom"
                    />
                    <span className="text-muted-foreground flex items-center px-3">USD</span>
                  </div>
                </div>

                {/* One-Time Analysis Count */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">Analyses per Purchase</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 50, 100, 500, 1000, 5000].map((preset) => (
                      <button
                        key={`onetime-count-${preset}`}
                        onClick={() => setOneTimeAnalysisCount(preset.toString())}
                        className={cn(
                          "py-2 px-3 rounded-lg border-2 transition-all font-medium text-sm",
                          oneTimeAnalysisCount === preset.toString()
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-white/10 bg-card hover:border-white/20"
                        )}
                        data-testid={`button-onetime-count-${preset}`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <Input
                    type="number"
                    min="1"
                    placeholder="Custom count"
                    value={oneTimeAnalysisCount}
                    onChange={(e) => setOneTimeAnalysisCount(e.target.value)}
                    className="bg-card border-white/10"
                    data-testid="input-onetime-count-custom"
                  />
                </div>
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

        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 space-y-3">
          <p className="text-sm font-semibold text-blue-400">Current Configuration</p>
          <div className="text-sm space-y-2 text-foreground/80">
            <p>• Payments: <span className="font-semibold">{paymentsEnabled ? 'Enabled' : 'Disabled'}</span></p>
            {paymentsEnabled && (
              <>
                <div className="border-t border-blue-500/20 pt-2 mt-2">
                  <p className="font-semibold text-blue-300 mb-1">Monthly Subscription:</p>
                  <p className="ml-2">• Price: <span className="font-semibold">${monthlyPrice}/month</span></p>
                  <p className="ml-2">• Limit: <span className="font-semibold">{analysisLimit === '0' ? 'Unlimited' : analysisLimit} analyses</span></p>
                </div>
                <div className="border-t border-blue-500/20 pt-2">
                  <p className="font-semibold text-blue-300 mb-1">One-Time Purchase:</p>
                  <p className="ml-2">• Price: <span className="font-semibold">${oneTimePrice}</span></p>
                  <p className="ml-2">• Includes: <span className="font-semibold">{oneTimeAnalysisCount} analyses</span></p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
