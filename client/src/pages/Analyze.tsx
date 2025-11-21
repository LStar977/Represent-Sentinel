import React, { useState, useEffect } from 'react';
import { useSentinel } from '@/lib/store';
import { useLocation } from 'wouter';
import { ChevronRight, Loader2 } from 'lucide-react';
import { IssueType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import logo from '@/assets/logo.png';
import { useAuth } from '@/hooks/useAuth';
import { PaymentModal } from '@/components/PaymentModal';

const ISSUE_TYPES: IssueType[] = ['Law', 'Policy', 'Regulation', 'Executive Order', 'Budget Decision', 'Other'];

export default function Analyze() {
  const { runAnalysis, isLoading, setDraftAnalysis } = useSentinel();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [issueType, setIssueType] = useState<IssueType>('Law');
  const [tags, setTags] = useState('');
  const [paymentRequired, setPaymentRequired] = useState(false);
  const [paymentSettings, setPaymentSettings] = useState<any>(null);

  useEffect(() => {
    const fetchPaymentSettings = async () => {
      try {
        const response = await fetch('/api/payment-settings');
        if (response.ok) {
          const settings = await response.json();
          setPaymentSettings(settings);
        }
      } catch (error) {
        console.error('Error fetching payment settings:', error);
      }
    };
    fetchPaymentSettings();
    // Refetch payment settings every 5 seconds to stay in sync with admin changes
    const interval = setInterval(fetchPaymentSettings, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalyze = async () => {
    if (!title.trim() || !text.trim()) return;

    // Check if payment is required
    if (paymentSettings?.paymentsEnabled === 'true' && user?.isPaid !== 'true') {
      setPaymentRequired(true);
      return;
    }
    
    setDraftAnalysis({ title, text, issueType, tags });
    
    await runAnalysis(
      title, 
      text, 
      issueType, 
      tags.split(',').map(t => t.trim()).filter(Boolean)
    );
    
    setLocation('/result');
  };

  return (
    <div className="px-6 lg:px-12 py-6 lg:py-10 space-y-8 animate-in fade-in duration-500 max-w-4xl lg:mx-auto">
      <header className="space-y-2">
        <div className="flex items-center gap-3 mb-4 lg:hidden">
          <img src={logo} alt="Represent Logo" className="w-10 h-10 rounded-full border border-primary/20" data-testid="img-logo-mobile" />
          <h1 className="text-2xl font-bold tracking-tight">Sentinel</h1>
        </div>
        <h2 className="text-3xl lg:text-4xl font-semibold text-foreground">New Analysis</h2>
        <p className="text-muted-foreground lg:text-lg">Evaluate governance text against core principles.</p>
      </header>

      <div className="space-y-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Issue Type</Label>
            <Select value={issueType} onValueChange={(v) => setIssueType(v as IssueType)}>
              <SelectTrigger className="bg-card border-white/10 h-12 text-base" data-testid="select-issue-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10 text-foreground">
                {ISSUE_TYPES.map(t => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Title</Label>
            <Input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Public Safety Act 2024"
              className="bg-card border-white/10 h-12 text-base placeholder:text-muted-foreground/50"
              data-testid="input-title"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Text to Analyze</Label>
          <Textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste law or policy text here..."
            className="bg-card border-white/10 min-h-[200px] lg:min-h-[300px] text-base leading-relaxed resize-none placeholder:text-muted-foreground/50 p-4"
            data-testid="textarea-text"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Tags</Label>
          <Input 
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Healthcare, Taxation..."
            className="bg-card border-white/10 h-12 text-base placeholder:text-muted-foreground/50"
            data-testid="input-tags"
          />
        </div>

        <Button 
          onClick={handleAnalyze}
          disabled={isLoading || !title || !text}
          className={cn(
            "w-full lg:w-auto lg:px-12 h-14 text-base font-bold tracking-wide shadow-lg shadow-primary/20 transition-all",
            isLoading ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02]"
          )}
          data-testid="button-analyze"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin" /> Analyzing...
            </span>
          ) : (
            "Analyze with Sentinel"
          )}
        </Button>
      </div>
      
      {/* Decorative filler for scroll feel */}
      <div className="h-10" />

      {/* Payment Modal */}
      <PaymentModal
        open={paymentRequired}
        onClose={() => setPaymentRequired(false)}
        monthlyPrice={paymentSettings?.monthlyPrice || '0'}
        analysisLimit={paymentSettings?.analysisLimit?.toString() || '0'}
        oneTimePrice={paymentSettings?.oneTimePrice || '0'}
        oneTimeAnalysisCount={paymentSettings?.oneTimeAnalysisCount?.toString() || '100'}
      />
    </div>
  );
}
