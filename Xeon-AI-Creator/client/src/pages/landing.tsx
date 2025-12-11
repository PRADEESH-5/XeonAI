import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Box,
  Image,
  Zap,
  Sparkles,
  Download,
  Code,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { motion } from "framer-motion";

const features = [
  {
    icon: Box,
    title: "Text to 3D",
    description: "Describe your vision in natural language and watch it transform into a detailed 3D model instantly.",
  },
  {
    icon: Image,
    title: "Image to 3D",
    description: "Upload any 2D image and our AI reconstructs it as a fully textured, multi-angle 3D asset.",
  },
  {
    icon: Zap,
    title: "Real-time Generation",
    description: "Generate high-fidelity 3D models in seconds, not hours. Built for speed without sacrificing quality.",
  },
  {
    icon: Sparkles,
    title: "Auto Texturing",
    description: "AI-powered texturing creates stunning PBR materials that look photorealistic from every angle.",
  },
  {
    icon: Download,
    title: "Multi-format Export",
    description: "Export to GLB, FBX, OBJ, USDZ and more. Ready for Unity, Unreal, Blender, and web platforms.",
  },
  {
    icon: Code,
    title: "API Access",
    description: "Integrate directly into your workflow with our powerful REST API. Scale to millions of generations.",
  },
];

const showcaseItems = [
  { category: "Characters", prompt: "A futuristic robot companion with glowing blue eyes" },
  { category: "Architecture", prompt: "Medieval castle with intricate stone details" },
  { category: "Vehicles", prompt: "Sci-fi spaceship with sleek metallic finish" },
  { category: "Props", prompt: "Fantasy sword with magical rune engravings" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-background to-background" />
        
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm">
              <Sparkles className="h-3.5 w-3.5 mr-1.5 text-violet-500" />
              Introducing XeonAI 2.0
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              Generate stunning
            </span>
            <br />
            <span className="text-foreground">3D models with AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Transform text and images into production-ready 3D assets in seconds.
            Built for creators, designers, and developers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="gap-2 px-8" asChild data-testid="button-start-creating">
              <a href="/api/login">
                Start Creating
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 px-8" data-testid="button-watch-demo">
              Watch Demo
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to create in 3D
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful AI tools designed for creators who demand quality, speed, and flexibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover-elevate" data-testid={`card-feature-${index}`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/20 to-purple-600/20 mb-4">
                    <feature.icon className="h-6 w-6 text-violet-500" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              See what's possible
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From characters to environments, our AI handles it all with stunning precision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {showcaseItems.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group hover-elevate" data-testid={`card-showcase-${index}`}>
                  <div className="aspect-square bg-gradient-to-br from-violet-900/40 to-purple-900/40 flex items-center justify-center">
                    <Box className="h-16 w-16 text-violet-400/50 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {item.category}
                    </Badge>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      "{item.prompt}"
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="gap-2" data-testid="button-explore-gallery">
              Explore Gallery
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5">
            Free tier available
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to bring your ideas to life?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of creators already using XeonAI to generate stunning 3D assets.
            Start free, upgrade when you need more.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button size="lg" className="gap-2 px-8" asChild data-testid="button-get-started">
              <a href="/api/login">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 px-8" data-testid="button-view-pricing">
              View Pricing
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              50 free generations
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Cancel anytime
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/40 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-purple-600">
              <Box className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold">XeonAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            By using XeonAI, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </footer>
    </div>
  );
}
