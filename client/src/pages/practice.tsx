import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ListeningQuiz from "@/components/ListeningQuiz";
import ChordBuilder from "@/components/ChordBuilder";
import IntervalBuilder from "@/components/IntervalBuilder";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PracticePage() {
  const { t } = useLanguage();
  const [quizKey, setQuizKey] = useState(0);

  return (
    <div className="min-h-screen gradient-wellness pb-20">
      <Header userId="demo" />
      
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">{t("practice")}</h2>
          <p className="text-sm text-muted-foreground">Strengthen your skills with interactive exercises</p>
        </div>

        <Tabs defaultValue="quiz" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="quiz" data-testid="tab-quiz">Quiz</TabsTrigger>
            <TabsTrigger value="chords" data-testid="tab-chords">Chords</TabsTrigger>
            <TabsTrigger value="intervals" data-testid="tab-intervals">Intervals</TabsTrigger>
          </TabsList>
          
          <TabsContent value="quiz" className="mt-6">
            <ListeningQuiz
              key={quizKey}
              question={t("listenAndChoose")}
              options={[
                { id: "1", label: "Perfect Fifth", isCorrect: true },
                { id: "2", label: "Major Third", isCorrect: false },
                { id: "3", label: "Minor Seventh", isCorrect: false },
                { id: "4", label: "Perfect Fourth", isCorrect: false },
              ]}
              onComplete={(correct) => {
                console.log(`Answer was ${correct ? "correct" : "incorrect"}`);
                setTimeout(() => setQuizKey(prev => prev + 1), 2000);
              }}
            />
          </TabsContent>
          
          <TabsContent value="chords" className="mt-6">
            <ChordBuilder
              targetChord="C Major"
              onComplete={(notes) => console.log("Built chord:", notes)}
            />
          </TabsContent>
          
          <TabsContent value="intervals" className="mt-6">
            <IntervalBuilder
              onSelect={(interval) => console.log("Selected:", interval)}
            />
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
