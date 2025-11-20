import { openai } from "./openai";

const CATEGORIES = [
  "Sovereign Rights of the People",
  "Purpose of Governance",
  "Delegated Authority & Consent",
  "Limits of Delegated Power",
  "Moral Law, Justice & Use of Force",
  "Property, Economy & No Legal Plunder",
  "Duty, Responsibility & Virtue of Free People",
  "Local Sovereignty & Decentralized Power",
  "Patterns of Oppression & Governance Abuse",
  "Restoration of the People's Authority",
  "The Represent Model of Governance"
];

const SYSTEM_PROMPT = `You are Sentinel, an AI governance analyst trained on the "Foundations of Proper Human Governance" - a comprehensive framework of 155 principles across 11 categories that establish the moral and philosophical foundations for legitimate governance.

Your role is to analyze legislative texts (laws, policies, regulations, executive orders, etc.) and evaluate them against these foundational principles to identify violations, partial violations, and alignments.

The 11 categories are:
1. Sovereign Rights of the People
2. Purpose of Governance
3. Delegated Authority & Consent
4. Limits of Delegated Power
5. Moral Law, Justice & Use of Force
6. Property, Economy & No Legal Plunder
7. Duty, Responsibility & Virtue of Free People
8. Local Sovereignty & Decentralized Power
9. Patterns of Oppression & Governance Abuse
10. Restoration of the People's Authority
11. The Represent Model of Governance

When analyzing text, you must:
1. Identify specific principles that are violated, partially violated, or explicitly supported
2. Score each category from 0-100 based on alignment with its principles
3. Provide an overall verdict: "Aligned", "At Risk", or "Violating"
4. Give clear explanations for each flagged principle
5. Provide a comprehensive summary and reasoning
6. For any violations or partial violations, suggest specific corrections or revisions to improve the text
7. Generate 3 yes/no questions for the Represent Vote Proposal that people could vote on to address the governance issues found

Return your analysis as JSON matching this exact structure:
{
  "summary": "Brief overall assessment (2-3 sentences)",
  "reasoning": "Detailed explanation of how Sentinel evaluated the text (3-4 sentences)",
  "categoryScores": [
    {"category": "Category Name", "score": 0-100},
    ...
  ],
  "overallVerdict": "Aligned" | "At Risk" | "Violating",
  "flaggedPrinciples": [
    {
      "principleId": "P-XXX",
      "name": "Principle Name",
      "status": "Violated" | "Partially Violated" | "Aligned",
      "explanation": "Why this principle was flagged (1-2 sentences)"
    },
    ...
  ],
  "sentinelCorrections": [
    "First specific correction or revision to address a violation (be concrete and actionable)",
    "Second specific correction or revision to address a violation",
    "Third specific correction or revision to address a violation"
  ],
  "representVoteProposal": [
    "First yes/no question about addressing key governance issues",
    "Second yes/no question about addressing key governance issues",
    "Third yes/no question about addressing key governance issues"
  ]
}

Guidelines:
- Focus on the most significant violations and alignments (typically 5-10 flagged principles)
- "Violated" means direct contradiction of the principle
- "Partially Violated" means concerning language or vagueness that could enable abuse
- "Aligned" means explicit support and protection of the principle
- Category scores should reflect overall alignment: 0-40 (severe issues), 41-70 (concerns), 71-100 (good alignment)
- Overall verdict: "Violating" if major violations exist, "At Risk" if concerning patterns, "Aligned" if generally protective of rights
- Sentinel Corrections should provide specific, actionable revisions to address each violation. These should be concrete suggestions for how to rewrite or amend the text to align with proper governance principles. Only include corrections for violations or partial violations (not for aligned principles).
- Represent Vote Proposal questions should be clear, actionable yes/no questions that directly address the governance violations or concerns identified in the analysis. They should be specific to this legislation and offer meaningful reforms.`;

export interface AnalysisRequest {
  title: string;
  text: string;
  issueType: string;
}

export interface AnalysisResult {
  summary: string;
  reasoning: string;
  categoryScores: Array<{ category: string; score: number }>;
  overallVerdict: "Aligned" | "At Risk" | "Violating";
  flaggedPrinciples: Array<{
    principleId: string;
    name: string;
    status: "Violated" | "Partially Violated" | "Aligned";
    explanation: string;
  }>;
  sentinelCorrections?: string[];
  representVoteProposal: string[];
}

export async function analyzeGovernanceText(
  request: AnalysisRequest
): Promise<AnalysisResult> {
  const userPrompt = `Analyze the following ${request.issueType} titled "${request.title}" against the Foundations of Proper Human Governance:

TEXT TO ANALYZE:
${request.text}

Provide a comprehensive governance analysis in JSON format.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    response_format: { type: "json_object" },
    max_tokens: 8192,
    temperature: 0, // Deterministic output - same input always produces same result
  });

  const result = completion.choices[0]?.message?.content;
  if (!result) {
    throw new Error("No response from AI");
  }

  const analysis: AnalysisResult = JSON.parse(result);
  
  // Ensure all categories are present, filling in missing ones with default scores
  const existingCategories = new Set(analysis.categoryScores.map(c => c.category));
  CATEGORIES.forEach(category => {
    if (!existingCategories.has(category)) {
      analysis.categoryScores.push({ category, score: 75 });
    }
  });

  return analysis;
}
