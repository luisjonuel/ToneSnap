import type { Request, Response } from "express";
import { generateModuleLessons } from "../contentService";
import { ExternalServiceError, DatabaseError } from "../utils/errors";
import { logger } from "../utils/logger";

export class ContentController {
  async generateContent(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info("Generating content for module", { moduleId: id });

      await generateModuleLessons(id);

      res.json({
        success: true,
        message: "Content generated successfully",
      });
    } catch (error) {
      logger.error("Failed to generate content", { error, moduleId: req.params.id });
      throw new ExternalServiceError("Content generation", "Failed to generate content");
    }
  }
}

export const contentController = new ContentController();
