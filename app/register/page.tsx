"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, User, Phone, Wrench, MapPin, ArrowLeft, ArrowRight, UserPlus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Navbar } from "@/components/navbar";
import { WorkerCard } from "@/components/worker-card";
import { skills, locations } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    skills: [] as string[],
    location: "",
    available: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleChange = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background pb-24 md:pb-8">
        <Navbar />
        <main className="mx-auto max-w-md px-4 pt-8">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="animate-scale-in mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10">
              <CheckCircle className="h-7 w-7 text-success" />
            </div>
            <h2 className="animate-fade-up mb-2 text-lg font-bold text-foreground">
              Registration Successful!
            </h2>
            <p className="animate-fade-up delay-75 text-sm text-muted-foreground">
              Your profile is now visible to employers
            </p>
          </div>

          <div className="animate-fade-up delay-150">
            <WorkerCard
              worker={{
                id: "preview",
                name: formData.name,
                phone: formData.phone,
                skills: formData.skills,
                location: formData.location,
                available: formData.available,
                verified: false,
              }}
            />
          </div>

          <Card className="animate-fade-up delay-225 mt-4 border-primary/20 bg-primary/[0.03]">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/10">
                <Phone className="h-4 w-4 text-[#25D366]" />
              </div>
              <p className="text-xs text-muted-foreground">
                Job notifications will be sent to{" "}
                <span className="font-medium text-foreground">{formData.phone}</span>
              </p>
            </CardContent>
          </Card>

          <div className="animate-fade-up delay-300 mt-5 flex justify-center gap-2">
            <Button asChild variant="outline" size="sm" className="h-9 rounded-lg">
              <Link href="/jobs">Browse Jobs</Link>
            </Button>
            <Button asChild size="sm" className="h-9 rounded-lg">
              <Link href="/">Go Home</Link>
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
              <UserPlus className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Worker Registration</CardTitle>
            <CardDescription className="text-sm">
              Register to receive job notifications on WhatsApp
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 md:p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-1.5">
                <Label htmlFor="name" className="flex items-center gap-1.5 text-xs font-medium">
                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="h-10 rounded-lg border-border/40 text-sm"
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="flex items-center gap-1.5 text-xs font-medium">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                  Phone Number <span className="text-destructive">*</span>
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
                  Job notifications will be sent via WhatsApp
                </p>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5 text-xs font-medium">
                  <Wrench className="h-3.5 w-3.5 text-muted-foreground" />
                  Skills <span className="text-destructive">*</span>
                  <span className="text-[10px] font-normal text-muted-foreground">(Select all that apply)</span>
                </Label>
                <div className="grid grid-cols-2 gap-2 rounded-xl border border-border/40 bg-muted/20 p-3">
                  {skills.map((skill) => {
                    const isSelected = formData.skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-all duration-200",
                          isSelected
                            ? "border-primary/30 bg-primary/[0.06] text-primary"
                            : "border-transparent bg-background text-foreground hover:border-border"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-muted-foreground/30"
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                        <span className="text-xs font-medium">{skill}</span>
                      </button>
                    );
                  })}
                </div>
                {formData.skills.length === 0 && (
                  <p className="text-[10px] text-destructive">
                    Please select at least one skill
                  </p>
                )}
              </div>

              {/* Location */}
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
                    <SelectValue placeholder="Select your area" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!formData.location && (
                  <p className="text-[10px] text-destructive">
                    Please select a location
                  </p>
                )}
              </div>

              {/* Availability Toggle */}
              <div className="flex items-center justify-between rounded-xl border border-border/40 bg-muted/20 p-3">
                <div className="space-y-0.5">
                  <Label htmlFor="available" className="text-xs font-medium">
                    Available for Work
                  </Label>
                  <p className="text-[10px] text-muted-foreground">
                    Show that you are ready to take jobs
                  </p>
                </div>
                <Switch
                  id="available"
                  checked={formData.available}
                  onCheckedChange={(checked) => handleChange("available", checked)}
                />
              </div>

              <Button
                type="submit"
                className="group h-11 w-full gap-2 rounded-lg text-sm font-semibold shadow-lg shadow-primary/20"
                disabled={isSubmitting || formData.skills.length === 0 || !formData.location}
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Registering...
                  </>
                ) : (
                  <>
                    Complete Registration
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
