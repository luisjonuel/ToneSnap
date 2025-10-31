import { Button } from "@/components/ui/button";
import { Moon, Sun, Languages } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import StreakMeter from "./StreakMeter";
import { useQuery } from "@tanstack/react-query";
import type { UserStats } from "@shared/schema";

interface HeaderProps {
  userId?: string;
  showStreak?: boolean;
}

export default function Header({ userId = "demo", showStreak = true }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  
  const { data: stats } = useQuery<UserStats>({
    queryKey: [`/api/users/${userId}/stats`],
    enabled: !!userId && showStreak,
  });

  const streak = stats?.streak || 0;

  return (
    <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-3 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-primary font-serif">ToneSnap</h1>
        </div>

        <div className="flex items-center gap-2">
          {showStreak && <StreakMeter streak={streak} />}
          
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setLanguage(language === "en" ? "es" : "en")}
            data-testid="button-language-toggle"
          >
            <Languages className="w-5 h-5" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
