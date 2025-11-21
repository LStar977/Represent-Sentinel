import { useSentinel } from '@/lib/store';
import { useLocation } from 'wouter';
import { ArrowLeft, Save, Share2, AlertTriangle, CheckCircle, Info, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn, formatVerdict } from '@/lib/utils';
import { useEffect } from 'react';
import { AnalysisResult, IssueType } from '@/lib/types';

export default function AnalysisResultPage() {
  const { currentAnalysis, saveCase, draftAnalysis, settings } = useSentinel();
  const [location, setLocation] = useLocation();

  // If accessed directly without analysis, go back
  useEffect(() => {
    if (!currentAnalysis) {
      setLocation('/');
    }
  }, [currentAnalysis, setLocation]);

  if (!currentAnalysis) return null;

  const handleSave = async () => {
    await saveCase({
      id: `CASE-${Date.now().toString(36).toUpperCase()}`,
      title: draftAnalysis?.title || "Untitled Analysis",
      issueType: (draftAnalysis?.issueType || "Law") as IssueType,
      tags: draftAnalysis?.tags ? draftAnalysis.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
      overallVerdict: currentAnalysis.overallVerdict,
      createdAt: new Date().toISOString(),
      analysis: currentAnalysis,
      text: draftAnalysis?.text || ""
    });
    setLocation('/cases');
  };

  return (
    <div className="animate-in slide-in-from-bottom-8 duration-500 pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 px-6 lg:px-12 py-4 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => setLocation('/')} className="-ml-2 text-muted-foreground hover:text-foreground" data-testid="button-back">
          <ArrowLeft />
        </Button>
        <span className="font-semibold text-sm lg:text-base tracking-wide">Analysis Result</span>
        <div className="w-9" /> {/* Spacer for balance */}
      </div>

      <div className="px-6 lg:px-12 py-6 lg:py-10 space-y-8 max-w-6xl lg:mx-auto">
        {/* Summary Card */}
        <div className="bg-card rounded-2xl p-6 lg:p-8 border border-white/5 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg lg:text-xl font-bold text-card-foreground">Verdict</h2>
            <div className={cn(
              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border",
              currentAnalysis.overallVerdict === 'Aligned' ? "bg-green-500/10 text-green-500 border-green-500/20" :
              currentAnalysis.overallVerdict === 'At Risk' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
              "bg-red-500/10 text-red-500 border-red-500/20"
            )} data-testid="text-verdict">
              {formatVerdict(currentAnalysis.overallVerdict, settings.showSimplifiedVerdicts)}
            </div>
          </div>
          <p className="text-muted-foreground lg:text-lg leading-relaxed" data-testid="text-summary">
            {currentAnalysis.summary}
          </p>
        </div>

        {/* Category Scores */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Category Assessment</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {currentAnalysis.categoryScores.map((cat) => {
              const isPass = cat.score >= 50;
              return (
                <div key={cat.category} className="space-y-2 bg-card/30 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{cat.category}</span>
                    {settings.showSimplifiedVerdicts ? (
                      <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${isPass ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`} data-testid={`text-score-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}>
                        {isPass ? 'Pass' : 'Fail'}
                      </span>
                    ) : (
                      <span className="font-mono text-primary" data-testid={`text-score-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}>{cat.score}/100</span>
                    )}
                  </div>
                  {!settings.showSimplifiedVerdicts && (
                    <Progress value={cat.score} className="h-2 bg-muted" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Flagged Principles */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Key Findings</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {currentAnalysis.flaggedPrinciples.map((flag) => (
              <div key={flag.principleId} className="bg-card/50 rounded-xl p-4 border border-white/5" data-testid={`card-finding-${flag.principleId}`}>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {flag.status === 'Violated' ? <AlertTriangle className="text-red-500 w-5 h-5" /> :
                     flag.status === 'Partially Violated' ? <Info className="text-amber-500 w-5 h-5" /> :
                     <CheckCircle className="text-green-500 w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{flag.principleId}</span>
                      <span className={cn(
                        "text-xs font-bold uppercase",
                        flag.status === 'Violated' ? "text-red-500" :
                        flag.status === 'Partially Violated' ? "text-amber-500" : "text-green-500"
                      )}>{flag.status}</span>
                    </div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">{flag.name}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{flag.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reasoning */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Reasoning Engine</h3>
          <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4 py-1">
            {currentAnalysis.reasoning}
          </p>
        </div>

        {/* Sentinel Corrections */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Sentinel Corrections</h3>
          </div>
          <p className="text-xs text-muted-foreground/80">
            Suggested revisions to address violations and improve alignment with governance principles
          </p>
          <div className="space-y-3">
            {currentAnalysis.sentinelCorrections.map((correction, index) => (
              <div key={index} className="bg-amber-500/5 rounded-xl p-4 border border-amber-500/20" data-testid={`card-correction-${index}`}>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-amber-500">{index + 1}</span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{correction}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Represent Vote Proposal */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Represent Vote Proposal</h3>
          <div className="space-y-3">
            {currentAnalysis.representVoteProposal.map((question, index) => (
              <div key={index} className="bg-card/50 rounded-xl p-4 border border-white/5" data-testid={`card-vote-proposal-${index}`}>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col lg:flex-row gap-3 pt-4">
          <Button onClick={handleSave} size="lg" className="w-full lg:flex-1 bg-primary text-primary-foreground font-bold hover:bg-primary/90" data-testid="button-save">
            <Save className="w-4 h-4 mr-2" /> Save to Cases
          </Button>
          <Button onClick={() => setLocation('/')} variant="outline" size="lg" className="w-full lg:flex-1 border-white/10 hover:bg-white/5" data-testid="button-new-analysis">
            Back to New Analysis
          </Button>
        </div>
      </div>
    </div>
  );
}
