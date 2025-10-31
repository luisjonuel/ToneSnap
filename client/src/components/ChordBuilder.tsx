import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WHITE_KEYS = ["C", "D", "E", "F", "G", "A", "B"];
const BLACK_KEYS = [
  { note: "C#", whiteKeyIndex: 0 },  // Between C and D
  { note: "D#", whiteKeyIndex: 1 },  // Between D and E
  { note: "F#", whiteKeyIndex: 3 },  // Between F and G
  { note: "G#", whiteKeyIndex: 4 },  // Between G and A
  { note: "A#", whiteKeyIndex: 5 },  // Between A and B
];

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

        <div className="relative h-36 bg-gradient-to-b from-card to-muted/20 rounded-xl overflow-hidden border border-border shadow-inner">
          <div className="flex h-full relative">
            {WHITE_KEYS.map((note, index) => {
              const isSelected = selectedNotes.includes(note);
              return (
                <button
                  key={note}
                  onClick={() => toggleNote(note)}
                  className={`flex-1 border-r border-border/50 transition-all duration-300 relative ${
                    isSelected
                      ? "bg-primary/30 shadow-inner"
                      : "bg-background hover-elevate active-elevate-2"
                  }`}
                  data-testid={`key-${note}`}
                >
                  <span className={`absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-medium ${
                    isSelected ? "text-primary font-semibold" : "text-muted-foreground"
                  }`}>
                    {note}
                  </span>
                </button>
              );
            })}
            
            {BLACK_KEYS.map(({ note, whiteKeyIndex }) => {
              const isSelected = selectedNotes.includes(note);
              const whiteKeyWidth = 100 / 7;
              const blackKeyWidth = whiteKeyWidth * 0.6;
              const leftPosition = (whiteKeyIndex + 0.7) * whiteKeyWidth - (blackKeyWidth / 2);
              
              return (
                <button
                  key={note}
                  onClick={() => toggleNote(note)}
                  className={`absolute h-[62%] z-10 rounded-b-lg border border-border/30 transition-all duration-300 shadow-md ${
                    isSelected
                      ? "bg-primary shadow-lg shadow-primary/40"
                      : "bg-gradient-to-b from-gray-800 to-gray-900 dark:from-gray-900 dark:to-black hover-elevate active-elevate-2"
                  }`}
                  style={{ 
                    left: `${leftPosition}%`,
                    width: `${blackKeyWidth}%`
                  }}
                  data-testid={`key-${note}`}
                >
                  <span className={`absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-medium ${
                    isSelected ? "text-primary-foreground" : "text-white/70"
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
