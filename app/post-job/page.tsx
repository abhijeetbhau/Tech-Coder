"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, PlusCircle, Briefcase, FileText, Wrench, MapPin, IndianRupee, Clock, Phone, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Navbar } from "@/components/navbar";
import { skills, locations } from "@/lib/data";

export default function PostJobPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    skill: "",
    location: "",
    budget: "",
    urgency: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSubmitting(false);
    setIsSuccess(true);

    setTimeout(() => {
      router.push("/jobs");
    }, 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background pb-24 md:pb-8">
        <Navbar />
        <main className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
          <div className="animate-scale-in mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-success/10">
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
          <h2 className="animate-fade-up mb-2 text-xl font-bold text-foreground">
            Job Posted Successfully!
          </h2>
          <p className="animate-fade-up delay-75 mb-8 text-sm text-muted-foreground">
            Your job is now live. Workers will contact you on WhatsApp soon.
          </p>
          <div className="animate-fade-up delay-150 flex gap-2">
            <Button asChild variant="outline" size="sm" className="h-9 rounded-lg">
              <Link href="/jobs">View All Jobs</Link>
            </Button>
            <Button asChild size="sm" className="h-9 rounded-lg">
              <Link href="/post-job" onClick={() => setIsSuccess(false)}>
                Post Another
              </Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Navbar />

      <main className="mx-auto max-w-lg px-4 pt-6 md:pt-8">
        {/* Back Link */}
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <Card className="overflow-hidden border-border/40">
          <CardHeader className="border-b border-border/40 bg-muted/30 pb-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-background">
              <PlusCircle className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Post a Job</CardTitle>
            <CardDescription className="text-sm">
              Fill in the details to find skilled workers nearby
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 md:p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Job Title */}
              <div className="space-y-1.5">
                <Label htmlFor="title" className="flex items-center gap-1.5 text-xs font-medium">
                  <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                  Job Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Bathroom Pipeline Repair"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  className="h-10 rounded-lg border-border/40 text-sm"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <Label htmlFor="description" className="flex items-center gap-1.5 text-xs font-medium">
                  <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe the work that needs to be done..."
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={3}
                  className="rounded-lg border-border/40 text-sm"
                />
              </div>

              {/* Skill & Location Row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="skill" className="flex items-center gap-1.5 text-xs font-medium">
                    <Wrench className="h-3.5 w-3.5 text-muted-foreground" />
                    Required Skill <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.skill}
                    onValueChange={(value) => handleChange("skill", value)}
                  >
                    <SelectTrigger id="skill" className="h-10 rounded-lg border-border/40 text-sm">
                      <SelectValue placeholder="Select skill" />
                    </SelectTrigger>
                    <SelectContent>
                      {skills.map((skill) => (
                        <SelectItem key={skill} value={skill}>
                          {skill}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="location" className="flex items-center gap-1.5 text-xs font-medium">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                    Location <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.location}
                    onValueChange={(value) => handleChange("location", value)}
                  >
                    <SelectTrigger id="location" className="h-10 rounded-lg border-border/40 text-sm">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Budget & Urgency Row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="budget" className="flex items-center gap-1.5 text-xs font-medium">
                    <IndianRupee className="h-3.5 w-3.5 text-muted-foreground" />
                    Budget
                  </Label>
                  <Input
                    id="budget"
                    placeholder="e.g., 500-800"
                    value={formData.budget}
                    onChange={(e) => handleChange("budget", e.target.value)}
                    className="h-10 rounded-lg border-border/40 text-sm"
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Enter a range in rupees
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="urgency" className="flex items-center gap-1.5 text-xs font-medium">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                    Urgency <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.urgency}
                    onValueChange={(value) => handleChange("urgency", value)}
                  >
                    <SelectTrigger id="urgency" className="h-10 rounded-lg border-border/40 text-sm">
                      <SelectValue placeholder="When needed?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Today">Today (Urgent)</SelectItem>
                      <SelectItem value="Tomorrow">Tomorrow</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="flex items-center gap-1.5 text-xs font-medium">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                  Contact Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  pattern="[0-9]{10}"
                  className="h-10 rounded-lg border-border/40 text-sm"
                  required
                />
                <p className="text-[10px] text-muted-foreground">
                  Workers will contact you on WhatsApp
                </p>
              </div>

              <Button 
                type="submit" 
                className="group h-11 w-full gap-2 rounded-lg text-sm font-semibold shadow-lg shadow-primary/20" 
                disabled={isSubmitting || !formData.skill || !formData.location || !formData.urgency}
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Posting...
                  </>
                ) : (
                  <>
                    Post Job
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
