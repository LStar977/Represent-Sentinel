import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { SentinelProvider } from "./lib/store";
import { Layout } from "./components/Layout";
import { useAuth } from "./hooks/useAuth";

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
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen text-muted-foreground">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background gap-6">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Sentinel</h1>
          <p className="text-muted-foreground max-w-md">
            Evaluate governance documents against the principles of proper human governance
          </p>
        </div>
        <a href="/api/login" className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
          Sign In
        </a>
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
