import { AlertTriangle, Flame, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

interface StreakReminderProps {
  streak: number;
  lastQuizDate: string | null;
}

const StreakReminder = ({ streak, lastQuizDate }: StreakReminderProps) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || streak === 0) return null;

  const today = new Date().toISOString().slice(0, 10);
  const takenToday = lastQuizDate === today;

  if (takenToday) return null;

  return (
    <div className="relative mb-6 flex items-center gap-3 rounded-xl border border-amber-300/50 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-900/20">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40">
        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-amber-800 dark:text-amber-300">
          <Flame className="mr-1 inline h-4 w-4" />
          Your {streak}-day streak is at risk!
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-400/80">
          Complete a quiz today to keep your streak alive.
        </p>
      </div>
      <Link to="/quizzes">
        <Button size="sm" variant="gradient" className="shrink-0">
          Take a Quiz
        </Button>
      </Link>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-2 rounded p-0.5 text-amber-500 hover:text-amber-700 dark:hover:text-amber-300"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default StreakReminder;
