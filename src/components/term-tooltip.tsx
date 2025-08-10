
"use client";

import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";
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
          {React.Children.count(children) === 1 && React.isValidElement(children) ? (
             React.cloneElement(children as React.ReactElement, { className: `${children.props.className} text-primary cursor-help` })
          ) : (
             <span className="text-primary cursor-help flex items-center gap-1">
                {children}
                <HelpCircle className="h-4 w-4 text-muted-foreground/80" />
             </span>
          )}
        </TooltipTrigger>
        <TooltipContent className={cn("max-w-xs text-center bg-yellow-100/90 text-yellow-900 border-yellow-200 text-sm")} side="top">
          <p className="font-bold">{term}</p>
          <p>{explanation}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
