"use client";

import { MapPin, Clock, IndianRupee, MessageCircle, Zap, Calendar, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface Job {
  id: string;
  title: string;
  description?: string;
  skill: string;
  location: string;
  budget?: string;
  urgency: "Today" | "Tomorrow";
  phone: string;
  postedAt?: string;
}

interface JobCardProps {
  job: Job;
  showDescription?: boolean;
}

export function JobCard({ job, showDescription = false }: JobCardProps) {
  const whatsappUrl = `https://wa.me/91${job.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi, I saw your job posting for "${job.title}" on RozgarSaathi. I'm interested in this work.`
  )}`;

  return (
    <Card className="group relative overflow-hidden border-border/40 bg-card transition-all duration-300 hover:border-border/60 hover:shadow-lg hover:shadow-foreground/[0.03]">
      {/* Hover gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <CardHeader className="relative pb-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {job.title}
          </h3>
          <Badge
            variant="secondary"
            className={cn(
              "shrink-0 gap-1 rounded-md border-0 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
              job.urgency === "Today"
                ? "bg-warning/10 text-warning"
                : "bg-muted text-muted-foreground"
            )}
          >
            {job.urgency === "Today" ? (
              <Zap className="h-2.5 w-2.5" />
            ) : (
              <Calendar className="h-2.5 w-2.5" />
            )}
            {job.urgency}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="relative space-y-3 pb-4">
        {showDescription && job.description && (
          <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{job.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary" className="rounded-md border-0 bg-primary/[0.06] px-2.5 py-1 text-[11px] font-medium text-primary">
            {job.skill}
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3 opacity-60" />
            {job.location}
          </span>
          {job.budget && (
            <span className="flex items-center gap-1">
              <IndianRupee className="h-3 w-3 opacity-60" />
              {job.budget}
            </span>
          )}
          {job.postedAt && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 opacity-60" />
              {job.postedAt}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="relative pt-0">
        <Button
          asChild
          size="sm"
          className="group/btn w-full gap-2 rounded-lg bg-[#25D366] font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#20BD5A] hover:shadow-md"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" />
            Contact on WhatsApp
            <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
