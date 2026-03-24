"use client";

import { MapPin, CheckCircle, MessageCircle, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface Worker {
  id: string;
  name: string;
  phone: string;
  skills: string[];
  location: string;
  available: boolean;
  verified?: boolean;
}

interface WorkerCardProps {
  worker: Worker;
}

export function WorkerCard({ worker }: WorkerCardProps) {
  const whatsappUrl = `https://wa.me/91${worker.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${worker.name}, I found your profile on RozgarSaathi. I have a job opportunity for you.`
  )}`;

  const initials = worker.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="group relative overflow-hidden border-border/40 transition-all duration-300 hover:border-border/60 hover:shadow-lg hover:shadow-foreground/[0.03]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <CardHeader className="relative pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-11 w-11 border border-border/40">
            <AvatarFallback className="bg-muted text-sm font-semibold text-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-semibold text-foreground">{worker.name}</h3>
              {worker.verified && (
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                  <CheckCircle className="h-2.5 w-2.5 text-primary-foreground" />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className={cn(
                  "rounded-md border-0 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                  worker.available
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <span className={cn(
                  "mr-1 h-1.5 w-1.5 rounded-full",
                  worker.available ? "bg-success animate-pulse" : "bg-muted-foreground"
                )} />
                {worker.available ? "Available" : "Busy"}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative space-y-3 pb-3">
        <div className="flex flex-wrap gap-1.5">
          {worker.skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="rounded-md border-0 bg-primary/[0.06] px-2 py-0.5 text-[11px] font-medium text-primary">
              {skill}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 opacity-60" />
          <span>{worker.location}</span>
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
