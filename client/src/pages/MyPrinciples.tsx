import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { PRINCIPLES } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function MyPrinciples() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.selectedPrinciples) {
      setSelectedIds(new Set(user.selectedPrinciples));
    }
  }, [user]);

  if (isLoading) return <div className="p-6 text-center text-muted-foreground">Loading...</div>;
  if (!isAuthenticated) {
    window.location.href = '/api/login';
    return null;
  }

  const handleToggle = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/user/principles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ principleIds: Array.from(selectedIds) }),
      });
      if (!response.ok) throw new Error('Failed to save');
      toast({
        title: "Principles Updated",
        description: `You've selected ${selectedIds.size} principles for analysis.`,
      });
    } catch (error) {
      console.error('Error saving principles:', error);
      toast({
        title: "Error",
        description: "Failed to save your principles.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const selectAll = () => setSelectedIds(new Set(PRINCIPLES.map(p => p.id)));
  const clearAll = () => setSelectedIds(new Set());

  return (
    <div className="animate-in slide-in-from-right duration-500 pb-8">
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft />
          </Button>
        </Link>
        <span className="font-semibold">Select Your Principles</span>
        <div className="w-10" />
      </div>

      <div className="px-6 py-6 max-w-4xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-muted-foreground">
            Choose which governance principles are most important to you. Sentinel will analyze texts using only your selected framework.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={selectAll} data-testid="button-select-all">
              Select All
            </Button>
            <Button variant="outline" size="sm" onClick={clearAll} data-testid="button-clear-all">
              Clear All
            </Button>
            <span className="text-sm text-muted-foreground ml-auto">
              {selectedIds.size} / {PRINCIPLES.length} selected
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {Array.from(new Set(PRINCIPLES.map(p => p.category))).map(category => (
            <div key={category} className="space-y-3">
              <h3 className="font-semibold text-sm text-primary">{category}</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {PRINCIPLES.filter(p => p.category === category).map(principle => (
                  <label
                    key={principle.id}
                    className="flex items-start gap-3 p-3 rounded-lg border border-white/5 hover:border-primary/30 cursor-pointer transition-colors"
                    data-testid={`label-principle-${principle.id}`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.has(principle.id)}
                      onChange={() => handleToggle(principle.id)}
                      className="mt-1"
                      data-testid={`checkbox-principle-${principle.id}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{principle.name}</div>
                      <div className="text-xs text-muted-foreground">{principle.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-6">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1"
            data-testid="button-save-principles"
          >
            {isSaving ? "Saving..." : "Save My Framework"}
          </Button>
        </div>
      </div>
    </div>
  );
}
