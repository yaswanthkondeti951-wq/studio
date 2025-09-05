"use client";

import { Bot, User } from "lucide-react";
import { format } from "date-fns";

import { cn } from "@/lib/utils";
import type { Message } from "@/app/page";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import CodeBlock from "./code-block";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-4",
        isUser && "justify-end"
      )}
    >
      {!isUser && (
        <Avatar className="h-8 w-8 border">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-md rounded-lg p-3",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-card"
        )}
      >
        <CodeBlock text={message.content} />
        <p className="mt-2 text-xs text-muted-foreground/80">
          {format(message.createdAt, "h:mm a")}
        </p>
      </div>
      {isUser && (
         <Avatar className="h-8 w-8 border">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
