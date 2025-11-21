import { useSentinel } from '@/lib/store';
import { Link } from 'wouter';
import { FileText, Clock, ChevronRight, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { cn, formatVerdict } from '@/lib/utils';

export default function Cases() {
  const { cases, deleteCase, settings } = useSentinel();

  const handleDelete = async (e: React.MouseEvent, caseId: string, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (confirm(`Delete "${title}"? This action cannot be undone.`)) {
      await deleteCase(caseId);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 min-h-full flex flex-col">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl pb-4 pt-6 px-6 lg:px-12 border-b border-white/5 flex justify-between items-end">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight" data-testid="text-page-title">Cases</h1>
        <div className="text-xs font-mono text-muted-foreground mb-1" data-testid="text-records-count">{cases.length} RECORDS</div>
      </div>

      <div className="p-6 lg:px-12 flex-1">
        {cases.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 mt-20 opacity-60">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-2">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No saved analyses</h3>
            <p className="text-sm text-muted-foreground max-w-[200px]">
              Run an analysis and tap "Save Report" to build your case library.
            </p>
            <Link href="/">
              <Button className="mt-4" variant="outline" data-testid="button-start-analysis">Start Analysis</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {cases.map((c) => (
              <Link key={c.id} href={`/cases/${c.id}`}>
                <div className="bg-card hover:bg-card/80 transition-colors border border-white/5 rounded-xl p-4 cursor-pointer active:scale-[0.98] h-full" data-testid={`card-case-${c.id}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="space-y-1 flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate" data-testid={`text-case-title-${c.id}`}>{c.title || "Untitled Analysis"}</h3>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border",
                          c.overallVerdict === 'Aligned' ? "text-green-500 border-green-500/20 bg-green-500/10" :
                          c.overallVerdict === 'At Risk' ? "text-amber-500 border-amber-500/20 bg-amber-500/10" :
                          "text-red-500 border-red-500/20 bg-red-500/10"
                        )} data-testid={`text-verdict-${c.id}`}>
                          {formatVerdict(c.overallVerdict, settings.showSimplifiedVerdicts)}
                        </span>
                        <span className="text-xs text-muted-foreground truncate">{c.issueType}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      <span className="text-[10px] font-mono text-muted-foreground/60">
                        {format(new Date(c.createdAt), 'MMM d')}
                      </span>
                      <button
                        onClick={(e) => handleDelete(e, c.id, c.title)}
                        className="w-6 h-6 rounded-full hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                        data-testid={`button-delete-${c.id}`}
                      >
                        <X className="w-4 h-4 text-muted-foreground/40 group-hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex gap-2 flex-wrap">
                      {c.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 bg-white/5 rounded-full text-muted-foreground">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground/30 flex-shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
