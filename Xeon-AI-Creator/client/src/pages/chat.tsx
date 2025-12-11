import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Send,
  Box,
  Download,
  RotateCw,
  Settings2,
  Sparkles,
  Clock,
  Plus,
  ChevronRight,
  X,
  Loader2,
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Generation, ChatMessage } from "@shared/schema";
import { isUnauthorizedError } from "@/lib/authUtils";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  generationId?: string;
}

export default function ChatPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [autoMode, setAutoMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedGeneration, setSelectedGeneration] = useState<Generation | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: generations = [] } = useQuery<Generation[]>({
    queryKey: ["/api/generations"],
    enabled: isAuthenticated,
  });

  const generateMutation = useMutation({
    mutationFn: async (promptText: string) => {
      const response = await apiRequest("POST", "/api/generate", { prompt: promptText });
      return response;
    },
    onSuccess: (data) => {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: data.response || "Your 3D model has been generated successfully!",
        generationId: data.generation?.id,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      if (data.generation) {
        setSelectedGeneration(data.generation);
      }
      queryClient.invalidateQueries({ queryKey: ["/api/generations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Generation Failed",
        description: "Failed to generate 3D model. Please try again.",
        variant: "destructive",
      });
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "Sorry, I encountered an error while generating your 3D model. Please try again.",
        },
      ]);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || generateMutation.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
    };
    setMessages((prev) => [...prev, userMessage]);
    generateMutation.mutate(prompt);
    setPrompt("");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-r border-border/40 bg-sidebar flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b border-border/40 flex items-center justify-between gap-2">
                <h2 className="font-semibold text-sm">History</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setMessages([]);
                    setSelectedGeneration(null);
                  }}
                  data-testid="button-new-chat"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                  {generations.length === 0 ? (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                      No generations yet
                    </div>
                  ) : (
                    generations.slice(0, 20).map((gen) => (
                      <button
                        key={gen.id}
                        onClick={() => setSelectedGeneration(gen)}
                        className={`w-full text-left p-3 rounded-lg hover-elevate transition-colors ${
                          selectedGeneration?.id === gen.id
                            ? "bg-sidebar-accent"
                            : ""
                        }`}
                        data-testid={`history-item-${gen.id}`}
                      >
                        <p className="text-sm font-medium line-clamp-1">{gen.prompt}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {new Date(gen.createdAt!).toLocaleDateString()}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </ScrollArea>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-2 border-b border-border/40 flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              data-testid="button-toggle-sidebar"
            >
              <ChevronRight className={`h-4 w-4 transition-transform ${sidebarOpen ? "rotate-180" : ""}`} />
            </Button>
            <span className="text-sm text-muted-foreground">
              {selectedGeneration ? "Viewing generation" : "New generation"}
            </span>
          </div>

          <div className="flex-1 overflow-hidden flex">
            <ScrollArea className="flex-1">
              <div className="max-w-4xl mx-auto p-6 space-y-6">
                {messages.length === 0 && !selectedGeneration && (
                  <div className="text-center py-20">
                    <div className="flex justify-center mb-6">
                      <div className="relative">
                        <div className="absolute inset-0 bg-violet-500/20 blur-2xl rounded-full" />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600">
                          <Box className="h-10 w-10 text-white" />
                        </div>
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                      <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                        XeonAI
                      </span>
                    </h2>
                    <p className="text-muted-foreground mb-8">
                      AI based 3D model generator
                    </p>
                    <div className="max-w-md mx-auto">
                      <Card className="p-4 text-left">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/20 to-purple-600/20">
                            <Sparkles className="h-5 w-5 text-violet-500" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm flex items-center gap-2">
                              Latest Model Upgrades
                              <Badge variant="secondary" className="text-xs">New</Badge>
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              Generate hyper-realistic models with advanced texture mapping and PBR
                              materials—plus enhanced optimization for real-time rendering.
                            </p>
                            <div className="flex gap-2 mt-3">
                              <Button variant="outline" size="sm" asChild data-testid="button-signup-modal">
                                <a href="/api/login">Sign up</a>
                              </Button>
                              <Button variant="ghost" size="sm" data-testid="button-learn-more">
                                Learn More
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                )}

                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role === "user" ? (
                      <div className="max-w-md bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3">
                        <p className="text-sm">{message.content}</p>
                      </div>
                    ) : (
                      <div className="max-w-2xl space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-purple-600">
                            <Box className="h-4 w-4 text-white" />
                          </div>
                          <div className="pt-1">
                            <p className="text-sm">{message.content}</p>
                          </div>
                        </div>
                        {message.generationId && (
                          <Card className="overflow-hidden">
                            <div className="aspect-video bg-gradient-to-br from-violet-900/40 to-purple-900/40 flex items-center justify-center relative">
                              <Box className="h-16 w-16 text-violet-400/50" />
                              <div className="absolute bottom-4 left-4">
                                <Badge variant="secondary">AI Model Preview</Badge>
                              </div>
                            </div>
                            <div className="p-4 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" className="gap-2" data-testid="button-download-model">
                                  <Download className="h-4 w-4" />
                                  Download
                                </Button>
                                <Button variant="ghost" size="icon" data-testid="button-rotate-model">
                                  <RotateCw className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" data-testid="button-model-settings">
                                  <Settings2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </Card>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}

                {generateMutation.isPending && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-purple-600">
                        <Box className="h-4 w-4 text-white animate-pulse" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin text-violet-500" />
                        <span className="text-sm text-muted-foreground">Generating your 3D model...</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            {selectedGeneration && (
              <div className="w-80 border-l border-border/40 p-4 hidden lg:block">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-sm">Model Details</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedGeneration(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <Card className="overflow-hidden mb-4">
                  <div className="aspect-square bg-gradient-to-br from-violet-900/40 to-purple-900/40 flex items-center justify-center">
                    <Box className="h-12 w-12 text-violet-400/50" />
                  </div>
                </Card>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-muted-foreground">Prompt</label>
                    <p className="text-sm mt-1">{selectedGeneration.prompt}</p>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Created</label>
                    <p className="text-sm mt-1">
                      {new Date(selectedGeneration.createdAt!).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Status</label>
                    <div className="mt-1">
                      <Badge variant="secondary">{selectedGeneration.status}</Badge>
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <Button className="w-full gap-2" data-testid="button-download-selected">
                    <Download className="h-4 w-4" />
                    Download Model
                  </Button>
                  <Button variant="outline" className="w-full gap-2" data-testid="button-regenerate">
                    <RotateCw className="h-4 w-4" />
                    Regenerate
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border/40 p-4 bg-background/80 backdrop-blur-xl">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
              <div className="relative">
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the 3D model you want to generate..."
                  className="min-h-[60px] max-h-[200px] pr-32 resize-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  data-testid="input-prompt"
                />
                <div className="absolute right-2 bottom-2 flex items-center gap-2">
                  <Button
                    type="button"
                    variant={autoMode ? "secondary" : "ghost"}
                    size="sm"
                    className="h-8 gap-1.5 text-xs"
                    onClick={() => setAutoMode(!autoMode)}
                    data-testid="button-auto-mode"
                  >
                    Auto
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!prompt.trim() || generateMutation.isPending}
                    className="h-8 w-8 bg-gradient-to-r from-violet-600 to-purple-600"
                    data-testid="button-send"
                  >
                    {generateMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                By messaging XeonAI, you agree to our Terms and Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
