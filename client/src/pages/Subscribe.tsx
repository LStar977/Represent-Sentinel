import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Link } from 'wouter';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const SubscribeForm = ({ monthlyPrice }: { monthlyPrice: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/`,
        },
      });

      if (error) {
        toast({
          title: 'Payment Failed',
          description: error.message,
          variant: 'destructive',
        });
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button
        disabled={isProcessing || !stripe || !elements}
        className="w-full h-12"
        data-testid="button-subscribe"
      >
        {isProcessing ? (
          <span className="flex items-center gap-2">
            <Loader2 className="animate-spin" size={18} />
            Processing...
          </span>
        ) : (
          `Subscribe - $${monthlyPrice}/month`
        )}
      </Button>
    </form>
  );
};

export default function Subscribe() {
  const [clientSecret, setClientSecret] = useState('');
  const [monthlyPrice, setMonthlyPrice] = useState('0');
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const createSubscription = async () => {
      try {
        const response = await fetch('/api/create-subscription', { method: 'POST' });
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to create subscription');
        }
        const data = await response.json();
        setClientSecret(data.clientSecret);

        const settingsResponse = await fetch('/api/payment-settings');
        if (settingsResponse.ok) {
          const settings = await settingsResponse.json();
          setMonthlyPrice(settings.monthlyPrice);
        }
      } catch (error: any) {
        console.error('Error:', error);
        toast({
          title: 'Error',
          description: error.message || 'Failed to initialize payment',
          variant: 'destructive',
        });
      }
    };

    createSubscription();
  }, [toast]);

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-right duration-500">
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center gap-3">
        <Link href="/">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft />
          </Button>
        </Link>
        <span className="font-semibold">Subscribe to Sentinel</span>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Start Your Subscription</h2>
          <p className="text-muted-foreground">
            Unlock full access to governance analysis with Sentinel.
          </p>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 space-y-2">
          <p className="text-sm font-semibold">Subscription Details</p>
          <p className="text-sm text-foreground/80">
            Price: <span className="font-semibold">${monthlyPrice}/month</span>
          </p>
          <p className="text-xs text-muted-foreground">Billed monthly</p>
        </div>

        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <SubscribeForm monthlyPrice={monthlyPrice} />
        </Elements>
      </div>
    </div>
  );
}
