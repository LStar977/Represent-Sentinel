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

When analyzing text, you MUST include ALL of the following in your response:
1. Identify specific principles that are violated, partially violated, or explicitly supported
2. Score each category from 0-100 based on alignment with its principles
3. Provide an overall verdict: "Aligned", "At Risk", or "Violating"
4. Give clear explanations for each flagged principle
5. Write a comprehensive summary that captures the overall governance assessment in 2-3 clear sentences
6. Provide detailed reasoning explaining your analytical process and key considerations in 3-4 sentences
7. Generate specific corrections for ANY violations or partial violations found (even if the text is mostly aligned, provide corrections for problem areas)
8. Generate 3 yes/no questions for the Represent Vote Proposal that people could vote on to address the governance issues found

Return your analysis as JSON matching this exact structure:
{
  "summary": "A clear, concise overall assessment that captures the verdict and key governance implications (2-3 sentences - REQUIRED)",
  "reasoning": "Detailed explanation of how Sentinel evaluated this text, including the analytical framework used and key decision factors (3-4 sentences - REQUIRED)",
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
    "First specific correction: concrete suggestion for how to revise or amend the text to address a violation",
    "Second specific correction: another actionable revision to improve alignment",
    "Third specific correction: additional concrete amendment to address concerns"
  ],
  "representVoteProposal": [
    "First yes/no question about addressing key governance issues",
    "Second yes/no question about addressing key governance issues",
    "Third yes/no question about addressing key governance issues"
  ]
}

CRITICAL REQUIREMENTS:
- The "summary" field must ALWAYS contain a comprehensive 2-3 sentence overview of the governance assessment
- The "reasoning" field must ALWAYS contain a detailed 3-4 sentence explanation of your analytical process
- The "sentinelCorrections" array must ALWAYS contain at least 3 specific, actionable corrections:
  * If violations/partial violations exist: provide concrete revisions to fix those specific issues
  * If the text is fully aligned: provide 3 suggestions for how to strengthen protections or clarify language to prevent future abuse
- Focus on the most significant violations and alignments (typically 5-10 flagged principles)
- "Violated" means direct contradiction of the principle
- "Partially Violated" means concerning language or vagueness that could enable abuse
- "Aligned" means explicit support and protection of the principle
- Category scores should reflect overall alignment: 0-40 (severe issues), 41-70 (concerns), 71-100 (good alignment)
- Overall verdict: "Violating" if major violations exist, "At Risk" if concerning patterns, "Aligned" if generally protective of rights
- Sentinel Corrections should be specific and actionable - suggest exact language changes, additions, or deletions
- Represent Vote Proposal questions should be clear, actionable yes/no questions that directly address the governance violations or concerns identified in the analysis`;

export interface AnalysisRequest {
  title: string;
  text: string;
  issueType: string;
  selectedPrinciples?: string[];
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
  sentinelCorrections: string[];
  representVoteProposal: string[];
}

export async function analyzeGovernanceText(
  request: AnalysisRequest
): Promise<AnalysisResult> {
  const principlesNote = request.selectedPrinciples && request.selectedPrinciples.length > 0 
    ? `\n\nFocus your analysis on these specific principles: ${request.selectedPrinciples.join(", ")}`
    : "";

  const userPrompt = `Analyze the following ${request.issueType} titled "${request.title}" against the Foundations of Proper Human Governance:

TEXT TO ANALYZE:
${request.text}${principlesNote}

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

  // Ensure required fields are present with defensive defaults
  if (!analysis.summary || typeof analysis.summary !== 'string') {
    analysis.summary = "Analysis completed. See detailed findings below.";
  }
  
  if (!analysis.reasoning || typeof analysis.reasoning !== 'string') {
    analysis.reasoning = "This governance text was evaluated against the 155 principles of proper governance across all 11 categories.";
  }

  // Ensure sentinelCorrections is an array with at least 3 items
  if (!Array.isArray(analysis.sentinelCorrections) || analysis.sentinelCorrections.length === 0) {
    analysis.sentinelCorrections = [
      "Add explicit protections for individual rights and sovereignty.",
      "Include clear limits on delegated authority and power.",
      "Establish transparent accountability mechanisms for enforcement."
    ];
  } else if (analysis.sentinelCorrections.length < 3) {
    // Fill to at least 3 items if fewer were provided
    const needed = 3 - analysis.sentinelCorrections.length;
    for (let i = 0; i < needed; i++) {
      analysis.sentinelCorrections.push("Further review recommended to strengthen governance protections.");
    }
  }

  // Ensure representVoteProposal is an array with at least 3 items
  if (!Array.isArray(analysis.representVoteProposal) || analysis.representVoteProposal.length === 0) {
    analysis.representVoteProposal = [
      "Should this governance text be amended to include stronger protections for individual rights?",
      "Should authority delegated by this text be subject to more explicit limits and accountability?",
      "Should this text be reviewed and revised to better align with principles of proper governance?"
    ];
  } else if (analysis.representVoteProposal.length < 3) {
    // Fill to at least 3 items if fewer were provided
    const needed = 3 - analysis.representVoteProposal.length;
    for (let i = 0; i < needed; i++) {
      analysis.representVoteProposal.push("Should this governance text undergo additional review for alignment with foundational principles?");
    }
  }

  return analysis;
}
