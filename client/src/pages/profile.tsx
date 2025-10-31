import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Trophy, BookOpen, Target, Award, LogOut } from "lucide-react";

export default function ProfilePage() {
  const { t } = useLanguage();

  const achievements = [
    { id: 1, name: "First Steps", icon: "🎵", unlocked: true },
    { id: 2, name: "Week Warrior", icon: "🔥", unlocked: true },
    { id: 3, name: "Perfect Score", icon: "💯", unlocked: true },
    { id: 4, name: "Theory Master", icon: "🎓", unlocked: false },
  ];

  const completedModules = [
    { name: "Musical Intervals", score: 95 },
    { name: "Basic Chords", score: 88 },
    { name: "Rhythm Basics", score: 92 },
  ];

  return (
    <div className="min-h-screen gradient-wellness pb-20">
      <Header userId="demo" showStreak={false} />
      
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">John Doe</h2>
              <p className="text-sm text-muted-foreground">john.doe@example.com</p>
              <div className="flex gap-4 mt-3">
                <div className="flex items-center gap-1 text-sm">
                  <Trophy className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground">Level 5</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground">12 Modules</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" data-testid="button-sign-out">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress to Level 6</span>
              <span className="font-medium text-foreground">720 / 1000 XP</span>
            </div>
            <Progress value={72} className="h-2" />
          </div>
        </Card>

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Achievements
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {achievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={`p-4 text-center ${
                  achievement.unlocked ? "" : "opacity-40 grayscale"
                }`}
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <p className="text-xs font-medium text-foreground">{achievement.name}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Completed Modules
          </h3>
          <Card className="divide-y divide-border">
            {completedModules.map((module, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between">
                <span className="font-medium text-foreground">{module.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-primary">{module.score}%</span>
                  <div className="w-16">
                    <Progress value={module.score} className="h-1.5" />
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
