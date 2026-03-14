import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

interface TopicRadarChartProps {
  attempts: any[] | undefined;
}

const TOPICS = ["Arrays", "Trees", "Graphs", "Dynamic Programming", "System Design", "Behavioral"];

const TopicRadarChart = ({ attempts }: TopicRadarChartProps) => {
  const data = TOPICS.map((topic) => {
    const topicAttempts = attempts?.filter((a: any) => a.quizzes?.topic === topic) ?? [];
    const avg = topicAttempts.length > 0
      ? Math.round(topicAttempts.reduce((s: number, a: any) => s + (a.score ?? 0), 0) / topicAttempts.length)
      : 0;
    return { topic: topic === "Dynamic Programming" ? "DP" : topic, score: avg, fullMark: 100 };
  });

  const hasData = data.some((d) => d.score > 0);

  if (!hasData) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Complete quizzes across topics to see your strengths.</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="hsl(var(--border))" />
        <PolarAngleAxis dataKey="topic" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
        <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.25} strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default TopicRadarChart;
