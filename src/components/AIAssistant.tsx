"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { conversationalReviewAssistant } from '@/ai/flows/conversational-review-assistant';
import { MOCK_REVIEWS } from '@/lib/mock-data';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AIAssistant() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I can answer questions about the customer reviews for this product. What would you like to know?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await conversationalReviewAssistant({
        question: userMsg,
        reviewData: MOCK_REVIEWS.join('\n')
      });
      setMessages(prev => [...prev, { role: 'assistant', content: response.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error analyzing the reviews. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass h-[500px] flex flex-col border-none overflow-hidden">
      <CardHeader className="py-4 border-b border-white/10 flex flex-row items-center gap-2">
        <Bot className="w-5 h-5 text-primary" />
        <CardTitle className="text-sm font-headline uppercase tracking-wider">Sphere Assistant</CardTitle>
        <Sparkles className="w-4 h-4 text-primary ml-auto animate-pulse-slow" />
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full p-4">
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                  m.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-none' 
                    : 'bg-muted text-foreground rounded-tl-none border border-white/5'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted p-3 rounded-2xl rounded-tl-none border border-white/5 flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t border-white/10 bg-black/20">
        <div className="flex w-full gap-2">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about battery, camera, support..."
            className="bg-background/50 border-white/10 focus-visible:ring-primary"
          />
          <Button onClick={handleSend} size="icon" disabled={isLoading} className="bg-primary hover:bg-primary/80">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}