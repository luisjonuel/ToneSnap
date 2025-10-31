import OpenAI from "openai";
import { storage } from "./storage";
import type { InsertLesson } from "@shared/schema";
import { config } from "./config";
import { logger } from "./utils/logger";
import { NotFoundError, ExternalServiceError } from "./utils/errors";

// This is using Replit's AI Integrations service, which provides OpenAI-compatible API access
// If the API key is not set, the OpenAI client will be null and we'll use default content generation
const cfg = config.get();
const openai = cfg.aiIntegrationsOpenAIApiKey
  ? new OpenAI({
      baseURL: cfg.aiIntegrationsOpenAIBaseUrl,
      apiKey: cfg.aiIntegrationsOpenAIApiKey,
    })
  : null;

interface LessonContent {
  title: string;
  content: string;
  type: "concept" | "quiz" | "exercise";
  data?: any;
}

export async function generateModuleLessons(moduleId: string): Promise<void> {
  try {
    const module = await storage.getModule(moduleId);
    if (!module) {
      throw new NotFoundError("Module");
    }

    const existingLessons = await storage.getModuleLessons(moduleId);
    if (existingLessons.length > 0) {
      logger.info("Module already has lessons, skipping generation", { moduleId });
      return;
    }

    logger.info("Generating lessons for module", {
      moduleId,
      moduleTitle: module.title,
    });

    if (!openai) {
      logger.warn("OpenAI client not initialized, using default lessons", { moduleId });
      await createDefaultLessons(moduleId, module.title);
      return;
    }

    const prompt = `You are a music theory educator. Generate a complete learning module for "${module.title}".

Module Description: ${module.description}

Create 4-5 lessons in the following format:
1. A concept lesson with clear, beginner-friendly explanation
2. An interactive quiz lesson with 4 multiple-choice questions
3. An exercise lesson (chord building or interval identification)
4. A practice lesson with real-world examples

For each lesson, provide:
- title: A clear, engaging title
- content: Detailed explanation (200-300 words for concept lessons, brief instructions for quizzes/exercises)
- type: "concept", "quiz", or "exercise"
- data: For quiz lessons, include array of questions with 4 options each. For exercises, include configuration.

Return as JSON array of lessons. Use clear, encouraging language suitable for beginners learning music theory.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_completion_tokens: 8192,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new ExternalServiceError("OpenAI", "No content generated");
    }

    const result = JSON.parse(content);
    const lessons: LessonContent[] = result.lessons || [];

    if (lessons.length === 0) {
      logger.warn("AI generated no lessons, using defaults", { moduleId });
      await createDefaultLessons(moduleId, module.title);
      return;
    }

    for (let i = 0; i < lessons.length; i++) {
      const lesson = lessons[i];
      const insertLesson: InsertLesson = {
        moduleId,
        title: lesson.title,
        content: lesson.content,
        type: lesson.type,
        order: i + 1,
        data: lesson.data || null,
      };
      await storage.createLesson(insertLesson);
    }

    logger.info("Successfully generated AI lessons", {
      moduleId,
      lessonsCount: lessons.length,
    });
  } catch (error) {
    logger.error("Failed to generate lessons, using defaults", {
      error,
      moduleId,
    });
    await createDefaultLessons(moduleId, (await storage.getModule(moduleId))?.title || "Unknown");
  }
}

async function createDefaultLessons(moduleId: string, moduleTitle: string): Promise<void> {
  const defaultLessons: InsertLesson[] = [
    {
      moduleId,
      title: `Introduction to ${moduleTitle}`,
      content: `Welcome to ${moduleTitle}! In this module, you'll learn the fundamental concepts and build practical skills. Let's start with the basics and work our way up to more advanced topics.`,
      type: "concept",
      order: 1,
      data: null,
    },
    {
      moduleId,
      title: "Knowledge Check",
      content: "Test your understanding with these questions:",
      type: "quiz",
      order: 2,
      data: {
        questions: [
          {
            question: "What is the basic concept?",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correctAnswer: 0,
          },
        ],
      },
    },
    {
      moduleId,
      title: "Practice Exercise",
      content: "Apply what you've learned with this hands-on exercise.",
      type: "exercise",
      order: 3,
      data: {
        exerciseType: "chord-builder",
        targetChord: "C Major",
      },
    },
  ];

  for (const lesson of defaultLessons) {
    await storage.createLesson(lesson);
  }

  logger.info("Created default lessons", {
    moduleId,
    lessonsCount: defaultLessons.length,
  });
}

export async function ensureAllModulesHaveContent(): Promise<void> {
  try {
    logger.info("Ensuring all modules have content");
    const modules = await storage.getAllModules();

    for (const module of modules) {
      try {
        const lessons = await storage.getModuleLessons(module.id);
        if (lessons.length === 0) {
          logger.info("Module has no lessons, creating defaults", {
            moduleId: module.id,
            moduleTitle: module.title,
          });
          await createDefaultLessons(module.id, module.title);
        }
      } catch (error) {
        logger.error("Failed to create lessons for module", {
          error,
          moduleId: module.id,
        });
        await createDefaultLessons(module.id, module.title);
      }
    }

    logger.info("Finished ensuring modules have content");
  } catch (error) {
    logger.error("Failed to ensure modules have content", { error });
  }
}
