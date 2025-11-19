import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CaseSummary, AppSettings, AnalysisResult, IssueType } from './types';
import { runMockAnalysis } from './data';
import { useToast } from '@/hooks/use-toast';

interface SentinelContextType {
  cases: CaseSummary[];
  settings: AppSettings;
  saveCase: (newCase: CaseSummary) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  runAnalysis: (title: string, text: string, issueType: IssueType, tags: string[]) => Promise<AnalysisResult>;
  isLoading: boolean;
  currentAnalysis: AnalysisResult | null;
  setCurrentAnalysis: (analysis: AnalysisResult | null) => void;
  // Temporary state for the form inputs to persist between tabs if needed (optional, but good UX)
  draftAnalysis: { title: string; text: string; issueType: string; tags: string } | null;
  setDraftAnalysis: (draft: any) => void;
}

const SentinelContext = createContext<SentinelContextType | undefined>(undefined);

export function SentinelProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [cases, setCases] = useState<CaseSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [draftAnalysis, setDraftAnalysis] = useState<any>(null);

  const [settings, setSettings] = useState<AppSettings>({
    organizationName: 'Represent Labs',
    defaultJurisdiction: 'United States',
    showDetailedBreakdown: true,
    showSimplifiedVerdicts: false,
  });

  const saveCase = (newCase: CaseSummary) => {
    setCases((prev) => [newCase, ...prev]);
    toast({
      title: "Analysis Saved",
      description: "This report has been added to your cases.",
    });
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const runAnalysis = async (title: string, text: string, issueType: IssueType, tags: string[]) => {
    setIsLoading(true);
    try {
      const result = await runMockAnalysis(title, text, issueType);
      setCurrentAnalysis(result);
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SentinelContext.Provider
      value={{
        cases,
        settings,
        saveCase,
        updateSettings,
        runAnalysis,
        isLoading,
        currentAnalysis,
        setCurrentAnalysis,
        draftAnalysis,
        setDraftAnalysis
      }}
    >
      {children}
    </SentinelContext.Provider>
  );
}

export function useSentinel() {
  const context = useContext(SentinelContext);
  if (context === undefined) {
    throw new Error('useSentinel must be used within a SentinelProvider');
  }
  return context;
}
