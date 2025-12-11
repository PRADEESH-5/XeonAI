import { useEffect } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Box,
  Sparkles,
  Download,
  Crown,
  ArrowRight,
  History,
  Settings,
  Zap,
  Clock,
  Loader2,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Generation } from "@shared/schema";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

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

  const { data: generations = [], isLoading: generationsLoading } = useQuery<Generation[]>({
    queryKey: ["/api/generations"],
    enabled: isAuthenticated,
  });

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

  const stats = [
    {
      title: "Total Generations",
      value: generations.length,
      icon: Box,
      color: "text-violet-500",
      bgColor: "from-violet-600/20 to-purple-600/20",
    },
    {
      title: "Credits Remaining",
      value: user?.credits ?? 0,
      icon: Sparkles,
      color: "text-amber-500",
      bgColor: "from-amber-600/20 to-orange-600/20",
    },
    {
      title: "Models Created",
      value: generations.filter((g) => g.status === "completed").length,
      icon: Download,
      color: "text-green-500",
      bgColor: "from-green-600/20 to-emerald-600/20",
    },
    {
      title: "Pro Status",
      value: user?.isPro ? "Active" : "Free",
      icon: Crown,
      color: "text-purple-500",
      bgColor: "from-purple-600/20 to-pink-600/20",
    },
  ];

  const quickActions = [
    {
      title: "Create New Model",
      description: "Start generating with AI",
      icon: Zap,
      href: "/chat",
      primary: true,
    },
    {
      title: "View History",
      description: "Browse past generations",
      icon: History,
      href: "/history",
      primary: false,
    },
    {
      title: "Settings",
      description: "Configure preferences",
      icon: Settings,
      href: "/settings",
      primary: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.firstName || "Creator"}
            </h1>
            <p className="text-muted-foreground">
              Here's what's happening with your 3D generations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover-elevate" data-testid={`stat-card-${index}`}>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${stat.bgColor}`}>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    {authLoading ? (
                      <Skeleton className="h-8 w-16" />
                    ) : (
                      <p className="text-2xl font-bold">{stat.value}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card data-testid="card-recent-generations">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <CardTitle className="text-lg">Recent Generations</CardTitle>
                  <Link href="/history">
                    <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-all">
                      View all
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  {generationsLoading ? (
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3">
                          <Skeleton className="h-12 w-12 rounded-lg" />
                          <div className="flex-1">
                            <Skeleton className="h-4 w-3/4 mb-2" />
                            <Skeleton className="h-3 w-1/4" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : generations.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="flex justify-center mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                          <Box className="h-6 w-6 text-muted-foreground" />
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        No generations yet. Start creating!
                      </p>
                      <Link href="/chat">
                        <Button size="sm" className="gap-2" data-testid="button-create-first">
                          <Zap className="h-4 w-4" />
                          Create your first model
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {generations.slice(0, 3).map((gen) => (
                        <div
                          key={gen.id}
                          className="flex items-center gap-3 p-2 rounded-lg hover-elevate"
                          data-testid={`recent-gen-${gen.id}`}
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/20 to-purple-600/20">
                            <Box className="h-5 w-5 text-violet-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{gen.prompt}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">
                                {new Date(gen.createdAt!).toLocaleDateString()}
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                {gen.status}
                              </Badge>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" data-testid={`download-gen-${gen.id}`}>
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card data-testid="card-quick-actions">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {quickActions.map((action) => (
                      <Link key={action.href} href={action.href}>
                        <div
                          className={`flex items-center gap-4 p-4 rounded-lg hover-elevate ${
                            action.primary
                              ? "bg-gradient-to-r from-violet-600/10 to-purple-600/10 border border-violet-500/20"
                              : ""
                          }`}
                          data-testid={`action-${action.title.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                              action.primary
                                ? "bg-gradient-to-br from-violet-600 to-purple-600"
                                : "bg-muted"
                            }`}
                          >
                            <action.icon
                              className={`h-5 w-5 ${action.primary ? "text-white" : "text-muted-foreground"}`}
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{action.title}</p>
                            <p className="text-xs text-muted-foreground">{action.description}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {!user?.isPro && (
                <Card className="mt-4 bg-gradient-to-br from-violet-600/10 to-purple-600/10 border-violet-500/20" data-testid="card-upgrade">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-purple-600">
                        <Crown className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">Upgrade to Pro</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Get unlimited generations, priority processing, and advanced features.
                        </p>
                        <Button size="sm" className="gap-2" data-testid="button-upgrade">
                          <Sparkles className="h-4 w-4" />
                          Upgrade Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
