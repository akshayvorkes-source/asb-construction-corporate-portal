import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Hammer, Loader2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { chatService } from '@/lib/chat';
import { MessageBubble } from './MessageBubble';
import { toast } from 'sonner';
import type { Message } from '../../../worker/types';
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [showScrollButton, setShowScrollButton] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  // Load existing history on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await chatService.getMessages();
        if (response.success && response.data?.messages) {
          setMessages(response.data.messages);
        }
      } catch (error) {
        console.error('Failed to load chat history:', error);
      }
    };
    loadHistory();
  }, []);
  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTo({
          top: viewport.scrollHeight,
          behavior
        });
      }
    }
  }, []);
  // Optimized auto-scroll with requestAnimationFrame for DOM synchronization
  useEffect(() => {
    if (isOpen) {
      const rafId = requestAnimationFrame(() => {
        scrollToBottom(isLoading || streamingMessage ? 'smooth' : 'auto');
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [messages, streamingMessage, isLoading, isOpen, scrollToBottom]);
  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 100;
    setShowScrollButton(!isAtBottom);
  };
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input.trim();
    setInput('');
    setIsLoading(true);
    setStreamingMessage('');
    try {
      let accumulatedContent = '';
      const response = await chatService.sendMessage(currentInput, undefined, (chunk) => {
        accumulatedContent += chunk;
        setStreamingMessage(accumulatedContent);
      });
      if (!response.success) {
        toast.error('Failed to send message. Please try again.');
        return;
      }
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: accumulatedContent,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Connection error with the AI Assistant.');
    } finally {
      setIsLoading(false);
      setStreamingMessage('');
    }
  };
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-[90vw] sm:w-[400px] h-[600px] glass-panel bg-black/80 backdrop-blur-2xl rounded-3xl border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sand/20 flex items-center justify-center border border-sand/30">
                  <Hammer className="h-5 w-5 text-sand" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">ASB Assistant</h3>
                  <p className="text-sand text-[10px] font-medium uppercase tracking-wider">Virtual Architect</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            {/* Chat Area */}
            <div className="flex-1 relative overflow-hidden">
              <ScrollArea 
                className="h-full p-4" 
                ref={scrollAreaRef}
                onScrollCapture={handleScroll}
              >
                <div className="space-y-4 pb-6">
                  {messages.length === 0 && !isLoading && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-10 px-6"
                    >
                      <p className="text-white/40 text-sm italic">
                        "Welcome! I am your ASB Virtual Architect. How can I assist you with your construction journey in Mauritius today?"
                      </p>
                    </motion.div>
                  )}
                  {messages.map((msg) => (
                    <MessageBubble key={msg.id} role={msg.role} content={msg.content} />
                  ))}
                  <AnimatePresence mode="popLayout">
                    {streamingMessage && (
                      <MessageBubble key="streaming" role="assistant" content={streamingMessage} />
                    )}
                    {isLoading && !streamingMessage && (
                      <motion.div
                        key="loader"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex justify-start mb-4"
                      >
                        <div className="glass-panel bg-white/10 px-4 py-3 rounded-2xl rounded-tl-none border-white/10">
                          <Loader2 className="h-4 w-4 text-sand animate-spin" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div ref={lastMessageRef} className="h-px w-full" />
                </div>
              </ScrollArea>
              {/* Scroll to bottom affordance */}
              <AnimatePresence>
                {showScrollButton && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    onClick={() => scrollToBottom()}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-sand text-charcoal p-2 rounded-full shadow-lg z-10 hover:scale-110 transition-transform"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            {/* Input Area */}
            <div className="p-5 border-t border-white/10 bg-black/40 shrink-0">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about our services..."
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl focus-visible:ring-sand h-11"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isLoading}
                  className="bg-sand hover:bg-sand/90 text-charcoal rounded-xl shrink-0 h-11 w-11 transition-all"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "h-16 w-16 rounded-full shadow-2xl transition-all duration-500 group z-50",
          isOpen ? "bg-white text-charcoal rotate-90" : "bg-sand text-charcoal hover:scale-110 shadow-glow"
        )}
      >
        {isOpen ? (
          <X className="h-7 w-7" />
        ) : (
          <div className="relative">
             <MessageSquare className="h-7 w-7 group-hover:scale-110 transition-transform" />
             <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
          </div>
        )}
      </Button>
    </div>
  );
}