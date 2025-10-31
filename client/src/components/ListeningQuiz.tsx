import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Volume2, CheckCircle2, XCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

interface ListeningQuizProps {
  question: string;
  options: QuizOption[];
  onComplete?: (correct: boolean) => void;
}

export default function ListeningQuiz({ question, options, onComplete }: ListeningQuizProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t } = useLanguage();

  const handlePlay = () => {
    setIsPlaying(true);
    console.log("Playing audio...");
    setTimeout(() => setIsPlaying(false), 1500);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setIsSubmitted(true);
    const correct = options.find(o => o.id === selectedAnswer)?.isCorrect || false;
    onComplete?.(correct);
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
  };

  const selectedOption = options.find(o => o.id === selectedAnswer);
  const isCorrect = selectedOption?.isCorrect;

  return (
    <Card className="p-6 space-y-6">
      <div className="text-center space-y-4">
        <p className="text-sm text-muted-foreground">{question}</p>
        
        <button
          onClick={handlePlay}
          disabled={isPlaying}
          className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg ${
            isPlaying ? "bg-primary/20 scale-95 shadow-primary/20 animate-pulse-soft" : "gradient-primary hover-elevate active-elevate-2 shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
          }`}
          data-testid="button-play-audio"
        >
          {isPlaying ? (
            <Volume2 className="w-8 h-8 text-primary animate-pulse" />
          ) : (
            <Play className="w-8 h-8 text-primary-foreground ml-1" />
          )}
        </button>
      </div>

      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = selectedAnswer === option.id;
          const showFeedback = isSubmitted && isSelected;

          return (
            <button
              key={option.id}
              onClick={() => !isSubmitted && setSelectedAnswer(option.id)}
              disabled={isSubmitted}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? showFeedback
                    ? option.isCorrect
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : "border-red-500 bg-red-50 dark:bg-red-950"
                    : "border-primary bg-primary/5"
                  : "border-border bg-card hover-elevate"
              } ${isSubmitted ? "cursor-not-allowed" : "cursor-pointer active-elevate-2"}`}
              data-testid={`option-${option.id}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{option.label}</span>
                {showFeedback && (
                  option.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )
                )}
              </div>
            </button>
          );
        })}
      </div>

      {isSubmitted ? (
        <div className="space-y-3">
          <div className={`p-4 rounded-lg text-center ${
            isCorrect ? "bg-green-50 dark:bg-green-950" : "bg-red-50 dark:bg-red-950"
          }`}>
            <p className={`font-semibold ${
              isCorrect ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"
            }`}>
              {isCorrect ? t("correct") : t("incorrect")}
            </p>
          </div>
          <Button onClick={handleNext} className="w-full" data-testid="button-next-question">
            {t("nextQuestion")}
          </Button>
        </div>
      ) : (
        <Button
          onClick={handleSubmit}
          disabled={!selectedAnswer}
          className="w-full"
          data-testid="button-submit-answer"
        >
          {t("submit")}
        </Button>
      )}
    </Card>
  );
}
