import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  monthlyPrice: string;
  analysisLimit: string;
  oneTimePrice: string;
  oneTimeAnalysisCount: string;
}

export function PaymentModal({
  open,
  onClose,
  monthlyPrice,
  analysisLimit,
  oneTimePrice,
  oneTimeAnalysisCount,
}: PaymentModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setIsLoading(true);
    try {
      window.location.href = '/subscribe';
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to start subscription',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOneTimePayment = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/create-one-time-checkout', {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Failed to create checkout');
      const { sessionId } = await response.json();
      // Redirect to Stripe checkout
      window.location.href = `https://checkout.stripe.com/pay/${sessionId}`;
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to process payment',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Unlock Sentinel</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-6">
          <p className="text-muted-foreground">
            To analyze governance documents, choose a payment option:
          </p>

          {/* Monthly Subscription */}
          <div className="border border-primary/30 rounded-lg p-4 space-y-4 bg-primary/5">
            <div>
              <h3 className="font-semibold text-lg">Monthly Subscription</h3>
              <p className="text-2xl font-bold text-primary">${monthlyPrice}/month</p>
              <p className="text-sm text-muted-foreground mt-1">
                {analysisLimit === '0' ? 'Unlimited' : analysisLimit} analyses per month
              </p>
            </div>
            <Button
              onClick={handleSubscribe}
              disabled={isLoading}
              className="w-full"
              data-testid="button-payment-subscribe"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={18} />
                  Processing...
                </span>
              ) : (
                'Subscribe Now'
              )}
            </Button>
          </div>

          {/* One-Time Purchase */}
          <div className="border border-white/10 rounded-lg p-4 space-y-4">
            <div>
              <h3 className="font-semibold text-lg">One-Time Purchase</h3>
              <p className="text-2xl font-bold">${oneTimePrice}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {oneTimeAnalysisCount} analyses
              </p>
            </div>
            <Button
              onClick={handleOneTimePayment}
              disabled={isLoading}
              variant="outline"
              className="w-full"
              data-testid="button-payment-onetime"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={18} />
                  Processing...
                </span>
              ) : (
                'Buy Now'
              )}
            </Button>
          </div>

          <Button
            onClick={onClose}
            variant="ghost"
            className="w-full"
            data-testid="button-payment-cancel"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
