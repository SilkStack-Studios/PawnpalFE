"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type WaitlistDialogProps = {
  trigger: ReactNode;
  className?: string;
};

export function WaitlistDialog({ trigger, className }: WaitlistDialogProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className={cn(
          "sm:max-w-[570px] w-[calc(100%-32px)] px-6 py-8 rounded-2xl",
          className
        )}
      >
        <DialogClose className="absolute right-4 top-4 text-[#374151] hover:text-[#111827]">
          <X className="size-5" />
        </DialogClose>
        {submitted ? (
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-24 h-24 bg-[#0B5C7E] rounded-full flex items-center justify-center shadow-md">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#0B5C7E] text-2xl font-bold">
                ✓
              </div>
            </div>
            <DialogHeader className="items-center text-center space-y-4">
              <DialogTitle className="text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                You&apos;re on the list!
              </DialogTitle>
              <DialogDescription className="text-[17px]/[28px] text-[#4B5563]">
                Thanks for joining the Pawnpal community! You&apos;ll be the first
                to know when we go live.
              </DialogDescription>
            </DialogHeader>
            <DialogClose asChild>
              <Button
                asChild
                className="w-full h-[56px] text-lg font-semibold bg-[#045A88] hover:bg-[#045A88]/90 text-white rounded-md"
              >
                <Link href="/">Return to homepage</Link>
              </Button>
            </DialogClose>
          </div>
        ) : (
          <>
            <DialogHeader className="items-center text-center space-y-4">
              <div className="w-28 h-24 bg-[#0B5C7E] rounded-2xl flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-lg shadow-md" />
              </div>
              <DialogTitle className="text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                Join the Pawnpal Waitlist
              </DialogTitle>
              <DialogDescription className="text-[17px]/[28px] text-[#4B5563]">
                Be the first to know when we launch and get early access to new features.
              </DialogDescription>
            </DialogHeader>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="waitlist-name" className="text-lg font-semibold text-[#1F2937]">
                  Name
                </Label>
                <Input
                  id="waitlist-name"
                  name="name"
                  placeholder="Enter your name"
                  className="h-[56px] text-base placeholder:text-[#9CA3AF]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="waitlist-email" className="text-lg font-semibold text-[#1F2937]">
                  Email
                </Label>
                <Input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="h-[56px] text-base placeholder:text-[#9CA3AF]"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full h-[56px] text-lg font-semibold bg-[#045A88] hover:bg-[#045A88]/90 text-white rounded-md"
              >
                Join Waitlist
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

