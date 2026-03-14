import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Constants } from "@/integrations/supabase/types";
import { Sparkles, Loader2 } from "lucide-react";

type GeneratedQuestion = {
  text: string;
  options: string[];
  correct_answer: number;
  explanation: string;
};

interface AIQuestionGeneratorProps {
  onQuestionsGenerated: (questions: GeneratedQuestion[]) => void;
}

const TOPICS = Constants.public.Enums.quiz_topic;
const DIFFICULTIES = Constants.public.Enums.quiz_difficulty;

const AIQuestionGenerator = ({ onQuestionsGenerated }: AIQuestionGeneratorProps) => {
  const { toast } = useToast();
  const [topic, setTopic] = useState<string>("");
  const [difficulty, setDifficulty] = useState<string>("Medium");
  const [count, setCount] = useState(3);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) {
      toast({ title: "Select a topic", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-questions", {
        body: { topic, difficulty, count },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      const questions: GeneratedQuestion[] = data.questions;
      if (!questions?.length) throw new Error("No questions generated");

      onQuestionsGenerated(questions);
      toast({ title: "Questions generated!", description: `${questions.length} questions added.` });
    } catch (err: any) {
      toast({ title: "Generation failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-card-foreground">AI Question Generator</h3>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <Label className="text-xs">Topic</Label>
          <Select value={topic} onValueChange={setTopic}>
            <SelectTrigger><SelectValue placeholder="Select topic" /></SelectTrigger>
            <SelectContent>{TOPICS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Difficulty</Label>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{DIFFICULTIES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Count</Label>
          <Select value={String(count)} onValueChange={(v) => setCount(Number(v))}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 5, 10].map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button variant="gradient" size="sm" onClick={handleGenerate} disabled={loading || !topic}>
        {loading ? <><Loader2 className="mr-1 h-4 w-4 animate-spin" /> Generating...</> : <><Sparkles className="mr-1 h-4 w-4" /> Generate with AI</>}
      </Button>
    </div>
  );
};

export default AIQuestionGenerator;
