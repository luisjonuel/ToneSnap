import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const INTERVALS = [
  "Unison", "Minor 2nd", "Major 2nd", "Minor 3rd", "Major 3rd",
  "Perfect 4th", "Tritone", "Perfect 5th", "Minor 6th", "Major 6th",
  "Minor 7th", "Major 7th", "Octave"
];

interface IntervalBuilderProps {
  onSelect?: (interval: string) => void;
}

export default function IntervalBuilder({ onSelect }: IntervalBuilderProps) {
  const [selectedInterval, setSelectedInterval] = useState<string | null>(null);
  const [playMode, setPlayMode] = useState<"harmonic" | "melodic">("harmonic");
  const { t } = useLanguage();

  const handleSelectInterval = (interval: string) => {
    setSelectedInterval(interval);
    onSelect?.(interval);
  };

  const handlePlay = () => {
    console.log(`Playing ${playMode} ${selectedInterval}`);
  };

  return (
    <Card className="p-6 space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground">{t("selectInterval")}</h3>
        {selectedInterval && (
          <p className="text-2xl font-serif text-primary mt-2">{selectedInterval}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {INTERVALS.map((interval) => (
          <button
            key={interval}
            onClick={() => handleSelectInterval(interval)}
            className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
              selectedInterval === interval
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-foreground hover-elevate active-elevate-2"
            }`}
            data-testid={`interval-${interval.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {interval}
          </button>
        ))}
      </div>

      {selectedInterval && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <Button
              variant={playMode === "harmonic" ? "default" : "outline"}
              onClick={() => setPlayMode("harmonic")}
              className="flex-1"
              data-testid="button-harmonic"
            >
              {t("harmonic")}
            </Button>
            <Button
              variant={playMode === "melodic" ? "default" : "outline"}
              onClick={() => setPlayMode("melodic")}
              className="flex-1"
              data-testid="button-melodic"
            >
              {t("melodic")}
            </Button>
          </div>

          <Button onClick={handlePlay} className="w-full" data-testid="button-play-interval">
            <Play className="w-4 h-4 mr-2" />
            Play {playMode}
          </Button>
        </div>
      )}
    </Card>
  );
}
