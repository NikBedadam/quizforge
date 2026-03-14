interface CircularTimerProps {
  timeLeft: number;
  totalTime: number;
}

const CircularTimer = ({ timeLeft, totalTime }: CircularTimerProps) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = timeLeft / totalTime;
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const isUrgent = timeLeft < 60;

  return (
    <div className="relative flex h-16 w-16 items-center justify-center">
      <svg className="absolute -rotate-90" width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={radius} fill="none" strokeWidth="4" className="stroke-muted" />
        <circle
          cx="32" cy="32" r={radius} fill="none" strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={`transition-all duration-1000 ease-linear ${isUrgent ? "stroke-destructive" : "stroke-primary"}`}
        />
      </svg>
      <span className={`text-xs font-mono font-bold ${isUrgent ? "text-destructive" : "text-foreground"}`}>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
};

export default CircularTimer;
