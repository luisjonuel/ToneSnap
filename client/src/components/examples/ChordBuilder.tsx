import ChordBuilder from "../ChordBuilder";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function ChordBuilderExample() {
  return (
    <LanguageProvider>
      <div className="max-w-2xl mx-auto p-8">
        <ChordBuilder
          targetChord="C Major"
          onComplete={(notes) => console.log("Built chord:", notes)}
        />
      </div>
    </LanguageProvider>
  );
}
