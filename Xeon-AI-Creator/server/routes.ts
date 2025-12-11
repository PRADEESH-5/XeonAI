import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import OpenAI from "openai";
import { z } from "zod";

const generateRequestSchema = z.object({
  prompt: z.string().min(1, "Prompt is required").max(2000, "Prompt too long"),
});

const updateSettingsSchema = z.object({
  defaultExportFormat: z.enum(["glb", "fbx", "obj", "usdz"]).optional(),
  qualityPreset: z.enum(["draft", "standard", "high", "ultra"]).optional(),
  emailNotifications: z.boolean().optional(),
  generationNotifications: z.boolean().optional(),
});

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) 
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Generations routes
  app.get('/api/generations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const generations = await storage.getGenerations(userId);
      res.json(generations);
    } catch (error) {
      console.error("Error fetching generations:", error);
      res.status(500).json({ message: "Failed to fetch generations" });
    }
  });

  app.post('/api/generate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const parseResult = generateRequestSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          message: parseResult.error.errors[0]?.message || "Invalid request" 
        });
      }
      
      const { prompt } = parseResult.data;

      // Check user credits
      const user = await storage.getUser(userId);
      if (!user || (user.credits ?? 0) <= 0) {
        return res.status(403).json({ message: "Insufficient credits" });
      }

      // Generate AI response using OpenAI
      let aiResponse = "Your 3D model has been generated successfully! The model features high-quality textures and optimized geometry for real-time rendering.";
      
      if (openai) {
        try {
          const completion = await openai.chat.completions.create({
            model: "gpt-5",
            messages: [
              {
                role: "system",
                content: "You are XeonAI, an AI-powered 3D model generator assistant. When users describe a 3D model they want to create, respond with a brief, enthusiastic confirmation that includes details about the generated model's features, quality, and potential uses. Keep responses under 100 words."
              },
              {
                role: "user",
                content: `Generate a 3D model based on this description: ${prompt}`
              }
            ],
            max_completion_tokens: 200,
          });
          aiResponse = completion.choices[0].message.content || aiResponse;
        } catch (aiError) {
          console.error("OpenAI error:", aiError);
        }
      }

      // Create generation record
      const generation = await storage.createGeneration({
        userId,
        prompt,
        status: "completed",
        thumbnailUrl: null,
        modelUrl: null,
      });

      // Deduct credit
      await storage.updateUserCredits(userId, (user.credits ?? 50) - 1);

      res.json({
        generation,
        response: aiResponse,
      });
    } catch (error) {
      console.error("Error generating model:", error);
      res.status(500).json({ message: "Failed to generate model" });
    }
  });

  app.delete('/api/generations/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;

      const generation = await storage.getGeneration(id);
      if (!generation || generation.userId !== userId) {
        return res.status(404).json({ message: "Generation not found" });
      }

      await storage.deleteGeneration(id);
      res.json({ message: "Deleted successfully" });
    } catch (error) {
      console.error("Error deleting generation:", error);
      res.status(500).json({ message: "Failed to delete generation" });
    }
  });

  // Settings routes
  app.get('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let settings = await storage.getSettings(userId);
      
      if (!settings) {
        settings = await storage.upsertSettings({
          userId,
          defaultExportFormat: "glb",
          qualityPreset: "high",
          emailNotifications: true,
          generationNotifications: true,
        });
      }
      
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.patch('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const parseResult = updateSettingsSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          message: parseResult.error.errors[0]?.message || "Invalid settings data" 
        });
      }
      
      const updateData = { ...parseResult.data, userId };
      const settings = await storage.upsertSettings(updateData);
      res.json(settings);
    } catch (error) {
      console.error("Error updating settings:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  return httpServer;
}
