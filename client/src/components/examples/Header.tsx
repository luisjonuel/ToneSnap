import Header from "../Header";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header streak={7} showStreak={true} />
      </LanguageProvider>
    </ThemeProvider>
  );
}
