import BottomNav from "../BottomNav";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function BottomNavExample() {
  return (
    <LanguageProvider>
      <div className="h-screen flex items-end">
        <BottomNav />
      </div>
    </LanguageProvider>
  );
}
