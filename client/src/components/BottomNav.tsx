import { Home, BookOpen, Headphones, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function BottomNav() {
  const [location] = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { path: "/", icon: Home, label: t("home"), testId: "nav-home" },
    { path: "/learn", icon: BookOpen, label: t("learn"), testId: "nav-learn" },
    { path: "/practice", icon: Headphones, label: t("practice"), testId: "nav-practice" },
    { path: "/profile", icon: User, label: t("profile"), testId: "nav-profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-border/50 h-16 flex items-center justify-around px-2 z-50 safe-bottom backdrop-blur-xl">
      {navItems.map(({ path, icon: Icon, label, testId }) => {
        const isActive = location === path;
        return (
          <Link key={path} href={path}>
            <button
              data-testid={testId}
              className={`flex flex-col items-center justify-center h-12 w-16 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground"
              } hover-elevate active-elevate-2`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
              <span className="text-xs font-medium mt-1">{label}</span>
            </button>
          </Link>
        );
      })}
    </nav>
  );
}
