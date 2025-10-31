import Header from "../Header";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header userId="demo" showStreak={true} />
      </LanguageProvider>
    </ThemeProvider>
  );
}
