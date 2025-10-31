import StatsCard from "../StatsCard";
import { Trophy, BookOpen, Target, Clock } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 max-w-4xl">
      <StatsCard icon={Trophy} value="7" label="Day Streak" />
      <StatsCard icon={BookOpen} value="12" label="Modules Done" />
      <StatsCard icon={Target} value="89%" label="Avg Score" />
      <StatsCard icon={Clock} value="8.5" label="Hours" />
    </div>
  );
}
