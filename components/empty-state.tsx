import { SearchX, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No jobs found nearby",
  description = "Try adjusting your filters or check back later for new opportunities.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/50 bg-muted/20 py-14 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
        <SearchX className="h-5 w-5 text-muted-foreground" />
      </div>
      <h3 className="mb-1.5 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mb-5 max-w-xs text-xs leading-relaxed text-muted-foreground">{description}</p>
      <Button asChild variant="outline" size="sm" className="group h-8 gap-1.5 rounded-lg text-xs">
        <Link href="/post-job">
          Post a Job Instead
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Button>
    </div>
  );
}
