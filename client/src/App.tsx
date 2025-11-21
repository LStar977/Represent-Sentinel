import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { SentinelProvider } from "./lib/store";
import { Layout } from "./components/Layout";
import { useAuth } from "./hooks/useAuth";
import logo from "@/assets/logo-sentinel.png";

import Analyze from "@/pages/Analyze";
import AnalysisResultPage from "@/pages/AnalysisResult";
import Principles from "@/pages/Principles";
import PrincipleDetail from "@/pages/PrincipleDetail";
import Cases from "@/pages/Cases";
import CaseDetail from "@/pages/CaseDetail";
import Settings from "@/pages/Settings";
import MyPrinciples from "@/pages/MyPrinciples";
import Subscribe from "@/pages/Subscribe";
import Admin from "@/pages/Admin";
import Analytics from "@/pages/Analytics";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen text-muted-foreground">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background gap-8">
        {/* Animated Logo */}
        <div className="animate-in fade-in zoom-in duration-700 ease-out">
          <img 
            src={logo} 
            alt="Sentinel Logo" 
            className="w-32 h-32 drop-shadow-lg hover:scale-105 transition-transform duration-300"
            data-testid="img-login-logo"
          />
        </div>
        
        {/* Text Content */}
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <h1 className="text-4xl font-bold tracking-tight">
            <span className="text-primary">Represent</span> Sentinel
          </h1>
          <p className="text-muted-foreground max-w-md text-lg">
            Evaluate governance documents against the principles of proper human governance
          </p>
        </div>
        
        {/* Sign In Button */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <a 
            href="/api/login" 
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-semibold transition-all hover:shadow-lg hover:scale-105"
            data-testid="button-sign-in-login"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Switch>
        <Route path="/" component={Analyze} />
        <Route path="/result" component={AnalysisResultPage} />
        <Route path="/principles" component={Principles} />
        <Route path="/principles/:id" component={PrincipleDetail} />
        <Route path="/my-principles" component={MyPrinciples} />
        <Route path="/subscribe" component={Subscribe} />
        <Route path="/admin" component={Admin} />
        <Route path="/analytics" component={Analytics} />
        <Route path="/cases" component={Cases} />
        <Route path="/cases/:id" component={CaseDetail} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SentinelProvider>
        <Router />
        <Toaster />
      </SentinelProvider>
    </QueryClientProvider>
  );
}

export default App;
