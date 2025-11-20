import { PRINCIPLES } from '@/lib/data';
import { useRoute, Link } from 'wouter';
import { ArrowLeft, Scale, HelpCircle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function PrincipleDetail() {
  const [, params] = useRoute('/principles/:id');
  const principle = PRINCIPLES.find(p => p.id === params?.id);

  if (!principle) return <div>Not found</div>;

  return (
    <div className="animate-in slide-in-from-right duration-500 bg-background min-h-full pb-10">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <Link href="/principles">
          <Button variant="ghost" size="icon" className="-ml-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft />
          </Button>
        </Link>
        <span className="font-mono font-medium text-primary tracking-wide">{principle.id}</span>
        <div className="w-9" /> 
      </div>

      <div className="p-6 lg:p-12 space-y-8 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold leading-tight mb-2">{principle.name}</h1>
          <span className="inline-block px-2 py-1 rounded-md bg-muted text-xs font-medium text-muted-foreground">
            {principle.category}
          </span>
        </div>

        <div className="space-y-4">
          <p className="text-lg text-foreground leading-relaxed font-medium">
            {principle.description}
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <span className="font-semibold">Weight:</span> 
             <div className="h-2 bg-muted w-24 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${principle.weight * 100}%` }} />
             </div>
             <span className="font-mono text-xs">{principle.weight}</span>
          </div>
        </div>

        {principle.explanation && (
          <div className="bg-card/50 border border-primary/10 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <Info className="w-4 h-4" />
              <h3 className="font-bold uppercase tracking-wider text-xs">Detailed Explanation</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {principle.explanation}
            </p>
          </div>
        )}

        <Separator className="bg-white/5" />

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Scale className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Sentinel Application</h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Sentinel cross-references this principle against legislative text to identify clauses that may disproportionately affect specific groups or lack clear justification. High-risk keywords trigger deeper semantic analysis.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <HelpCircle className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Guiding Questions</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              Does the text explicitly define who is subject to these rules?
            </li>
            <li className="flex gap-3 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              Are there exceptions or waivers that could be abused?
            </li>
            <li className="flex gap-3 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              Is the language neutral and free from targeted bias?
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
