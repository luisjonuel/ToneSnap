import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import type { Lesson } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { queryClient, apiRequest } from "@/lib/queryClient";
import ListeningQuiz from "@/components/ListeningQuiz";
import ChordBuilder from "@/components/ChordBuilder";
import IntervalBuilder from "@/components/IntervalBuilder";

export default function ModulePage() {
  const [, params] = useRoute("/module/:id");
  const moduleId = params?.id || "";
  const { t } = useLanguage();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  const { data: lessons, isLoading } = useQuery<Lesson[]>({
    queryKey: [`/api/modules/${moduleId}/lessons`],
    enabled: !!moduleId,
  });

  const currentLesson = lessons?.[currentLessonIndex];
  const isLastLesson = currentLessonIndex === (lessons?.length || 0) - 1;
  const isFirstLesson = currentLessonIndex === 0;
  const progressPercent = lessons ? ((currentLessonIndex + 1) / lessons.length) * 100 : 0;

  const completeLessonMutation = useMutation({
    mutationFn: async () => {
      if (!currentLesson) return;
      const response = await fetch("/api/users/demo/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "demo",
          moduleId,
          lessonId: currentLesson.id,
          completed: true,
          score: 100,
          completedAt: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error("Failed to update progress");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users/demo/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users/demo/progress"] });
    },
  });

  const handleNext = () => {
    if (!isLastLesson) {
      completeLessonMutation.mutate();
      setCurrentLessonIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (!isFirstLesson) {
      setCurrentLessonIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-wellness pb-20">
        <Header userId="demo" />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <Skeleton className="h-2 mb-6" />
          <Skeleton className="h-96" />
        </main>
        <BottomNav />
      </div>
    );
  }

  if (!lessons || lessons.length === 0) {
    return (
      <div className="min-h-screen gradient-wellness pb-20">
        <Header userId="demo" />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No lessons available for this module yet.</p>
          </Card>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-wellness pb-20">
      <Header userId="demo" />
      
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Lesson {currentLessonIndex + 1} of {lessons.length}</span>
            <span>{Math.round(progressPercent)}% Complete</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {currentLesson && (
          <Card className="p-8 space-y-6">
            <div className="space-y-3">
              <h1 className="text-3xl font-bold text-foreground">{currentLesson.title}</h1>
              
              {currentLesson.type === "concept" && (
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <p className="text-foreground leading-relaxed whitespace-pre-line">
                    {currentLesson.content}
                  </p>
                </div>
              )}

              {currentLesson.type === "quiz" && currentLesson.data ? (
                <div className="space-y-6">
                  <p className="text-muted-foreground">{currentLesson.content}</p>
                  {Array.isArray((currentLesson.data as any).questions) ? (currentLesson.data as any).questions.map((q: any, idx: number) => {
                    return (
                      <ListeningQuiz
                        key={idx}
                        question={q.question}
                        options={q.options.map((opt: string, optIdx: number) => ({
                          id: String(optIdx),
                          label: opt,
                          isCorrect: optIdx === q.correctAnswer,
                        }))}
                        onComplete={(correct) => {
                          console.log(`Quiz ${idx} answered ${correct ? "correctly" : "incorrectly"}`);
                        }}
                      />
                    );
                  }) : null}
                </div>
              ) : null}

              {currentLesson.type === "exercise" && currentLesson.data ? (
                <div className="space-y-6">
                  <p className="text-muted-foreground">{currentLesson.content}</p>
                  {typeof currentLesson.data === "object" && (currentLesson.data as any).exerciseType === "chord-builder" ? (
                    <ChordBuilder
                      targetChord={(currentLesson.data as any).targetChord || "C Major"}
                      onComplete={(notes) => console.log("Chord built:", notes)}
                    />
                  ) : null}
                  {typeof currentLesson.data === "object" && (currentLesson.data as any).exerciseType === "interval-builder" ? (
                    <IntervalBuilder
                      onSelect={(interval) => console.log("Interval selected:", interval)}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="flex gap-3 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={isFirstLesson}
                className="flex-1"
                data-testid="button-previous-lesson"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              {isLastLesson ? (
                <Button
                  onClick={() => {
                    completeLessonMutation.mutate();
                  }}
                  className="flex-1"
                  data-testid="button-complete-module"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Complete Module
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="flex-1"
                  data-testid="button-next-lesson"
                >
                  Next Lesson
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
