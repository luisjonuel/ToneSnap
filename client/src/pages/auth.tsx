import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { Music2 } from "lucide-react";
import { SiGoogle } from "react-icons/si";

export default function AuthPage() {
  const { t } = useLanguage();

  const handleSignIn = () => {
    console.log("Sign in with Google");
  };

  return (
    <div className="min-h-screen gradient-wellness flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-breathe"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-teal-400/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '2s' }}></div>
      <Card className="w-full max-w-md p-8 space-y-8 relative backdrop-blur-sm bg-card/90 border-primary/10 shadow-xl">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary shadow-lg shadow-primary/20 animate-float">
            <Music2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground font-serif">
              {t("appName")}
            </h1>
            <p className="text-muted-foreground mt-2">
              {t("welcomeSubtitle")}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <Button
            onClick={handleSignIn}
            className="w-full h-12 text-base"
            data-testid="button-sign-in"
          >
            <SiGoogle className="w-5 h-5 mr-2" />
            {t("signIn")}
          </Button>

          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-xs text-muted-foreground">Modules</div>
            </div>
            <div className="text-center border-x border-border">
              <div className="text-2xl font-bold text-primary">10k+</div>
              <div className="text-xs text-muted-foreground">Learners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">4.9</div>
              <div className="text-xs text-muted-foreground">Rating</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
