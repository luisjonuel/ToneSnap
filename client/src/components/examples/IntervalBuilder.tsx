import IntervalBuilder from "../IntervalBuilder";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function IntervalBuilderExample() {
  return (
    <LanguageProvider>
      <div className="max-w-xl mx-auto p-8">
        <IntervalBuilder onSelect={(interval) => console.log("Selected:", interval)} />
      </div>
    </LanguageProvider>
  );
}
