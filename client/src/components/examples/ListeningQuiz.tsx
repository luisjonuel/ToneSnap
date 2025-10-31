import ListeningQuiz from "../ListeningQuiz";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function ListeningQuizExample() {
  return (
    <LanguageProvider>
      <div className="max-w-xl mx-auto p-8">
        <ListeningQuiz
          question="What interval do you hear?"
          options={[
            { id: "1", label: "Perfect Fifth", isCorrect: true },
            { id: "2", label: "Major Third", isCorrect: false },
            { id: "3", label: "Minor Seventh", isCorrect: false },
            { id: "4", label: "Perfect Fourth", isCorrect: false },
          ]}
          onComplete={(correct) => console.log(`Answer was ${correct ? "correct" : "incorrect"}`)}
        />
      </div>
    </LanguageProvider>
  );
}
