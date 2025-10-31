import ModuleCard from "../ModuleCard";
import { LanguageProvider } from "@/contexts/LanguageContext";
import intervalsImage from "@assets/generated_images/Musical_intervals_illustration_module_c5698d02.png";

export default function ModuleCardExample() {
  return (
    <LanguageProvider>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-8 max-w-4xl">
        <ModuleCard
          id="1"
          title="Musical Intervals"
          description="Learn the distance between notes and how to identify them by ear"
          image={intervalsImage}
          progress={0}
          onStart={() => console.log("Start module")}
        />
        <ModuleCard
          id="2"
          title="Chord Construction"
          description="Master major, minor, and seventh chords"
          image={intervalsImage}
          progress={65}
          onStart={() => console.log("Continue module")}
        />
        <ModuleCard
          id="3"
          title="Advanced Harmony"
          description="Explore complex chord progressions"
          image={intervalsImage}
          progress={0}
          isLocked={true}
        />
        <ModuleCard
          id="4"
          title="Scale Mastery"
          description="Complete understanding of major and minor scales"
          image={intervalsImage}
          progress={100}
          onStart={() => console.log("Review module")}
        />
      </div>
    </LanguageProvider>
  );
}
