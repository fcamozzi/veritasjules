"use client";

import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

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
             React.cloneElement(children as React.ReactElement, { className: `${children.props.className} underline decoration-dotted decoration-muted-foreground/50 cursor-help` })
          ) : (
             <span className="underline decoration-dotted decoration-muted-foreground/50 cursor-help flex items-center gap-1">
                {children}
                <HelpCircle className="h-4 w-4 text-muted-foreground/80" />
             </span>
          )}
        </TooltipTrigger>
        <TooltipContent className="max-w-xs text-center" side="top">
          <p className="font-bold">{term}</p>
          <p className="text-sm text-muted-foreground">{explanation}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
