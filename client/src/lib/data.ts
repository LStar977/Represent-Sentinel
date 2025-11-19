import { Principle, AnalysisResult, IssueType } from './types';

export const PRINCIPLES: Principle[] = [
  {
    id: 'P-01',
    name: 'Equal Application of the Law',
    category: 'Rights & Freedoms',
    description: 'The law must apply equally to all persons without favoritism or discrimination.',
    weight: 0.9,
  },
  {
    id: 'P-02',
    name: 'Protection from Arbitrary Detention',
    category: 'Rights & Freedoms',
    description: 'No person may be deprived of liberty without clear, lawful cause and due process.',
    weight: 0.9,
  },
  {
    id: 'P-03',
    name: 'Transparency of Decision-Making',
    category: 'Transparency & Due Process',
    description: 'Public decisions must be traceable, with reasons and procedures open to inspection.',
    weight: 0.8,
  },
  {
    id: 'P-04',
    name: 'Right to Public Participation',
    category: 'Rights & Freedoms',
    description: 'Citizens must have meaningful opportunities to be heard before major decisions are made.',
    weight: 0.8,
  },
  {
    id: 'P-05',
    name: 'Non-Confiscation of Property without Just Cause',
    category: 'Rights & Freedoms',
    description: 'Property rights may not be infringed without lawful basis, fair procedure, and just compensation.',
    weight: 0.85,
  },
  {
    id: 'P-06',
    name: 'Separation of Powers',
    category: 'Power Concentration',
    description: 'No single office or body may accumulate unchecked legislative, executive, and judicial power.',
    weight: 0.95,
  },
  {
    id: 'P-07',
    name: 'Anti-Corruption and Conflict of Interest',
    category: 'Accountability & Corruption Risk',
    description: 'Officials must avoid decisions that primarily benefit themselves, their patrons, or narrow interests.',
    weight: 0.9,
  },
  {
    id: 'P-08',
    name: 'Fiscal Transparency',
    category: 'Fiscal Responsibility',
    description: 'Budgetary decisions, funding sources, and obligations must be disclosed in clear, understandable form.',
    weight: 0.75,
  },
  {
    id: 'P-09',
    name: 'Proportionality of Measures',
    category: 'Rights & Freedoms',
    description: 'Government restrictions must be proportionate to the risks they address and the least restrictive means available.',
    weight: 0.85,
  },
  {
    id: 'P-10',
    name: 'Time-Limiting Extraordinary Powers',
    category: 'Power Concentration',
    description: 'Emergency or extraordinary powers must be time-limited, reviewable, and subject to renewal by the people’s representatives.',
    weight: 0.8,
  },
];

export const MOCK_CATEGORIES = [
  "Rights & Freedoms",
  "Transparency & Due Process",
  "Accountability & Corruption Risk",
  "Power Concentration",
  "Fiscal Responsibility"
];

export async function runMockAnalysis(title: string, text: string, issueType: IssueType): Promise<AnalysisResult> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  return {
    overallVerdict: 'At Risk',
    summary: 'The proposed measure raises significant concerns regarding power concentration and transparency. While the intent appears to be public safety, the lack of clear sunset clauses and oversight mechanisms creates a high risk of abuse.',
    categoryScores: [
      { category: 'Rights & Freedoms', score: 45 },
      { category: 'Transparency & Due Process', score: 60 },
      { category: 'Accountability & Corruption Risk', score: 40 },
      { category: 'Power Concentration', score: 30 },
      { category: 'Fiscal Responsibility', score: 70 },
    ],
    flaggedPrinciples: [
      {
        principleId: 'P-10',
        name: 'Time-Limiting Extraordinary Powers',
        status: 'Violated',
        explanation: 'The text grants indefinite emergency powers without a mandatory review period or expiration date.',
      },
      {
        principleId: 'P-06',
        name: 'Separation of Powers',
        status: 'Partially Violated',
        explanation: 'Executive discretion is expanded significantly, reducing legislative oversight capability.',
      },
      {
        principleId: 'P-03',
        name: 'Transparency of Decision-Making',
        status: 'Partially Violated',
        explanation: 'The criteria for invoking these powers are vague, making public scrutiny difficult.',
      }
    ],
    reasoning: 'Sentinel evaluated this text against the core governance framework. The primary red flag is the absence of temporal limitations on the proposed authority (violating P-10). Additionally, the centralization of decision-making authority without commensurate checks reduces the score in Power Concentration. Fiscal impact appears neutral, but rights implications are concerning due to the potential for arbitrary application.'
  };
}
