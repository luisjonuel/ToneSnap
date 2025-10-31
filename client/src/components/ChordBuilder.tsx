import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

interface ChordBuilderProps {
  targetChord?: string;
  onComplete?: (notes: string[]) => void;
}

export default function ChordBuilder({ targetChord = "C Major", onComplete }: ChordBuilderProps) {
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const { t } = useLanguage();

  const toggleNote = (note: string) => {
    setSelectedNotes(prev =>
      prev.includes(note)
        ? prev.filter(n => n !== note)
        : [...prev, note]
    );
  };

  const handleClear = () => {
    setSelectedNotes([]);
  };

  const handlePlay = () => {
    console.log("Playing chord:", selectedNotes);
    onComplete?.(selectedNotes);
  };

  return (
    <Card className="p-6 space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-foreground">{t("buildChord")}</h3>
        <p className="text-2xl font-serif text-primary">{targetChord}</p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 min-h-12 p-3 rounded-lg border-2 border-dashed border-border bg-muted/30">
          {selectedNotes.length === 0 ? (
            <span className="text-sm text-muted-foreground">Select notes from the keyboard below</span>
          ) : (
            selectedNotes.map((note, idx) => (
              <span
                key={`${note}-${idx}`}
                className="px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm font-medium"
                data-testid={`selected-note-${note}`}
              >
                {note}
              </span>
            ))
          )}
        </div>

        <div className="relative h-32 bg-gradient-to-b from-card to-muted/20 rounded-xl overflow-hidden border border-border">
          <div className="flex h-full">
            {NOTES.map((note) => {
              const isBlack = note.includes("#");
              const isSelected = selectedNotes.includes(note);

              return (
                <button
                  key={note}
                  onClick={() => toggleNote(note)}
                  className={`relative flex-1 border-r border-border transition-all ${
                    isBlack
                      ? `absolute w-[7%] h-[60%] z-10 ${
                          isSelected
                            ? "bg-primary"
                            : "bg-foreground hover-elevate active-elevate-2"
                        }`
                      : isSelected
                      ? "bg-primary/20"
                      : "bg-background hover-elevate active-elevate-2"
                  }`}
                  style={
                    isBlack
                      ? {
                          left: `${(NOTES.indexOf(note) - NOTES.filter((n, i) => i < NOTES.indexOf(note) && n.includes("#")).length) * (100 / 7) - 3.5}%`,
                        }
                      : undefined
                  }
                  data-testid={`key-${note}`}
                >
                  <span className={`absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-medium ${
                    isBlack
                      ? isSelected
                        ? "text-primary-foreground"
                        : "text-background"
                      : "text-foreground"
                  }`}>
                    {note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={handleClear}
          className="flex-1"
          data-testid="button-clear-chord"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          {t("clear")}
        </Button>
        <Button
          onClick={handlePlay}
          disabled={selectedNotes.length === 0}
          className="flex-1"
          data-testid="button-play-chord"
        >
          <Play className="w-4 h-4 mr-2" />
          {t("playChord")}
        </Button>
      </div>
    </Card>
  );
}
