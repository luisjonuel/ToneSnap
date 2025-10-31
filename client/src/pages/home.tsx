import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import StatsCard from "@/components/StatsCard";
import ModuleCard from "@/components/ModuleCard";
import { Trophy, BookOpen, Target, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Module, UserStats } from "@shared/schema";
import intervalsImage from "@assets/generated_images/Wellness_intervals_illustration_1872aa29.png";
import chordsImage from "@assets/generated_images/Wellness_chords_illustration_5be2bb1c.png";
import scalesImage from "@assets/generated_images/Wellness_scales_illustration_afa5da19.png";
import { Skeleton } from "@/components/ui/skeleton";

const imageMap: Record<string, string> = {
  "/intervals.png": intervalsImage,
  "/chords.png": chordsImage,
  "/scales.png": scalesImage,
};

export default function HomePage() {
  const { t } = useLanguage();

  const { data: modules, isLoading } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });

  const { data: stats } = useQuery<UserStats>({
    queryKey: ["/api/users/demo/stats"],
  });

  const recentModules = modules?.slice(0, 2) || [];

  return (
    <div className="min-h-screen gradient-wellness pb-20">
      <Header userId="demo" />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">{t("yourProgress")}</h2>
          <p className="text-sm text-muted-foreground">Track your learning journey</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatsCard
            icon={Trophy}
            value={stats?.streak?.toString() || "0"}
            label={t("streak")}
            testId="stat-streak"
          />
          <StatsCard
            icon={BookOpen}
            value={stats?.modulesCompleted?.toString() || "0"}
            label={t("modulesCompleted")}
            testId="stat-modules"
          />
          <StatsCard
            icon={Target}
            value={`${stats?.averageScore || 0}%`}
            label={t("quizScore")}
            testId="stat-score"
          />
          <StatsCard
            icon={Clock}
            value={(stats?.totalXP ? (stats.totalXP / 100).toFixed(1) : "0")}
            label={t("timeSpent")}
            testId="stat-time"
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-4">{t("recentModules")}</h3>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentModules.map((module) => (
                <ModuleCard
                  key={module.id}
                  id={module.id}
                  title={module.title}
                  description={module.description}
                  image={imageMap[module.imageUrl || ""] || intervalsImage}
                  progress={0}
                  onStart={() => console.log(`Continue ${module.title}`)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
