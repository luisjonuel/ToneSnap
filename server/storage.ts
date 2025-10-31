import { 
  type User, 
  type InsertUser, 
  type Module, 
  type InsertModule,
  type Lesson,
  type InsertLesson,
  type UserProgress,
  type InsertUserProgress,
  type UserStats,
  type InsertUserStats
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllModules(): Promise<Module[]>;
  getModule(id: string): Promise<Module | undefined>;
  createModule(module: InsertModule): Promise<Module>;
  
  getModuleLessons(moduleId: string): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getUserModuleProgress(userId: string, moduleId: string): Promise<UserProgress[]>;
  updateProgress(progress: InsertUserProgress): Promise<UserProgress>;
  
  getUserStats(userId: string): Promise<UserStats | undefined>;
  updateUserStats(stats: InsertUserStats): Promise<UserStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private modules: Map<string, Module>;
  private lessons: Map<string, Lesson>;
  private userProgress: Map<string, UserProgress>;
  private userStats: Map<string, UserStats>;

  constructor() {
    this.users = new Map();
    this.modules = new Map();
    this.lessons = new Map();
    this.userProgress = new Map();
    this.userStats = new Map();
    this.initializeDefaultModules();
  }

  private initializeDefaultModules() {
    const defaultModules: InsertModule[] = [
      {
        title: "Musical Intervals",
        description: "Learn the distance between notes and how to identify them",
        category: "Fundamentals",
        difficulty: "beginner",
        imageUrl: "/intervals.png",
        order: 1,
      },
      {
        title: "Basic Chords",
        description: "Master major, minor, and seventh chords",
        category: "Fundamentals",
        difficulty: "beginner",
        imageUrl: "/chords.png",
        order: 2,
      },
      {
        title: "Major Scales",
        description: "Understanding the foundation of Western music",
        category: "Fundamentals",
        difficulty: "beginner",
        imageUrl: "/scales.png",
        order: 3,
      },
      {
        title: "Rhythm Basics",
        description: "Learn to count and feel different rhythms",
        category: "Fundamentals",
        difficulty: "beginner",
        imageUrl: "/rhythm.png",
        order: 4,
      },
    ];

    defaultModules.forEach(module => {
      const id = randomUUID();
      this.modules.set(id, { 
        ...module, 
        id,
        imageUrl: module.imageUrl || null,
        order: module.order || 0
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      displayName: insertUser.displayName || null,
      photoURL: insertUser.photoURL || null
    };
    this.users.set(id, user);
    
    this.userStats.set(id, {
      userId: id,
      streak: 0,
      lastActivityDate: null,
      totalXP: 0,
      modulesCompleted: 0,
      averageScore: 0,
    });
    
    return user;
  }

  async getAllModules(): Promise<Module[]> {
    return Array.from(this.modules.values()).sort((a, b) => a.order - b.order);
  }

  async getModule(id: string): Promise<Module | undefined> {
    return this.modules.get(id);
  }

  async createModule(insertModule: InsertModule): Promise<Module> {
    const id = randomUUID();
    const module: Module = { 
      ...insertModule, 
      id,
      imageUrl: insertModule.imageUrl || null,
      order: insertModule.order || 0
    };
    this.modules.set(id, module);
    return module;
  }

  async getModuleLessons(moduleId: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values())
      .filter(lesson => lesson.moduleId === moduleId)
      .sort((a, b) => a.order - b.order);
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async createLesson(insertLesson: InsertLesson): Promise<Lesson> {
    const id = randomUUID();
    const lesson: Lesson = { 
      ...insertLesson, 
      id,
      data: insertLesson.data || null,
      order: insertLesson.order || 0
    };
    this.lessons.set(id, lesson);
    return lesson;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values())
      .filter(progress => progress.userId === userId);
  }

  async getUserModuleProgress(userId: string, moduleId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values())
      .filter(progress => progress.userId === userId && progress.moduleId === moduleId);
  }

  async updateProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const existing = Array.from(this.userProgress.values()).find(
      p => p.userId === insertProgress.userId && 
           p.moduleId === insertProgress.moduleId && 
           p.lessonId === insertProgress.lessonId
    );

    if (existing) {
      const updated = { ...existing, ...insertProgress };
      this.userProgress.set(existing.id, updated);
      return updated;
    }

    const id = randomUUID();
    const progress: UserProgress = { 
      ...insertProgress, 
      id,
      completed: insertProgress.completed || false,
      score: insertProgress.score || null,
      completedAt: insertProgress.completedAt || null
    };
    this.userProgress.set(id, progress);
    return progress;
  }

  async getUserStats(userId: string): Promise<UserStats | undefined> {
    return this.userStats.get(userId);
  }

  async updateUserStats(stats: InsertUserStats): Promise<UserStats> {
    const userStats: UserStats = {
      userId: stats.userId,
      streak: stats.streak || 0,
      lastActivityDate: stats.lastActivityDate || null,
      totalXP: stats.totalXP || 0,
      modulesCompleted: stats.modulesCompleted || 0,
      averageScore: stats.averageScore || 0
    };
    this.userStats.set(stats.userId, userStats);
    return userStats;
  }
}

export const storage = new MemStorage();
