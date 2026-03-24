"use client";

import { useState, useEffect } from "react";
import { Filter, X, Search, Briefcase, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Navbar } from "@/components/navbar";
import { JobCard } from "@/components/job-card";
import { JobCardSkeleton } from "@/components/job-card-skeleton";
import { EmptyState } from "@/components/empty-state";
import { FloatingActionButton } from "@/components/floating-action-button";
import { mockJobs, skills, locations } from "@/lib/data";

export default function JobsPage() {
  const [skillFilter, setSkillFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSkill = skillFilter === "all" || job.skill === skillFilter;
    const matchesLocation =
      locationFilter === "all" || job.location.includes(locationFilter.split(",")[0]);
    return matchesSkill && matchesLocation;
  });

  const clearFilters = () => {
    setSkillFilter("all");
    setLocationFilter("all");
  };

  const hasActiveFilters = skillFilter !== "all" || locationFilter !== "all";

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-6 md:pt-8">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background">
              <Briefcase className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">Find Jobs</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Browse available opportunities in your area
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 rounded-xl border border-border/40 bg-card p-3 md:p-4">
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Filters</span>
            </div>
            
            <Select value={skillFilter} onValueChange={setSkillFilter}>
              <SelectTrigger className="h-9 w-[140px] rounded-lg border-border/40 bg-background text-xs md:w-[160px] md:text-sm">
                <SelectValue placeholder="All Skills" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Skills</SelectItem>
                {skills.map((skill) => (
                  <SelectItem key={skill} value={skill}>
                    {skill}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="h-9 w-[140px] rounded-lg border-border/40 bg-background text-xs md:w-[180px] md:text-sm">
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-9 gap-1 rounded-lg px-2.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </Button>
            )}
          </div>

          {/* Active Filter Pills */}
          {hasActiveFilters && (
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border/40 pt-3">
              {skillFilter !== "all" && (
                <Badge variant="secondary" className="gap-1 rounded-md border-0 bg-primary/[0.06] py-0.5 text-xs text-primary">
                  {skillFilter}
                  <button onClick={() => setSkillFilter("all")} className="ml-0.5 opacity-60 hover:opacity-100">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {locationFilter !== "all" && (
                <Badge variant="secondary" className="gap-1 rounded-md border-0 bg-primary/[0.06] py-0.5 text-xs text-primary">
                  {locationFilter}
                  <button onClick={() => setLocationFilter("all")} className="ml-0.5 opacity-60 hover:opacity-100">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        {!isLoading && (
          <div className="mb-5 flex items-center gap-1.5">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredJobs.length}</span>{" "}
              job{filteredJobs.length !== 1 ? "s" : ""} found
            </p>
          </div>
        )}

        {/* Job List */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <JobCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job, i) => (
              <div key={job.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                <JobCard job={job} showDescription />
              </div>
            ))}
          </div>
        )}
      </main>

      <FloatingActionButton />
    </div>
  );
}
