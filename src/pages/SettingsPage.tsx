import { useTheme } from "@/components/ThemeProvider";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Sozlamalar</h1>
        <p className="text-sm text-muted-foreground mt-1">Tizim sozlamalarini boshqarish</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-xl p-6 max-w-md"
      >
        <h2 className="text-base font-semibold text-foreground mb-4">Ko'rinish</h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {theme === "dark" ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-warning" />}
            <div>
              <p className="text-sm font-medium text-foreground">{theme === "dark" ? "Qorong'u rejim" : "Yorug' rejim"}</p>
              <p className="text-xs text-muted-foreground">Interfeys rangini o'zgartirish</p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className="relative w-12 h-6 rounded-full bg-muted transition-colors"
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-primary transition-transform duration-200 ${theme === "dark" ? "left-6.5 translate-x-0" : "left-0.5"}`} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
