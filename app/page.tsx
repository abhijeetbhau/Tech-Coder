"use client";

import Link from "next/link";
import { Search, PlusCircle, ArrowRight, Briefcase, Users, MapPin, Zap, Shield, Sparkles, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { JobCard } from "@/components/job-card";
import { FloatingActionButton } from "@/components/floating-action-button";
import { mockJobs } from "@/lib/data";

export default function HomePage() {
  const nearbyJobs = mockJobs.slice(0, 3);

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Navbar />
      
      <main className="mx-auto max-w-6xl px-4 pt-6 md:pt-10">
        {/* Hero Section */}
        <section className="relative mb-20 md:mb-24">
          {/* Background decoration */}
          <div className="pointer-events-none absolute -top-20 left-1/2 h-[500px] w-[800px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/[0.08] via-transparent to-transparent" />
          
          <div className="relative text-center">
            <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.03] px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Connecting workers directly with employers</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
            
            <h1 className="animate-fade-up delay-75 mb-5 text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
              <span className="text-gradient">RozgarSaathi</span>
            </h1>
            <p className="animate-fade-up delay-150 mx-auto mb-4 max-w-lg text-pretty text-xl font-medium text-foreground/80 md:text-2xl">
              Roz ka kaam, bina dalal ke
            </p>
            <p className="animate-fade-up delay-225 mx-auto mb-10 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              India&apos;s hyperlocal job platform for skilled workers. Find plumbers, electricians, painters instantly in your area.
            </p>
            
            {/* Main Action Buttons */}
            <div className="animate-fade-up delay-300 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Button asChild size="lg" className="group h-12 gap-2.5 rounded-xl px-6 text-[15px] font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 md:h-14 md:px-8">
                <Link href="/jobs">
                  <Search className="h-[18px] w-[18px] transition-transform group-hover:scale-110" />
                  Find Work Nearby
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="group h-12 gap-2.5 rounded-xl border-border/60 px-6 text-[15px] font-semibold transition-all duration-300 hover:border-primary/30 hover:bg-primary/[0.03] md:h-14 md:px-8">
                <Link href="/post-job">
                  <PlusCircle className="h-[18px] w-[18px] transition-transform group-hover:rotate-90" />
                  Post a Job
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features - Bento Grid */}
        <section className="mb-20 md:mb-24">
          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {[
              {
                icon: Zap,
                title: "Instant Connect",
                desc: "Direct WhatsApp contact. No middlemen.",
                color: "primary",
              },
              {
                icon: Shield,
                title: "Verified Workers",
                desc: "Trusted professionals with reviews.",
                color: "success",
              },
              {
                icon: MapPin,
                title: "Hyperlocal",
                desc: "Workers within your neighborhood.",
                color: "warning",
              },
            ].map((feature, i) => (
              <Card 
                key={feature.title} 
                className={`group relative overflow-hidden border-0 bg-gradient-to-br from-${feature.color}/[0.04] to-${feature.color}/[0.08] shadow-none transition-all duration-300 hover:from-${feature.color}/[0.06] hover:to-${feature.color}/[0.12] animate-fade-up`}
                style={{ animationDelay: `${i * 75}ms` }}
              >
                <CardContent className="flex items-start gap-4 p-5 md:p-6">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-${feature.color}/10 transition-transform duration-300 group-hover:scale-110`}>
                    <feature.icon className={`h-5 w-5 text-${feature.color}`} />
                  </div>
                  <div>
                    <h3 className="mb-1 text-[15px] font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-20 md:mb-24">
          <div className="relative overflow-hidden rounded-2xl bg-foreground p-6 text-background md:rounded-3xl md:p-10">
            {/* Subtle pattern */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            <div className="relative grid grid-cols-3 gap-4 md:gap-8">
              {[
                { icon: Briefcase, value: "500+", label: "Active Jobs" },
                { icon: Users, value: "2000+", label: "Skilled Workers" },
                { icon: MapPin, value: "10+", label: "Cities" },
              ].map((stat, i) => (
                <div key={stat.label} className="text-center">
                  <div className="mb-2 flex items-center justify-center gap-1.5 md:gap-2">
                    <stat.icon className="h-4 w-4 opacity-50 md:h-5 md:w-5" />
                    <span className="text-2xl font-bold md:text-4xl">{stat.value}</span>
                  </div>
                  <p className="text-xs opacity-60 md:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nearby Jobs Preview */}
        <section className="mb-20 md:mb-24">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <Badge variant="secondary" className="mb-3 rounded-md border-0 bg-primary/[0.06] text-[11px] font-semibold uppercase tracking-wide text-primary">
                Live Opportunities
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Jobs Near You</h2>
            </div>
            <Button asChild variant="ghost" size="sm" className="group gap-1.5 text-muted-foreground hover:text-primary">
              <Link href="/jobs">
                View all
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyJobs.map((job, i) => (
              <div key={job.id} className="animate-fade-up" style={{ animationDelay: `${i * 75}ms` }}>
                <JobCard job={job} />
              </div>
            ))}
          </div>
        </section>

        {/* Worker CTA */}
        <section className="mb-8">
          <Card className="group relative overflow-hidden border border-border/40 bg-gradient-to-br from-card via-card to-accent/30 shadow-sm transition-all duration-500 hover:border-primary/20 hover:shadow-lg">
            <CardContent className="relative flex flex-col items-center gap-6 p-6 text-center md:flex-row md:p-8 md:text-left">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-bold text-foreground md:text-xl">
                  Are you a skilled worker?
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  Register now and get job notifications directly on WhatsApp. Join 2000+ workers earning with RozgarSaathi.
                </p>
              </div>
              <Button asChild size="lg" className="group/btn h-11 gap-2 rounded-xl px-5 font-semibold shadow-lg shadow-primary/20 md:h-12 md:px-6">
                <Link href="/register">
                  <Star className="h-4 w-4 transition-transform group-hover/btn:rotate-12" />
                  Register Now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <FloatingActionButton />
    </div>
  );
}
