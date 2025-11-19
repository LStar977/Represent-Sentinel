import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { SentinelProvider } from "./lib/store";
import { Layout } from "./components/Layout";

import Analyze from "@/pages/Analyze";
import AnalysisResultPage from "@/pages/AnalysisResult";
import Principles from "@/pages/Principles";
import PrincipleDetail from "@/pages/PrincipleDetail";
import Cases from "@/pages/Cases";
import CaseDetail from "@/pages/CaseDetail";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Analyze} />
        <Route path="/result" component={AnalysisResultPage} />
        <Route path="/principles" component={Principles} />
        <Route path="/principles/:id" component={PrincipleDetail} />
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
