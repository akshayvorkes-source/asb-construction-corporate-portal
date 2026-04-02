import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
interface MessageBubbleProps {
  role: 'user' | 'assistant' | 'system';
  content: string;
}
export function MessageBubble({ role, content }: MessageBubbleProps) {
  if (role === 'system') return null;
  const isUser = role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex w-full mb-4",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed",
          isUser 
            ? "bg-sand text-charcoal font-semibold rounded-tr-none shadow-lg" 
            : "glass-panel bg-white/10 text-white rounded-tl-none border-white/10"
        )}
      >
        {content}
      </div>
    </motion.div>
  );
}