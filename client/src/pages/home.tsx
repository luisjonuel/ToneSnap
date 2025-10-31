import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import StatsCard from "@/components/StatsCard";
import ModuleCard from "@/components/ModuleCard";
import { Trophy, BookOpen, Target, Clock } from "lucide-react";
import intervalsImage from "@assets/generated_images/Musical_intervals_illustration_module_c5698d02.png";
import chordsImage from "@assets/generated_images/Piano_chords_illustration_module_f98b12c1.png";
import scalesImage from "@assets/generated_images/Musical_scales_illustration_module_2df92a75.png";

export default function HomePage() {
  const { t } = useLanguage();

  const recentModules = [
    {
      id: "1",
      title: "Musical Intervals",
      description: "Learn the distance between notes",
      image: intervalsImage,
      progress: 45,
    },
    {
      id: "2",
      title: "Chord Construction",
      description: "Master major and minor chords",
      image: chordsImage,
      progress: 20,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 pb-20">
      <Header streak={7} />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">{t("yourProgress")}</h2>
          <p className="text-sm text-muted-foreground">Track your learning journey</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatsCard
            icon={Trophy}
            value="7"
            label={t("streak")}
            testId="stat-streak"
          />
          <StatsCard
            icon={BookOpen}
            value="12"
            label={t("modulesCompleted")}
            testId="stat-modules"
          />
          <StatsCard
            icon={Target}
            value="89%"
            label={t("quizScore")}
            testId="stat-score"
          />
          <StatsCard
            icon={Clock}
            value="8.5"
            label={t("timeSpent")}
            testId="stat-time"
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-4">{t("recentModules")}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentModules.map((module) => (
              <ModuleCard
                key={module.id}
                {...module}
                onStart={() => console.log(`Continue ${module.title}`)}
              />
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
