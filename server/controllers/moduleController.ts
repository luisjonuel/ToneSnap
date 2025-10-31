import type { Request, Response } from "express";
import { storage } from "../storage";
import { NotFoundError, DatabaseError } from "../utils/errors";
import { logger } from "../utils/logger";

export class ModuleController {
  async getAllModules(req: Request, res: Response): Promise<void> {
    try {
      const modules = await storage.getAllModules();
      res.json({
        success: true,
        data: modules,
      });
    } catch (error) {
      logger.error("Failed to fetch modules", { error });
      throw new DatabaseError("Failed to fetch modules");
    }
  }

  async getModuleById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const module = await storage.getModule(id);

      if (!module) {
        throw new NotFoundError("Module");
      }

      res.json({
        success: true,
        data: module,
      });
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      logger.error("Failed to fetch module", { error, moduleId: req.params.id });
      throw new DatabaseError("Failed to fetch module");
    }
  }

  async getModuleLessons(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const lessons = await storage.getModuleLessons(id);

      res.json({
        success: true,
        data: lessons,
      });
    } catch (error) {
      logger.error("Failed to fetch lessons", { error, moduleId: req.params.id });
      throw new DatabaseError("Failed to fetch lessons");
    }
  }
}

export const moduleController = new ModuleController();
