import { PRINCIPLES, MOCK_CATEGORIES } from '@/lib/data';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search, ChevronRight } from 'lucide-react';
import { Link } from 'wouter';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function Principles() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string | null>(null);

  const filteredPrinciples = PRINCIPLES.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter ? p.category === filter : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="animate-in fade-in duration-500">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl pb-4 pt-6 px-6 lg:px-12 border-b border-white/5 space-y-4">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Principles</h1>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search governance principles..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-white/10 h-10 text-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6">
          <Badge 
            variant={filter === null ? "default" : "outline"}
            onClick={() => setFilter(null)}
            className="cursor-pointer whitespace-nowrap h-8 px-4 rounded-full"
          >
            All
          </Badge>
          {MOCK_CATEGORIES.map(cat => (
            <Badge
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              onClick={() => setFilter(cat === filter ? null : cat)}
              className="cursor-pointer whitespace-nowrap h-8 px-4 rounded-full border-white/10 hover:bg-white/5"
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      <div className="p-6 lg:p-12">
        {/* Mobile: Vertical Grid, Desktop: Horizontal Scroll */}
        <div className="md:hidden grid grid-cols-1 gap-4">
          {filteredPrinciples.map((p) => (
            <Link key={p.id} href={`/principles/${p.id}`}>
              <div className="group bg-card hover:bg-card/80 transition-colors border border-white/5 rounded-xl p-4 cursor-pointer active:scale-[0.98] h-full flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-mono text-xs text-primary font-medium px-1.5 py-0.5 bg-primary/10 rounded">{p.id}</span>
                  <ChevronRight className="text-muted-foreground/50 w-4 h-4 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{p.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{p.category}</p>
                <p className="text-sm text-muted-foreground/80 line-clamp-2 leading-relaxed flex-1">
                  {p.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Desktop: Horizontal Scroll */}
        <div className="hidden md:flex gap-4 overflow-x-auto pb-4">
          {filteredPrinciples.map((p) => (
            <Link key={p.id} href={`/principles/${p.id}`}>
              <div className="group bg-card hover:bg-card/80 transition-colors border border-white/5 rounded-xl p-4 cursor-pointer active:scale-[0.98] flex flex-col w-80 flex-shrink-0">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-mono text-xs text-primary font-medium px-1.5 py-0.5 bg-primary/10 rounded">{p.id}</span>
                  <ChevronRight className="text-muted-foreground/50 w-4 h-4 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{p.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{p.category}</p>
                <p className="text-sm text-muted-foreground/80 line-clamp-3 leading-relaxed flex-1">
                  {p.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        
        {filteredPrinciples.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No principles found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
