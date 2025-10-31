import { Flame } from "lucide-react";

interface StreakMeterProps {
  streak: number;
}

export default function StreakMeter({ streak }: StreakMeterProps) {
  return (
    <div className="flex items-center gap-2" data-testid="streak-meter">
      <div className="relative">
        <Flame className={`w-6 h-6 ${streak > 0 ? "text-orange-500 fill-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]" : "text-muted-foreground"}`} />
        {streak > 0 && (
          <div className="absolute inset-0 animate-glow">
            <Flame className="w-6 h-6 text-orange-400 fill-orange-400 opacity-60" />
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
