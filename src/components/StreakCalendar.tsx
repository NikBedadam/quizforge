import { useMemo } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface StreakCalendarProps {
  attempts: any[] | undefined;
}

const StreakCalendar = ({ attempts }: StreakCalendarProps) => {
  const { weeks, months } = useMemo(() => {
    const today = new Date();
    const totalDays = 182; // ~26 weeks
    const start = new Date(today);
    start.setDate(start.getDate() - totalDays + 1);
    // Align start to Monday
    const dayOfWeek = start.getDay();
    start.setDate(start.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

    // Count attempts per date
    const countMap = new Map<string, number>();
    attempts?.forEach((a) => {
      const d = new Date(a.completed_at).toISOString().slice(0, 10);
      countMap.set(d, (countMap.get(d) ?? 0) + 1);
    });

    const weeks: { date: Date; count: number; dateStr: string }[][] = [];
    let currentWeek: { date: Date; count: number; dateStr: string }[] = [];
    const months: { label: string; col: number }[] = [];
    let lastMonth = -1;

    const cursor = new Date(start);
    while (cursor <= today) {
      const dateStr = cursor.toISOString().slice(0, 10);
      const m = cursor.getMonth();
      if (m !== lastMonth) {
        months.push({
          label: cursor.toLocaleString("default", { month: "short" }),
          col: weeks.length,
        });
        lastMonth = m;
      }
      currentWeek.push({ date: new Date(cursor), count: countMap.get(dateStr) ?? 0, dateStr });
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    if (currentWeek.length > 0) weeks.push(currentWeek);

    return { weeks, months };
  }, [attempts]);

  const getIntensity = (count: number) => {
    if (count === 0) return "bg-muted";
    if (count === 1) return "bg-primary/30";
    if (count === 2) return "bg-primary/55";
    return "bg-primary/85";
  };

  const dayLabels = ["Mon", "", "Wed", "", "Fri", "", ""];

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex flex-col gap-0.5">
        {/* Month labels */}
        <div className="flex gap-0.5 pl-8">
          {months.map((m, i) => (
            <span
              key={i}
              className="text-[10px] text-muted-foreground"
              style={{ position: "relative", left: `${m.col * 13}px` }}
            >
              {m.label}
            </span>
          ))}
        </div>

        <div className="flex gap-0.5">
          {/* Day labels */}
          <div className="flex flex-col gap-0.5 pr-1">
            {dayLabels.map((label, i) => (
              <span key={i} className="flex h-[11px] w-6 items-center text-[9px] text-muted-foreground">
                {label}
              </span>
            ))}
          </div>

          {/* Grid */}
          <TooltipProvider delayDuration={100}>
            <div className="flex gap-0.5">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-0.5">
                  {week.map((day) => (
                    <Tooltip key={day.dateStr}>
                      <TooltipTrigger asChild>
                        <div
                          className={`h-[11px] w-[11px] rounded-[2px] ${getIntensity(day.count)} transition-colors`}
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        <p>
                          {day.count} quiz{day.count !== 1 ? "zes" : ""} on{" "}
                          {day.date.toLocaleDateString("default", { month: "short", day: "numeric", year: "numeric" })}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              ))}
            </div>
          </TooltipProvider>
        </div>

        {/* Legend */}
        <div className="mt-2 flex items-center gap-1.5 pl-8 text-[10px] text-muted-foreground">
          <span>Less</span>
          <div className="h-[11px] w-[11px] rounded-[2px] bg-muted" />
          <div className="h-[11px] w-[11px] rounded-[2px] bg-primary/30" />
          <div className="h-[11px] w-[11px] rounded-[2px] bg-primary/55" />
          <div className="h-[11px] w-[11px] rounded-[2px] bg-primary/85" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

export default StreakCalendar;
