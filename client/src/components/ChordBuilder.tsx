import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WHITE_KEYS = [
  { note: "C", hasBlackKey: true, blackNote: "C#" },
  { note: "D", hasBlackKey: true, blackNote: "D#" },
  { note: "E", hasBlackKey: false, blackNote: null },
  { note: "F", hasBlackKey: true, blackNote: "F#" },
  { note: "G", hasBlackKey: true, blackNote: "G#" },
  { note: "A", hasBlackKey: true, blackNote: "A#" },
  { note: "B", hasBlackKey: false, blackNote: null },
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
          <div className="flex h-full">
            {WHITE_KEYS.map(({ note, hasBlackKey, blackNote }) => {
              const isWhiteSelected = selectedNotes.includes(note);
              const isBlackSelected = blackNote && selectedNotes.includes(blackNote);
              
              return (
                <div key={note} className="flex-1 relative">
                  <button
                    onClick={() => toggleNote(note)}
                    className={`w-full h-full border-r border-border/50 transition-all duration-300 ${
                      isWhiteSelected
                        ? "bg-primary/30 shadow-inner"
                        : "bg-background hover-elevate active-elevate-2"
                    }`}
                    data-testid={`key-${note}`}
                  >
                    <span className={`absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-medium ${
                      isWhiteSelected ? "text-primary font-semibold" : "text-muted-foreground"
                    }`}>
                      {note}
                    </span>
                  </button>
                  
                  {hasBlackKey && blackNote && (
                    <button
                      onClick={() => toggleNote(blackNote)}
                      className={`absolute left-full top-0 h-[65%] w-[60%] -translate-x-1/2 z-10 rounded-b-md transition-all duration-300 shadow-lg ${
                        isBlackSelected
                          ? "bg-primary shadow-lg shadow-primary/40"
                          : "bg-gradient-to-b from-gray-900 to-black dark:from-black dark:to-gray-950 hover-elevate active-elevate-2"
                      }`}
                      data-testid={`key-${blackNote}`}
                    >
                      <span className={`absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-semibold whitespace-nowrap ${
                        isBlackSelected ? "text-primary-foreground" : "text-white"
                      }`}>
                        {blackNote}
                      </span>
                    </button>
                  )}
                </div>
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
