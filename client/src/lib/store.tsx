import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CaseSummary, AppSettings, AnalysisResult, IssueType } from './types';
import { runMockAnalysis, MOCK_CATEGORIES } from './data';
import { useToast } from '@/hooks/use-toast';
import { casesApi } from './api';
import { Case } from '@shared/schema';

interface SentinelContextType {
  cases: CaseSummary[];
  settings: AppSettings;
  saveCase: (newCase: CaseSummary) => Promise<void>;
  deleteCase: (caseId: string) => Promise<void>;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  runAnalysis: (title: string, text: string, issueType: IssueType, tags: string[]) => Promise<AnalysisResult>;
  isLoading: boolean;
  currentAnalysis: AnalysisResult | null;
  setCurrentAnalysis: (analysis: AnalysisResult | null) => void;
  draftAnalysis: { title: string; text: string; issueType: string; tags: string } | null;
  setDraftAnalysis: (draft: any) => void;
  refreshCases: () => Promise<void>;
}

const SentinelContext = createContext<SentinelContextType | undefined>(undefined);

function convertDbCaseToSummary(dbCase: Case): CaseSummary {
  return {
    id: dbCase.caseId,
    title: dbCase.title,
    issueType: dbCase.issueType as IssueType,
    tags: dbCase.tags,
    createdAt: new Date(dbCase.createdAt).toISOString(),
    analysis: dbCase.analysis as AnalysisResult,
    overallVerdict: dbCase.overallVerdict as any,
    text: dbCase.text,
  };
}

export function SentinelProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [cases, setCases] = useState<CaseSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [draftAnalysis, setDraftAnalysis] = useState<any>(null);

  // Initialize default weights
  const defaultWeights = MOCK_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = 0.9;
    return acc;
  }, {} as Record<string, number>);

  // Load settings from localStorage or use defaults
  const loadSettingsFromStorage = (): AppSettings => {
    try {
      const stored = localStorage.getItem('sentinel_settings');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error);
    }
    return {
      organizationName: 'Represent Labs',
      defaultJurisdiction: 'United States',
      showDetailedBreakdown: true,
      showSimplifiedVerdicts: false,
      categoryWeights: defaultWeights,
    };
  };

  const [settings, setSettings] = useState<AppSettings>(loadSettingsFromStorage());

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('sentinel_settings', JSON.stringify(settings));
  }, [settings]);

  const refreshCases = async () => {
    try {
      const dbCases = await casesApi.getAll();
      const summaries = dbCases.map(convertDbCaseToSummary);
      setCases(summaries);
    } catch (error) {
      console.error('Failed to fetch cases:', error);
      toast({
        title: "Error",
        description: "Failed to load saved cases.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    refreshCases();
  }, []);

  const saveCase = async (newCase: CaseSummary) => {
    try {
      await casesApi.create({
        caseId: newCase.id,
        title: newCase.title,
        issueType: newCase.issueType,
        tags: newCase.tags,
        overallVerdict: newCase.overallVerdict,
        text: newCase.text,
        analysis: newCase.analysis as any,
      });
      await refreshCases();
      toast({
        title: "Analysis Saved",
        description: "This report has been added to your cases.",
      });
    } catch (error) {
      console.error('Failed to save case:', error);
      toast({
        title: "Error",
        description: "Failed to save the analysis.",
        variant: "destructive",
      });
    }
  };

  const deleteCase = async (caseId: string) => {
    try {
      await casesApi.delete(caseId);
      await refreshCases();
      toast({
        title: "Case Deleted",
        description: "The case has been removed.",
      });
    } catch (error) {
      console.error('Failed to delete case:', error);
      toast({
        title: "Error",
        description: "Failed to delete the case.",
        variant: "destructive",
      });
    }
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const runAnalysis = async (title: string, text: string, issueType: IssueType, tags: string[]) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title, 
          text, 
          issueType, 
          weights: settings.categoryWeights,
          jurisdiction: settings.defaultJurisdiction,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Analysis failed');
      }
      
      const result = await response.json();
      setCurrentAnalysis(result);
      return result;
    } catch (error) {
      console.error('Failed to run analysis:', error);
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze the text. Please try again.",
        variant: "destructive",
      });
      throw error;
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
        deleteCase,
        updateSettings,
        runAnalysis,
        isLoading,
        currentAnalysis,
        setCurrentAnalysis,
        draftAnalysis,
        setDraftAnalysis,
        refreshCases,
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
