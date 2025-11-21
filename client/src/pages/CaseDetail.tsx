import { useSentinel } from '@/lib/store';
import { useRoute, Link } from 'wouter';
import { ArrowLeft, Download, AlertTriangle, CheckCircle, Info, Clock, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn, formatVerdict } from '@/lib/utils';
import { format } from 'date-fns';

export default function CaseDetail() {
  const { cases, settings } = useSentinel();
  const [, params] = useRoute('/cases/:id');
  const caseItem = cases.find(c => c.id === params?.id);

  if (!caseItem) return <div className="p-6 text-center text-muted-foreground">Case not found</div>;

  const { analysis } = caseItem;

  const handleDownload = () => {
    const dataStr = JSON.stringify(caseItem, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sentinel-analysis-${caseItem.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-in slide-in-from-right duration-500 pb-8 bg-background min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <Link href="/cases">
          <Button variant="ghost" size="icon" className="-ml-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft />
          </Button>
        </Link>
        <span className="font-mono font-medium text-primary tracking-wide text-xs">{caseItem.id}</span>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={handleDownload} className="text-muted-foreground hover:text-foreground">
            <Download className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-8">
        {/* Title Block */}
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
             <Clock className="w-3 h-3" />
             {format(new Date(caseItem.createdAt), 'MMMM d, yyyy • h:mm a')}
          </div>
          <h1 className="text-2xl font-bold leading-tight mb-2">{caseItem.title}</h1>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-white/10 rounded text-xs text-foreground">{caseItem.issueType}</span>
            {caseItem.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-white/5 rounded text-xs text-muted-foreground">#{tag}</span>
            ))}
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-card rounded-2xl p-6 border border-white/5 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-card-foreground">Verdict</h2>
            <div className={cn(
              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border",
              analysis.overallVerdict === 'Aligned' ? "bg-green-500/10 text-green-500 border-green-500/20" :
              analysis.overallVerdict === 'At Risk' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
              "bg-red-500/10 text-red-500 border-red-500/20"
            )}>
              {formatVerdict(analysis.overallVerdict, settings.showSimplifiedVerdicts)}
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            {analysis.summary}
          </p>
        </div>

        {/* Category Scores */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Category Assessment</h3>
          <div className="space-y-4">
            {analysis.categoryScores.map((cat) => {
              const isPass = cat.score >= 50;
              return (
                <div key={cat.category} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{cat.category}</span>
                    {settings.showSimplifiedVerdicts ? (
                      <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${isPass ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {isPass ? 'Pass' : 'Fail'}
                      </span>
                    ) : (
                      <span className="font-mono text-primary">{cat.score}/100</span>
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
          <div className="space-y-3">
            {analysis.flaggedPrinciples.map((flag) => (
              <div key={flag.principleId} className="bg-card/50 rounded-xl p-4 border border-white/5">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {flag.status === 'Violated' ? <AlertTriangle className="text-red-500 w-5 h-5" /> :
                     flag.status === 'Partially Violated' ? <Info className="text-amber-500 w-5 h-5" /> :
                     <CheckCircle className="text-green-500 w-5 h-5" />}
                  </div>
                  <div>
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
            {analysis.reasoning}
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
            {analysis.sentinelCorrections?.map((correction, index) => (
              <div key={index} className="bg-amber-500/5 rounded-xl p-4 border border-amber-500/20">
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
            {analysis.representVoteProposal?.map((question, index) => (
              <div key={index} className="bg-card/50 rounded-xl p-4 border border-white/5">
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
      </div>
    </div>
  );
}
