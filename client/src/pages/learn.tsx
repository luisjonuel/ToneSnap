import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ModuleCard from "@/components/ModuleCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import type { Module } from "@shared/schema";
import intervalsImage from "@assets/generated_images/Wellness_intervals_illustration_1872aa29.png";
import chordsImage from "@assets/generated_images/Wellness_chords_illustration_5be2bb1c.png";
import scalesImage from "@assets/generated_images/Wellness_scales_illustration_afa5da19.png";
import rhythmImage from "@assets/generated_images/Wellness_rhythm_illustration_9f46aaf8.png";
import { Skeleton } from "@/components/ui/skeleton";

const imageMap: Record<string, string> = {
  "/intervals.png": intervalsImage,
  "/chords.png": chordsImage,
  "/scales.png": scalesImage,
  "/rhythm.png": rhythmImage,
};

export default function LearnPage() {
  const { t } = useLanguage();

  const { data: modules, isLoading } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });

  const beginnerModules = modules?.filter(m => m.difficulty === "beginner") || [];
  const advancedModules = modules?.filter(m => m.difficulty === "advanced") || [];

  return (
    <div className="min-h-screen gradient-wellness pb-20">
      <Header userId="demo" />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">{t("allModules")}</h2>
          <p className="text-sm text-muted-foreground">Choose a topic to master</p>
        </div>

        <Tabs defaultValue="beginner" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="beginner" data-testid="tab-beginner">Beginner</TabsTrigger>
            <TabsTrigger value="advanced" data-testid="tab-advanced">Advanced</TabsTrigger>
          </TabsList>
          
          <TabsContent value="beginner" className="mt-6">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-80 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {beginnerModules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    id={module.id}
                    title={module.title}
                    description={module.description}
                    image={imageMap[module.imageUrl || ""] || intervalsImage}
                    progress={0}
                    onStart={() => console.log(`Start ${module.title}`)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="advanced" className="mt-6">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-80 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {advancedModules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    id={module.id}
                    title={module.title}
                    description={module.description}
                    image={imageMap[module.imageUrl || ""] || intervalsImage}
                    progress={0}
                    isLocked={true}
                    onStart={() => console.log(`Start ${module.title}`)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
