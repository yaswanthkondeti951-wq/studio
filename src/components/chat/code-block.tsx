"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeBlockProps {
  text: string;
}

export default function CodeBlock({ text }: CodeBlockProps) {
  const [copiedStates, setCopiedStates] = useState<boolean[]>([]);

  const handleCopy = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    const newCopiedStates = [...copiedStates];
    newCopiedStates[index] = true;
    setCopiedStates(newCopiedStates);
    setTimeout(() => {
      const resetCopiedStates = [...newCopiedStates];
      resetCopiedStates[index] = false;
      setCopiedStates(resetCopiedStates);
    }, 2000);
  };
  
  if (typeof text !== 'string') {
    return <div className="whitespace-pre-wrap">{text}</div>;
  }

  const parts = text.split(/(```[\s\S]*?```)/);
  
  if (parts.length <= 1) {
    return <div className="whitespace-pre-wrap">{text}</div>;
  }

  let codeBlockIndex = 0;

  return (
    <div className="space-y-2">
      {parts.map((part, index) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const currentCodeIndex = codeBlockIndex;
          const codeContent = part.slice(3, -3).trim();
          const language = codeContent.split('\n')[0] || '';
          const code = codeContent.slice(language.length).trim();
          
          codeBlockIndex++;

          return (
            <div key={index} className="relative rounded-md bg-muted/50 font-code">
              <div className="flex items-center justify-between px-4 py-2 border-b">
                <span className="text-sm text-muted-foreground">{language}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => handleCopy(code, currentCodeIndex)}
                >
                  {copiedStates[currentCodeIndex] ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span className="sr-only">Copy code</span>
                </Button>
              </div>
              <pre className="p-4 text-sm overflow-x-auto bg-transparent border-0 m-0">
                <code>{code}</code>
              </pre>
            </div>
          );
        }
        return <p key={index} className="whitespace-pre-wrap">{part}</p>;
      })}
    </div>
  );
}
