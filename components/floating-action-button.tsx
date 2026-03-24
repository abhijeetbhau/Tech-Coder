"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingActionButton() {
  return (
    <Button
      asChild
      size="icon"
      className="fixed bottom-20 right-4 z-40 h-12 w-12 rounded-full shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/30 md:bottom-6 md:right-6"
    >
      <Link href="/post-job">
        <Plus className="h-5 w-5" />
        <span className="sr-only">Post a Job</span>
      </Link>
    </Button>
  );
}
