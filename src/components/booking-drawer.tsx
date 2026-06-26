"use client";

import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedExcursion: { title: string } | null;
}

export function BookingDrawer({ isOpen, onClose, selectedExcursion }: BookingDrawerProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="px-2 bg-zinc-950  border-zinc-800 text-zinc-100 sm:max-w-md overflow-y-auto">
        <SheetHeader className="space-y-2 text-left pt-6">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Reservation</span>
          <SheetTitle className="text-2xl font-serif text-zinc-100 font-light">
            {selectedExcursion ? `Secure Your Spot: ${selectedExcursion.title}` : "Plan Your Expedition"}
          </SheetTitle>
          <SheetDescription className="text-zinc-500 font-light text-xs">
            Submit your desired date. Our concierge team responds within 2 hours.
          </SheetDescription>
        </SheetHeader>

        <div className="py-8 space-y-8">
          {/* Calendar Block Container */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-widest text-zinc-400">Select Date</label>
            <div className=" p-2 bg-zinc-950 /40 rounded-none flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="text-zinc-200"
                classNames={{
                  selected: "bg-amber-500 text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 focus:bg-amber-500 focus:text-zinc-950",
                  today: "bg-amber-500 text-zinc-100",
                }}
              />
            </div>
          </div>

          {/* Premium Invisible Border Form Fields */}
          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm focus:outline-none focus:border-amber-500 text-zinc-200 font-light placeholder:text-zinc-600 transition-colors"
              />
            </div>

            <div className="relative">
              <input
                type="email"
                placeholder="Digital Mail Address"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm focus:outline-none focus:border-amber-500 text-zinc-200 font-light placeholder:text-zinc-600 transition-colors"
              />
            </div>
          </div>

          <Button 
            className="w-full rounded-none bg-zinc-100 hover:bg-amber-500 text-zinc-950 font-mono text-xs tracking-widest py-6 transition-colors duration-300"
            onClick={() => {
              alert(`Request received for ${selectedExcursion?.title || 'Expedition'} on ${date?.toDateString()}`);
              onClose();
            }}
          >
            CONFIRM REQUEST
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}