export type Principle = {
  id: string;
  name: string;
  category: string;
  description: string;
  weight: number;
  explanation?: string;
};

export type IssueType = 
  | 'Law' 
  | 'Policy' 
  | 'Regulation' 
  | 'Executive Order' 
  | 'Budget Decision' 
  | 'Other';

export type PrincipleStatus = 'Aligned' | 'Partially Violated' | 'Violated';

export type FlaggedPrinciple = {
  principleId: string;
  name: string;
  status: PrincipleStatus;
  explanation: string;
};

export type CategoryScore = {
  category: string;
  score: number; // 0-100
};

export type AnalysisResult = {
  overallVerdict: 'Aligned' | 'At Risk' | 'Violating';
  summary: string;
  categoryScores: CategoryScore[];
  flaggedPrinciples: FlaggedPrinciple[];
  reasoning: string;
  sentinelCorrections: string[];
  representVoteProposal: string[];
};

export type CaseSummary = {
  id: string;
  title: string;
  issueType: IssueType;
  tags: string[];
  overallVerdict: 'Aligned' | 'At Risk' | 'Violating';
  createdAt: string;
  analysis: AnalysisResult; // Storing full analysis for detail view
  text: string; // The original text analyzed
};

export type AppSettings = {
  organizationName: string;
  defaultJurisdiction: string;
  showDetailedBreakdown: boolean;
  showSimplifiedVerdicts: boolean;
  categoryWeights?: Record<string, number>;
};
