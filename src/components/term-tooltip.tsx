
"use client";

import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';

interface TermTooltipProps {
  term: string;
  explanation: string;
  children: React.ReactNode;
}

export function TermTooltip({ term, explanation, children }: TermTooltipProps) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
            <span className="text-primary cursor-help font-semibold">
                {children}
            </span>
        </TooltipTrigger>
        <TooltipContent className={cn("max-w-xs text-center bg-background border-primary text-foreground")} side="top">
          <p className="font-bold text-primary">{term}</p>
          <p>{explanation}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
