'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, Feather } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { askAssistantAction } from '@/ai/actions';
import { MOCK_REVIEWS } from '@/data/products';
import type {
  AssistantMessage,
  ProductProfile,
  ReviewItem,
} from '@/types/review';

interface AIAssistantProps {
  productName?: string;
  reviews?: ReviewItem[];
  profile?: ProductProfile;
}

const DEFAULT_REVIEWS: ReviewItem[] = MOCK_REVIEWS.map((text, idx) => ({
  id: `default-${idx}`,
  source: (['Google', 'Reddit', 'Amazon', 'App Store'] as const)[idx % 4],
  author: 'Verified Reader',
  timestamp: 'Recent',
  rating: idx % 2 === 0 ? 5 : 2,
  text,
  sentiment: idx % 2 === 0 ? 'Positive' : 'Negative',
  emotion: idx % 2 === 0 ? 'Satisfied' : 'Frustrated',
  verifiedHuman: true,
}));

const SUGGESTED_PROMPTS = [
  'What material is it made of?',
  'Who invented it?',
  'How is it made?',
  'Main complaints?',
];

export function AIAssistant({
  productName = 'this product',
  reviews = DEFAULT_REVIEWS,
  profile,
}: AIAssistantProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Press Correspondent Desk ready for ${productName}. Ask about its materials, inventor history, manufacturing, fame, or customer feedback.`,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const bottomAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([
      {
        id: `welcome-${productName}`,
        role: 'assistant',
        content: `Press Correspondent Desk ready for ${productName}. Ask about its materials, inventor history, manufacturing, fame, or customer feedback.`,
      },
    ]);
    setInput('');
  }, [productName]);

  useEffect(() => {
    bottomAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLoading]);

  const handleSend = async (promptOverride?: string) => {
    const questionText = (promptOverride ?? input).trim();
    if (!questionText || isLoading) return;

    if (!promptOverride) {
      setInput('');
    }

    const userMessage: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: questionText,
    };

    const nextHistory = [...messages, userMessage].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await askAssistantAction({
        productName,
        question: questionText,
        reviews,
        profile,
        history: nextHistory,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.answer,
          mode: response.mode,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content:
            'Correspondent desk encountered a temporary delay. Please try rephrasing or retrying.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border border-[#171512] bg-[#efe8d8] flex flex-col h-[460px]">
      <div className="px-4 py-3 border-b-2 border-[#171512] bg-[#e6decb] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Feather className="w-4 h-4 text-[#9b2226]" />
          <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#171512]">
            Correspondent Q&amp;A Desk
          </h4>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#171512] text-[#171512]">
          Ask Anything
        </span>
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full p-4">
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 text-xs sm:text-sm whitespace-pre-line leading-relaxed border ${
                    m.role === 'user'
                      ? 'bg-[#171512] text-[#f4efe2] border-[#171512]'
                      : 'bg-[#f8f4ea] text-[#171512] border-[#b7ad98]'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#f8f4ea] border border-[#b7ad98] px-3 py-2 font-mono text-xs text-[#575046]">
                  Checking press dispatches...
                </div>
              </div>
            )}
            <div ref={bottomAnchorRef} />
          </div>
        </ScrollArea>
      </div>

      <div className="p-3 border-t border-[#171512] bg-[#e6decb] space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={isLoading}
              onClick={() => handleSend(chip)}
              className="font-mono text-[10px] px-2 py-1 border border-[#171512]/40 bg-[#f4efe2] hover:bg-[#171512] hover:text-[#f4efe2] text-[#171512] transition-colors disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about materials, inventor, complaints..."
            aria-label="Ask Correspondent Desk"
            className="bg-[#f8f4ea] border-[#171512] text-[#171512] placeholder:text-[#787064] rounded-none focus-visible:ring-1 focus-visible:ring-[#9b2226] h-9 text-sm"
          />
          <Button
            type="button"
            onClick={() => handleSend()}
            size="icon"
            disabled={isLoading || !input.trim()}
            aria-label="Send inquiry"
            className="rounded-none bg-[#9b2226] hover:bg-[#7d1b1e] text-[#f4efe2] h-9 w-9 shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
