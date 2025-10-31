import { Flame } from "lucide-react";

interface StreakMeterProps {
  streak: number;
}

export default function StreakMeter({ streak }: StreakMeterProps) {
  return (
    <div className="flex items-center gap-2" data-testid="streak-meter">
      <div className="relative">
        <Flame className={`w-6 h-6 ${streak > 0 ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]" : "text-muted-foreground"}`} />
        {streak > 0 && (
          <div className="absolute inset-0 animate-pulse-soft">
            <Flame className="w-6 h-6 text-yellow-300 fill-yellow-300 opacity-40" />
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-foreground" data-testid="streak-count">{streak}</span>
        <span className="text-xs text-muted-foreground -mt-1">day{streak !== 1 ? "s" : ""}</span>
      </div>
    </div>
  );
}
