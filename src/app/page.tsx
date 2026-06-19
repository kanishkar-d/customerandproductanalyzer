"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  ShieldCheck, 
  Zap, 
  BrainCircuit, 
  BarChart3, 
  Activity, 
  Globe, 
  Target,
  ArrowRight,
  Sparkles,
  Award,
  AlertTriangle,
  Flame,
  MessageSquareText
} from 'lucide-react';
import { ReviewDNAChart } from '@/components/ReviewDNAChart';
import { SentimentDistribution } from '@/components/SentimentDistribution';
import { AIAssistant } from '@/components/AIAssistant';
import { MOCK_DNA_METRICS, MOCK_TOPICS, MOCK_REVIEWS } from '@/lib/mock-data';

export default function Home() {
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    if (!search.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="p-6 border-b border-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(138,99,255,0.4)] group-hover:scale-105 transition-transform">
              <Zap className="text-white fill-white" />
            </div>
            <span className="font-headline text-2xl font-bold tracking-tight">
              ReviewSphere <span className="text-primary">AI</span>
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Analyzer</a>
            <a href="#" className="hover:text-primary transition-colors">Battle Arena</a>
            <a href="#" className="hover:text-primary transition-colors">Brand Health</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
          </div>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
            Sign In
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        {/* Hero & Search */}
        {!hasSearched ? (
          <div className="text-center space-y-8 py-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <Sparkles className="w-3.5 h-3.5" />
              Neural Sentiment Analysis v2.5
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight max-w-4xl mx-auto">
              Extract <span className="text-gradient">Intelligence</span> From Every Opinion
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The world's most advanced AI platform for product intelligence, sentiment tracking, and cross-platform review aggregation.
            </p>
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter product, app, movie, or brand name..." 
                    className="h-14 pl-12 bg-card border-white/10 text-lg rounded-xl focus-visible:ring-primary"
                  />
                </div>
                <Button 
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="h-14 px-8 bg-primary hover:bg-primary/80 text-white rounded-xl shadow-lg"
                >
                  {isSearching ? "Processing..." : "Analyze Now"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              {['iPhone 15 Pro', 'Baldur\'s Gate 3', 'Tesla Model 3', 'Starbucks'].map((term) => (
                <button 
                  key={term}
                  onClick={() => { setSearch(term); handleSearch(); }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-muted-foreground"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-700">
            {/* Analysis Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h2 className="text-4xl font-headline font-bold">{search}</h2>
                  <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/30 border-green-500/30 px-3">
                    B+ Overall Rating
                  </Badge>
                </div>
                <p className="text-muted-foreground flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Analyzed 12,450 reviews across 8 platforms
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="glass border-white/10">Compare</Button>
                <Button className="bg-primary hover:bg-primary/80">Export Report</Button>
              </div>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Main DNA & Sentiment */}
              <Card className="md:col-span-8 glass border-none overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="font-headline">Review DNA Profile</CardTitle>
                    <CardDescription>Product personality based on customer signals</CardDescription>
                  </div>
                  <Target className="text-primary w-6 h-6" />
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-8 items-center">
                  <ReviewDNAChart data={MOCK_DNA_METRICS} />
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Authenticity Score</span>
                        <span className="text-primary font-bold">94%</span>
                      </div>
                      <Progress value={94} className="h-1.5 bg-white/10" />
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-green-500" /> Human verified signal detected
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <Flame className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold">4.2</div>
                        <div className="text-[10px] uppercase text-muted-foreground">Sentiment Score</div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <Award className="w-5 h-5 text-yellow-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold">High</div>
                        <div className="text-[10px] uppercase text-muted-foreground">Brand Health</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Crisis Alert System */}
              <Card className="md:col-span-4 glass border-none overflow-hidden bg-red-500/5 relative">
                <div className="absolute top-0 right-0 p-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-red-400 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" /> Viral Issue Detection
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 space-y-1">
                    <div className="text-sm font-bold text-red-200">Battery Overheating</div>
                    <p className="text-xs text-red-300/70">Complaints increased by 320% this week. Mostly reported by Reddit users in last 48h.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 space-y-1 opacity-60">
                    <div className="text-sm font-bold text-orange-200">Support Delay</div>
                    <p className="text-xs text-orange-300/70">Average response time spiked to 72 hours.</p>
                  </div>
                </CardContent>
              </Card>

              {/* Sentiment & AI Chat */}
              <Card className="md:col-span-4 glass border-none">
                <CardHeader>
                  <CardTitle className="font-headline">Sentiment Pulse</CardTitle>
                </CardHeader>
                <CardContent>
                  <SentimentDistribution />
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-xs text-muted-foreground flex-1">Excitement (Very Positive)</span>
                      <span className="text-xs font-bold">45%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <span className="text-xs text-muted-foreground flex-1">Frustration (Very Negative)</span>
                      <span className="text-xs font-bold">5%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="md:col-span-4 h-full">
                <AIAssistant />
              </div>

              {/* Topic Mining */}
              <Card className="md:col-span-4 glass border-none">
                <CardHeader>
                  <CardTitle className="font-headline">AI Topic Mining</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {MOCK_TOPICS.map((t) => (
                    <div key={t.topic} className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{t.topic}</span>
                        <span className="text-muted-foreground">{t.percentage}% Discussion</span>
                      </div>
                      <Progress value={t.percentage} className="h-1 bg-white/5" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Review Feed */}
              <Card className="md:col-span-12 glass border-none">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-headline">Deep Intelligence Archive</CardTitle>
                      <CardDescription>Direct insights extracted from thousands of source reviews</CardDescription>
                    </div>
                    <Tabs defaultValue="all" className="w-auto">
                      <TabsList className="bg-black/20 border border-white/10">
                        <TabsTrigger value="all" className="text-xs">All Sources</TabsTrigger>
                        <TabsTrigger value="reddit" className="text-xs">Reddit</TabsTrigger>
                        <TabsTrigger value="amazon" className="text-xs">Amazon</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {MOCK_REVIEWS.slice(0, 6).map((review, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 glass-hover space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-[10px] uppercase border-white/20">
                            {['Google', 'Reddit', 'Amazon', 'App Store'][i % 4]}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground">2 days ago</span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                          "{review}"
                        </p>
                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                          <MessageSquareText className="w-3 h-3 text-primary" />
                          <span className="text-[10px] font-bold text-primary">SENTIMENT: {i % 2 === 0 ? 'POSITIVE' : 'NEGATIVE'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex justify-center">
                    <Button variant="ghost" className="text-primary hover:bg-primary/10">
                      View all 12,450 results <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button for Help/Settings */}
      <div className="fixed bottom-6 right-6">
        <Button size="icon" className="w-14 h-14 rounded-full bg-primary shadow-2xl hover:scale-110 transition-transform">
          <BrainCircuit className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}