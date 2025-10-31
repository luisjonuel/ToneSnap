import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProgressRing from "./ProgressRing";
import { useLanguage } from "@/contexts/LanguageContext";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";
import { useLocation } from "wouter";

interface ModuleCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  progress: number;
  isLocked?: boolean;
  onStart?: () => void;
}

export default function ModuleCard({
  id,
  title,
  description,
  image,
  progress,
  isLocked = false,
  onStart,
}: ModuleCardProps) {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();
  const isStarted = progress > 0;
  const isComplete = progress >= 100;

  const handleStart = () => {
    if (!isLocked) {
      setLocation(`/module/${id}`);
      onStart?.();
    }
  };

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-primary/10" data-testid={`module-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="relative h-40 bg-gradient-to-br from-primary/15 via-teal-400/10 to-cyan-400/10 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        {isComplete && (
          <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
            ✓ {t("completionRate")}
          </Badge>
        )}
        {isLocked && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <Lock className="w-8 h-8 text-muted-foreground" />
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base text-foreground line-clamp-1">{title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{description}</p>
          </div>
          <ProgressRing progress={progress} size="sm" showCheck={isComplete} />
        </div>
        <Button
          onClick={handleStart}
          disabled={isLocked}
          className="w-full"
          variant={isStarted ? "secondary" : "default"}
          data-testid={`button-${isStarted ? 'continue' : 'start'}-module`}
        >
          {isStarted ? t("continue") : t("start")}
        </Button>
      </div>
    </Card>
  );
}
