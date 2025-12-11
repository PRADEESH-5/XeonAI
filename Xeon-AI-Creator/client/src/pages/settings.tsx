import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Key,
  Bell,
  CreditCard,
  Copy,
  RefreshCw,
  Crown,
  Sparkles,
  Check,
  Loader2,
  LogOut,
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { UserSettings } from "@shared/schema";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useState } from "react";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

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

  const { data: settings, isLoading: settingsLoading } = useQuery<UserSettings>({
    queryKey: ["/api/settings"],
    enabled: isAuthenticated,
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (data: Partial<UserSettings>) => {
      await apiRequest("PATCH", "/api/settings", data);
    },
    onSuccess: () => {
      toast({
        title: "Settings Updated",
        description: "Your preferences have been saved.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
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
        title: "Error",
        description: "Failed to update settings.",
        variant: "destructive",
      });
    },
  });

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText("xeon_sk_live_xxxxxxxxxxxx");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied",
      description: "API key copied to clipboard.",
    });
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
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account and preferences.
            </p>
          </div>

          <Tabs defaultValue="account" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
              <TabsTrigger value="account" className="gap-2" data-testid="tab-account">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Account</span>
              </TabsTrigger>
              <TabsTrigger value="api" className="gap-2" data-testid="tab-api">
                <Key className="h-4 w-4" />
                <span className="hidden sm:inline">API</span>
              </TabsTrigger>
              <TabsTrigger value="preferences" className="gap-2" data-testid="tab-preferences">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Preferences</span>
              </TabsTrigger>
              <TabsTrigger value="billing" className="gap-2" data-testid="tab-billing">
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">Billing</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="account">
              <Card data-testid="card-account">
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>
                    Manage your profile and account details.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={user?.profileImageUrl || undefined} className="object-cover" />
                      <AvatarFallback className="bg-gradient-to-br from-violet-600 to-purple-600 text-white text-xl">
                        {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{user?.firstName || "User"} {user?.lastName || ""}</h3>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                      <Badge variant="secondary" className="mt-2">
                        {user?.isPro ? "Pro" : "Free"} Plan
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        defaultValue={user?.firstName || ""}
                        disabled
                        data-testid="input-first-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        defaultValue={user?.lastName || ""}
                        disabled
                        data-testid="input-last-name"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue={user?.email || ""}
                        disabled
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Button
                      variant="destructive"
                      className="gap-2"
                      onClick={() => window.location.href = "/api/logout"}
                      data-testid="button-signout"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api">
              <Card data-testid="card-api">
                <CardHeader>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>
                    Manage your API keys for programmatic access.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">Live API Key</p>
                        <code className="text-xs text-muted-foreground font-mono">
                          xeon_sk_live_••••••••••••xxxx
                        </code>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={handleCopyApiKey}
                          data-testid="button-copy-api-key"
                        >
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                        <Button variant="outline" size="icon" data-testid="button-regenerate-key">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/50">
                    <h4 className="font-medium text-sm mb-2">API Usage</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Requests this month</span>
                      <span className="font-medium">0 / 1,000</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
                      <div className="h-full w-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full" />
                    </div>
                  </div>

                  <Button variant="outline" className="gap-2" data-testid="button-view-docs">
                    View API Documentation
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="preferences">
              <Card data-testid="card-preferences">
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                  <CardDescription>
                    Customize your generation and notification settings.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Default Export Format</Label>
                      <Select
                        defaultValue={settings?.defaultExportFormat || "glb"}
                        onValueChange={(value) =>
                          updateSettingsMutation.mutate({ defaultExportFormat: value })
                        }
                      >
                        <SelectTrigger data-testid="select-export-format">
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="glb">GLB</SelectItem>
                          <SelectItem value="fbx">FBX</SelectItem>
                          <SelectItem value="obj">OBJ</SelectItem>
                          <SelectItem value="usdz">USDZ</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Quality Preset</Label>
                      <Select
                        defaultValue={settings?.qualityPreset || "high"}
                        onValueChange={(value) =>
                          updateSettingsMutation.mutate({ qualityPreset: value })
                        }
                      >
                        <SelectTrigger data-testid="select-quality">
                          <SelectValue placeholder="Select quality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft (Fastest)</SelectItem>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="high">High Quality</SelectItem>
                          <SelectItem value="ultra">Ultra (Slowest)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">Notifications</h4>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">Email Notifications</p>
                        <p className="text-xs text-muted-foreground">
                          Receive updates about your account and generations
                        </p>
                      </div>
                      <Switch
                        checked={settings?.emailNotifications ?? true}
                        onCheckedChange={(checked) =>
                          updateSettingsMutation.mutate({ emailNotifications: checked })
                        }
                        data-testid="switch-email-notifications"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">Generation Notifications</p>
                        <p className="text-xs text-muted-foreground">
                          Get notified when your 3D models are ready
                        </p>
                      </div>
                      <Switch
                        checked={settings?.generationNotifications ?? true}
                        onCheckedChange={(checked) =>
                          updateSettingsMutation.mutate({ generationNotifications: checked })
                        }
                        data-testid="switch-generation-notifications"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing">
              <Card data-testid="card-billing">
                <CardHeader>
                  <CardTitle>Billing & Subscription</CardTitle>
                  <CardDescription>
                    Manage your subscription and payment methods.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-6 rounded-lg border-2 border-violet-500/20 bg-gradient-to-br from-violet-600/5 to-purple-600/5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          {user?.isPro ? (
                            <Crown className="h-5 w-5 text-violet-500" />
                          ) : (
                            <Sparkles className="h-5 w-5 text-violet-500" />
                          )}
                          <h3 className="font-semibold">{user?.isPro ? "Pro Plan" : "Free Plan"}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                          {user?.isPro
                            ? "Unlimited generations and priority processing"
                            : "50 free generations per month"}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Credits remaining:</span>
                          <Badge variant="secondary">
                            <Sparkles className="h-3 w-3 mr-1" />
                            {user?.credits ?? 0}
                          </Badge>
                        </div>
                      </div>
                      {!user?.isPro && (
                        <Button className="gap-2 shrink-0" data-testid="button-upgrade-plan">
                          <Crown className="h-4 w-4" />
                          Upgrade to Pro
                        </Button>
                      )}
                    </div>
                  </div>

                  {user?.isPro && (
                    <>
                      <Separator />
                      <div className="space-y-4">
                        <h4 className="font-medium">Billing History</h4>
                        <div className="text-sm text-muted-foreground text-center py-8">
                          No billing history available
                        </div>
                      </div>
                    </>
                  )}

                  <div className="text-xs text-muted-foreground">
                    By upgrading, you agree to our Terms of Service and Privacy Policy.
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}
