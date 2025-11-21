import { useSentinel } from '@/lib/store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Settings as SettingsIcon, User, Globe, CreditCard, Check } from 'lucide-react';
import { MOCK_CATEGORIES } from '@/lib/data';
import logo from '@/assets/logo.png';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface SubscriptionInfo {
  isPaid: boolean;
  hasSubscription: boolean;
  monthlyPrice?: string;
  analysisLimit?: number;
  oneTimeAnalysisCount?: number;
}

export default function SettingsPage() {
  const { settings, updateSettings } = useSentinel();
  const { user } = useAuth();
  const { toast } = useToast();
  const [subscriptionInfo, setSubscriptionInfo] = useState<SubscriptionInfo | null>(null);
  const [localWeights, setLocalWeights] = useState<Record<string, number>>(settings.categoryWeights || {});
  const [localOrgName, setLocalOrgName] = useState<string>(settings.organizationName || '');
  const [localJurisdiction, setLocalJurisdiction] = useState<string>(settings.defaultJurisdiction || 'United States');
  const [weightsSaved, setWeightsSaved] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    const fetchSubscriptionInfo = async () => {
      try {
        // First verify subscription status with Stripe
        await fetch('/api/verify-subscription', { method: 'POST' });
        
        // Then fetch the updated subscription info
        const response = await fetch('/api/subscription-info');
        if (response.ok) {
          setSubscriptionInfo(await response.json());
        }
      } catch (error) {
        console.error('Error fetching subscription info:', error);
      }
    };
    fetchSubscriptionInfo();
  }, []);

  // Initialize organization name with user email on first load
  useEffect(() => {
    if (user && user.email) {
      // Only set to email if it's still the default
      if (localOrgName === 'Represent Labs' || !localOrgName) {
        setLocalOrgName(user.email);
        updateSettings({ organizationName: user.email });
      }
    }
  }, [user, localOrgName]);

  const handleSaveWeights = () => {
    updateSettings({ categoryWeights: localWeights });
    setWeightsSaved(true);
    toast({
      title: "Engine Weights Saved",
      description: "Your analysis weights have been updated.",
    });
    setTimeout(() => setWeightsSaved(false), 2000);
  };

  const handleSaveProfile = () => {
    updateSettings({ 
      organizationName: localOrgName,
      defaultJurisdiction: localJurisdiction,
    });
    setProfileSaved(true);
    toast({
      title: "Profile Settings Saved",
      description: "Your profile has been updated successfully.",
    });
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleManageSubscription = async () => {
    try {
      const response = await fetch('/api/create-portal-session', { method: 'POST' });
      if (response.ok) {
        const { url } = await response.json();
        window.location.href = url;
      } else {
        toast({
          title: "Error",
          description: "Failed to open subscription management",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to manage subscription",
        variant: "destructive",
      });
    }
  };

  // Display a subset of categories for the mock settings to avoid clutter
  const categoriesToDisplay = MOCK_CATEGORIES.slice(0, 5);

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl pb-4 pt-6 px-6 lg:px-12 border-b border-white/5">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight" data-testid="text-page-title">Settings</h1>
      </div>

      <div className="p-6 lg:px-12 space-y-8 max-w-4xl lg:mx-auto">
        {/* Subscription */}
        {subscriptionInfo && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <CreditCard className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-wider">Subscription</h3>
            </div>
            <div className="border border-primary/30 rounded-lg p-4 bg-primary/5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Status</span>
                <span className={`text-sm font-semibold ${subscriptionInfo.isPaid ? 'text-green-500' : 'text-muted-foreground'}`} data-testid="text-subscription-status">
                  {subscriptionInfo.isPaid ? 'Active' : 'Inactive'}
                </span>
              </div>
              {subscriptionInfo.hasSubscription && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Plan Type</span>
                  <span className="text-sm font-semibold" data-testid="text-subscription-type">Monthly - ${subscriptionInfo.monthlyPrice}/month</span>
                </div>
              )}
              {!subscriptionInfo.isPaid && (
                <p className="text-xs text-muted-foreground">
                  Purchase a subscription to access governance analysis.
                </p>
              )}
              {subscriptionInfo.isPaid && subscriptionInfo.hasSubscription && (
                <Button 
                  onClick={handleManageSubscription}
                  variant="outline"
                  className="w-full mt-4"
                  data-testid="button-manage-subscription"
                >
                  Manage Subscription
                </Button>
              )}
            </div>
          </section>
        )}

        {/* Organization */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <User className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Profile</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Organization Name</Label>
              <Input 
                value={localOrgName}
                onChange={(e) => setLocalOrgName(e.target.value)}
                className="bg-card border-white/10"
                data-testid="input-organization"
              />
            </div>
            <div className="space-y-2">
              <Label>Default Jurisdiction</Label>
              <Select 
                value={localJurisdiction} 
                onValueChange={(val) => setLocalJurisdiction(val)}
              >
                <SelectTrigger className="bg-card border-white/10" data-testid="select-jurisdiction">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="United States">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="European Union">European Union</SelectItem>
                  <SelectItem value="Global">Global (UN Standards)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button 
            onClick={handleSaveProfile}
            className="w-full mt-4"
            data-testid="button-save-profile"
          >
            {profileSaved ? (
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Saved
              </span>
            ) : (
              'Save Profile Settings'
            )}
          </Button>
        </section>

        {/* Weights */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <SettingsIcon className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Engine Weights</h3>
          </div>
          <div className="p-4 bg-card/50 rounded-xl border border-white/5 space-y-6">
            {categoriesToDisplay.map((label) => (
              <div key={label} className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span className="truncate max-w-[200px]">{label}</span>
                  <span className="font-mono text-primary">{((localWeights[label] || 0.9) * 100).toFixed(0)}%</span>
                </div>
                <Slider 
                  value={[(localWeights[label] || 0.9) * 100]} 
                  max={100} 
                  step={1} 
                  className="py-1"
                  onValueChange={(val) => setLocalWeights(prev => ({ ...prev, [label]: val[0] / 100 }))}
                  data-testid={`slider-weight-${label}`}
                />
              </div>
            ))}
            <p className="text-[10px] text-muted-foreground/50 italic pt-2">
              * Weights adjust the sensitivity of the analysis engine.
            </p>
            <Button 
              onClick={handleSaveWeights}
              className="w-full mt-4"
              data-testid="button-save-weights"
            >
              {weightsSaved ? (
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Saved
                </span>
              ) : (
                'Save Engine Weights'
              )}
            </Button>
          </div>
        </section>

        {/* Preferences */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Globe className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Preferences</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="detailed-breakdown" className="flex flex-col gap-1">
                <span>Detailed Breakdown</span>
                <span className="font-normal text-xs text-muted-foreground">Show granular principle scores</span>
              </Label>
              <Switch 
                id="detailed-breakdown"
                checked={settings.showDetailedBreakdown}
                onCheckedChange={(c) => updateSettings({ 
                  showDetailedBreakdown: c,
                  ...(c && { showSimplifiedVerdicts: false })
                })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="simplified-verdict" className="flex flex-col gap-1">
                <span>Simplified Verdicts</span>
                <span className="font-normal text-xs text-muted-foreground">Use only Pass/Fail labels</span>
              </Label>
              <Switch 
                id="simplified-verdict"
                checked={settings.showSimplifiedVerdicts}
                onCheckedChange={(c) => updateSettings({ 
                  showSimplifiedVerdicts: c,
                  ...(c && { showDetailedBreakdown: false })
                })}
              />
            </div>
          </div>
        </section>

        <div className="pt-4">
          <div className="text-center space-y-3">
            <img src={logo} alt="Represent Logo" className="w-10 h-10 mx-auto opacity-80 rounded-full grayscale hover:grayscale-0 transition-all" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-muted-foreground">SENTINEL v0.2.0-beta</p>
              <p className="text-[10px] text-muted-foreground/50">Powered by Represent Labs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
