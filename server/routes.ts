import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCaseSchema, type InsertCase } from "@shared/schema";
import { analyzeGovernanceText } from "./lib/analysis";
import { setupAuth, isAuthenticated } from "./replitAuth";
import Stripe from "stripe";
import { z } from "zod";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Helper to get raw body for webhook signature verification
export function getRawBody(req: Request): string {
  if (typeof (req as any).rawBody === 'string') {
    return (req as any).rawBody;
  }
  return (req as any).body;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Stripe Webhook endpoint (must be before body parser middleware)
  app.post('/api/webhook/stripe', (req: any, res) => {
    try {
      if (!process.env.STRIPE_WEBHOOK_SECRET) {
        console.warn('STRIPE_WEBHOOK_SECRET not configured. Webhooks will not be verified.');
        // For development, still process the webhook if signature verification fails
        const event = req.body as Stripe.Event;
        handleStripeWebhookEvent(event);
        return res.json({ received: true });
      }

      const sig = req.headers['stripe-signature'];
      const event = stripe.webhooks.constructEvent(
        getRawBody(req),
        sig as string,
        process.env.STRIPE_WEBHOOK_SECRET
      );

      // Process webhook event
      handleStripeWebhookEvent(event);
      res.json({ received: true });
    } catch (error: any) {
      console.error('Webhook error:', error.message);
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  });

  // Setup authentication
  await setupAuth(app);

  // Auth user endpoint
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user's selected principles
  app.post("/api/user/principles", isAuthenticated, async (req: any, res) => {
    try {
      const { principleIds } = z.object({ principleIds: z.array(z.string()) }).parse(req.body);
      const userId = req.user.claims.sub;
      const user = await storage.updateUserPrinciples(userId, principleIds);
      res.json(user);
    } catch (error) {
      console.error("Error updating principles:", error);
      res.status(500).json({ message: "Failed to update principles" });
    }
  });

  // Claim admin status (only if no admin exists yet)
  app.post("/api/claim-admin", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const hasAdmin = await storage.hasAdmin();
      
      if (hasAdmin) {
        return res.status(403).json({ message: "An admin already exists" });
      }

      const user = await storage.setUserAsAdmin(userId);
      res.json({ message: "You are now the admin", user });
    } catch (error) {
      console.error("Error claiming admin:", error);
      res.status(500).json({ message: "Failed to claim admin status" });
    }
  });

  app.get("/api/cases", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userCases = await storage.getCasesByUserId(userId);
      res.json(userCases);
    } catch (error) {
      console.error("Error fetching cases:", error);
      res.status(500).json({ error: "Failed to fetch cases" });
    }
  });

  app.get("/api/cases/:caseId", async (req, res) => {
    try {
      const caseItem = await storage.getCaseByCaseId(req.params.caseId);
      if (!caseItem) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.json(caseItem);
    } catch (error) {
      console.error("Error fetching case:", error);
      res.status(500).json({ error: "Failed to fetch case" });
    }
  });

  app.post("/api/cases", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertCaseSchema.parse(req.body);
      const caseDataWithUserId = { ...validatedData, userId };
      const newCase = await storage.createCase(caseDataWithUserId as InsertCase);
      res.status(201).json(newCase);
    } catch (error) {
      console.error("Error creating case:", error);
      res.status(400).json({ error: "Failed to create case" });
    }
  });

  app.delete("/api/cases/:caseId", async (req, res) => {
    try {
      const deleted = await storage.deleteCase(req.params.caseId);
      if (!deleted) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting case:", error);
      res.status(500).json({ error: "Failed to delete case" });
    }
  });

  const analyzeRequestSchema = z.object({
    title: z.string(),
    text: z.string(),
    issueType: z.string(),
  });

  app.post("/api/analyze", isAuthenticated, async (req: any, res) => {
    try {
      // Check if payment is required
      const settings = await storage.getPaymentSettings();
      if (settings?.paymentsEnabled === "true") {
        const userId = req.user.claims.sub;
        const user = await storage.getUser(userId);
        if (!user || user.isPaid !== "true") {
          return res.status(402).json({ error: "Payment required to access this feature" });
        }
      }

      const validatedData = analyzeRequestSchema.parse(req.body);
      const analysis = await analyzeGovernanceText(validatedData);
      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing text:", error);
      res.status(500).json({ error: "Failed to analyze text" });
    }
  });

  // Payment Settings endpoints
  app.get("/api/payment-settings", async (req, res) => {
    try {
      const settings = await storage.getPaymentSettings();
      res.json(settings || { paymentsEnabled: "false", monthlyPrice: "0", analysisLimit: 0 });
    } catch (error) {
      console.error("Error fetching payment settings:", error);
      res.status(500).json({ error: "Failed to fetch payment settings" });
    }
  });

  app.post("/api/payment-settings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (user?.isAdmin !== "true") {
        return res.status(403).json({ error: "Unauthorized" });
      }
      const { paymentsEnabled, monthlyPrice, analysisLimit, oneTimePrice, oneTimeAnalysisCount } = z.object({
        paymentsEnabled: z.boolean(),
        monthlyPrice: z.string(),
        analysisLimit: z.number(),
        oneTimePrice: z.string().optional(),
        oneTimeAnalysisCount: z.number().optional(),
      }).parse(req.body);
      const settings = await storage.updatePaymentSettings(
        paymentsEnabled, 
        monthlyPrice, 
        analysisLimit, 
        oneTimePrice, 
        oneTimeAnalysisCount
      );
      res.json(settings);
    } catch (error) {
      console.error("Error updating payment settings:", error);
      res.status(500).json({ error: "Failed to update payment settings" });
    }
  });

  // One-time payment checkout endpoint
  app.post('/api/create-one-time-checkout', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ error: "User not found" });

      const settings = await storage.getPaymentSettings();
      if (!settings?.paymentsEnabled || settings.paymentsEnabled === "false") {
        return res.status(400).json({ error: "Payments are not enabled" });
      }

      let stripeCustomerId = user.stripeCustomerId;
      if (!stripeCustomerId) {
        const customer = await stripe.customers.create({
          email: user.email || undefined,
          name: user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : (user.email || 'User'),
        } as any);
        stripeCustomerId = customer.id;
        await storage.updateUserStripeInfo(userId, stripeCustomerId, user.stripeSubscriptionId || '');
      }

      const amount = Math.round(parseFloat(settings.oneTimePrice) * 100);
      
      // Create product first
      const product = await stripe.products.create({
        name: `Sentinel - ${settings.oneTimeAnalysisCount} Analyses`,
        type: 'service',
      });

      // Create price for the product
      const price = await stripe.prices.create({
        product: product.id,
        currency: 'usd',
        unit_amount: amount,
      } as any);

      const session = await stripe.checkout.sessions.create({
        customer: stripeCustomerId,
        payment_method_types: ['card'],
        mode: 'payment',
        line_items: [{
          price: price.id,
          quantity: 1,
        }],
        success_url: `${req.get('origin')}/`,
        cancel_url: `${req.get('origin')}/`,
        metadata: {
          userId,
          type: 'one-time',
        },
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (error: any) {
      console.error("Error creating one-time checkout:", error);
      res.status(400).json({ error: error.message });
    }
  });

  // Get subscription info for user
  app.get('/api/subscription-info', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ error: "User not found" });

      const settings = await storage.getPaymentSettings();
      
      res.json({
        isPaid: user.isPaid === 'true',
        hasSubscription: !!user.stripeSubscriptionId,
        subscriptionId: user.stripeSubscriptionId,
        monthlyPrice: settings?.monthlyPrice,
        analysisLimit: settings?.analysisLimit,
        oneTimeAnalysisCount: settings?.oneTimeAnalysisCount,
      });
    } catch (error) {
      console.error("Error fetching subscription info:", error);
      res.status(500).json({ error: "Failed to fetch subscription info" });
    }
  });

  // Create Stripe billing portal session
  app.post('/api/create-portal-session', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ error: "User not found" });

      if (!user.stripeCustomerId) {
        return res.status(400).json({ error: "No Stripe customer found" });
      }

      const session = await stripe.billingPortal.sessions.create({
        customer: user.stripeCustomerId,
        return_url: `${req.get('origin')}/settings`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      console.error("Error creating portal session:", error);
      res.status(500).json({ error: "Failed to create billing portal session" });
    }
  });

  // Analytics endpoint (admin only)
  app.get('/api/analytics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user || user.isAdmin !== "true") {
        return res.status(403).json({ error: "Unauthorized - Admin access required" });
      }

      const allUsers = await storage.getAllUsers();
      const casesCount = await storage.getCasesCount();
      
      res.json({
        totalUsers: allUsers.length,
        totalAnalyzed: casesCount,
        users: allUsers.map(u => ({
          email: u.email,
          name: u.firstName && u.lastName ? `${u.firstName} ${u.lastName}` : u.email,
          isPaid: u.isPaid === 'true',
          isAdmin: u.isAdmin === 'true',
          createdAt: u.createdAt,
        })),
      });
    } catch (error: any) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  // Verify subscription status with Stripe
  app.post('/api/verify-subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ error: "User not found" });

      // Check if user has a Stripe subscription or customer
      if (user.stripeCustomerId) {
        const customer = await stripe.customers.retrieve(user.stripeCustomerId);
        const subscriptions = await stripe.subscriptions.list({
          customer: user.stripeCustomerId,
          limit: 1,
        });

        // If customer has an active subscription, mark them as paid
        if (subscriptions.data.length > 0 && subscriptions.data[0].status === 'active') {
          await storage.setUserPaid(userId, true);
          return res.json({ 
            isPaid: true, 
            message: "Subscription verified and status updated",
            subscription: subscriptions.data[0].id 
          });
        }
      }

      res.json({ 
        isPaid: user.isPaid === 'true', 
        message: "No active subscription found" 
      });
    } catch (error: any) {
      console.error("Error verifying subscription:", error);
      res.status(500).json({ error: "Failed to verify subscription" });
    }
  });

  // Stripe subscription endpoint
  app.post('/api/create-subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ error: "User not found" });

      const settings = await storage.getPaymentSettings();
      if (!settings?.paymentsEnabled || settings.paymentsEnabled === "false") {
        return res.status(400).json({ error: "Payments are not enabled" });
      }

      let stripeCustomerId = user.stripeCustomerId;
      if (!stripeCustomerId) {
        const customer = await stripe.customers.create({
          email: user.email || undefined,
          name: user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : (user.email || 'User'),
        } as any);
        stripeCustomerId = customer.id;
      }

      if (user.stripeSubscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId);
        res.json({
          subscriptionId: subscription.id,
          clientSecret: (subscription.latest_invoice as any)?.payment_intent?.client_secret,
        });
        return;
      }

      // Get or create a price for the monthly subscription
      const priceAmount = Math.round(parseFloat(settings.monthlyPrice) * 100);
      
      // Create product first
      const product = await stripe.products.create({
        name: 'Sentinel - Monthly Subscription',
        type: 'service',
      });

      // Create recurring price for the product
      const price = await stripe.prices.create({
        product: product.id,
        currency: 'usd',
        unit_amount: priceAmount,
        recurring: {
          interval: 'month',
        },
      } as any);

      const subscription = await stripe.subscriptions.create({
        customer: stripeCustomerId,
        items: [{
          price: price.id,
        }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
        metadata: {
          userId,
          type: 'subscription',
        },
      });

      await storage.updateUserStripeInfo(userId, stripeCustomerId, subscription.id);

      res.json({
        subscriptionId: subscription.id,
        clientSecret: (subscription.latest_invoice as any)?.payment_intent?.client_secret,
      });
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Webhook event handler
async function handleStripeWebhookEvent(event: Stripe.Event) {
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.metadata?.userId) {
          await storage.setUserPaid(session.metadata.userId, true);
          console.log(`User ${session.metadata.userId} marked as paid (checkout)`);
        }
        break;
      }
      
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        if (subscription.metadata?.userId && subscription.status === 'active') {
          await storage.setUserPaid(subscription.metadata.userId, true);
          console.log(`User ${subscription.metadata.userId} marked as paid (subscription)`);
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        if (invoice.subscription_id && invoice.metadata?.userId) {
          await storage.setUserPaid(invoice.metadata.userId, true);
          console.log(`User ${invoice.metadata.userId} payment succeeded`);
        }
        break;
      }

      default:
        // Ignore other events
        break;
    }
  } catch (error: any) {
    console.error('Error processing webhook event:', error.message);
  }
}
