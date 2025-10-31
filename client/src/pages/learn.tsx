import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ModuleCard from "@/components/ModuleCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import intervalsImage from "@assets/generated_images/Musical_intervals_illustration_module_c5698d02.png";
import chordsImage from "@assets/generated_images/Piano_chords_illustration_module_f98b12c1.png";
import scalesImage from "@assets/generated_images/Musical_scales_illustration_module_2df92a75.png";
import rhythmImage from "@assets/generated_images/Rhythm_patterns_illustration_module_f499e1a0.png";

export default function LearnPage() {
  const { t } = useLanguage();

  const beginnerModules = [
    {
      id: "1",
      title: "Musical Intervals",
      description: "Learn the distance between notes and how to identify them",
      image: intervalsImage,
      progress: 45,
    },
    {
      id: "2",
      title: "Basic Chords",
      description: "Master major, minor, and seventh chords",
      image: chordsImage,
      progress: 20,
    },
    {
      id: "3",
      title: "Major Scales",
      description: "Understanding the foundation of Western music",
      image: scalesImage,
      progress: 0,
    },
    {
      id: "4",
      title: "Rhythm Basics",
      description: "Learn to count and feel different rhythms",
      image: rhythmImage,
      progress: 0,
    },
  ];

  const advancedModules = [
    {
      id: "5",
      title: "Advanced Harmony",
      description: "Explore complex chord progressions and voice leading",
      image: chordsImage,
      progress: 0,
      isLocked: true,
    },
    {
      id: "6",
      title: "Modal Scales",
      description: "Discover the modes and their applications",
      image: scalesImage,
      progress: 0,
      isLocked: true,
    },
  ];

  return (
    <div className="min-h-screen gradient-wellness pb-20">
      <Header streak={7} />
      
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {beginnerModules.map((module) => (
                <ModuleCard
                  key={module.id}
                  {...module}
                  onStart={() => console.log(`Start ${module.title}`)}
                />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="advanced" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {advancedModules.map((module) => (
                <ModuleCard
                  key={module.id}
                  {...module}
                  onStart={() => console.log(`Start ${module.title}`)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
