import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Constants } from "@/integrations/supabase/types";
import { useQuiz } from "@/hooks/useQuizzes";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Plus, Trash2, Check, Save } from "lucide-react";
import AIQuestionGenerator from "@/components/AIQuestionGenerator";
import TagInput from "@/components/TagInput";

type QuestionDraft = {
  id?: string;
  text: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
  company_tags: string[];
};

const TOPICS = Constants.public.Enums.quiz_topic;
const DIFFICULTIES = Constants.public.Enums.quiz_difficulty;

const EditQuiz = () => {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuiz(quizId);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topic, setTopic] = useState<string>("");
  const [difficulty, setDifficulty] = useState<string>("Medium");
  const [timeLimit, setTimeLimit] = useState(600);
  const [quizTags, setQuizTags] = useState<string[]>([]);
  const [questions, setQuestions] = useState<QuestionDraft[]>([]);
  const [tagInput, setTagInput] = useState<Record<number, string>>({});

  useEffect(() => {
    if (data) {
      setTitle(data.quiz.title);
      setDescription(data.quiz.description || "");
      setTopic(data.quiz.topic);
      setDifficulty(data.quiz.difficulty);
      setTimeLimit(data.quiz.time_limit);
      setQuizTags(data.quiz.tags || []);
      setQuestions(
        data.questions.map((q) => ({
          id: q.id,
          text: q.text,
          options: Array.isArray(q.options) ? (q.options as string[]) : [],
          correct_answer: q.correct_answer,
          explanation: q.explanation || "",
          difficulty: q.difficulty as "Easy" | "Medium" | "Hard",
          company_tags: q.company_tags || [],
        }))
      );
    }
  }, [data]);

  const updateQuestion = (idx: number, patch: Partial<QuestionDraft>) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const updateOption = (qIdx: number, oIdx: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIdx ? { ...q, options: q.options.map((o, j) => (j === oIdx ? value : o)) } : q
      )
    );
  };

  const addTag = (qIdx: number) => {
    const tag = (tagInput[qIdx] ?? "").trim();
    if (!tag) return;
    updateQuestion(qIdx, { company_tags: [...questions[qIdx].company_tags, tag] });
    setTagInput((prev) => ({ ...prev, [qIdx]: "" }));
  };

  const removeTag = (qIdx: number, tag: string) => {
    updateQuestion(qIdx, { company_tags: questions[qIdx].company_tags.filter((t) => t !== tag) });
  };

  const valid = title.trim() && topic && questions.every((q) => q.text.trim() && q.options.every((o) => o.trim()));

  const handleSave = async () => {
    if (!valid || !quizId) return;
    setSaving(true);
    try {
      const { error: quizErr } = await supabase
        .from("quizzes")
        .update({
          title: title.trim(),
          description: description.trim() || null,
          topic: topic as any,
          difficulty: difficulty as any,
          time_limit: timeLimit,
          question_count: questions.length,
          tags: quizTags,
        } as any)
        .eq("id", quizId);
      if (quizErr) throw quizErr;

      // Delete existing questions and re-insert
      const { error: delErr } = await supabase.from("questions").delete().eq("quiz_id", quizId);
      if (delErr) throw delErr;

      const rows = questions.map((q, i) => ({
        quiz_id: quizId,
        text: q.text.trim(),
        options: q.options.map((o) => o.trim()),
        correct_answer: q.correct_answer,
        explanation: q.explanation.trim() || null,
        difficulty: q.difficulty as any,
        company_tags: q.company_tags,
        sort_order: i,
      }));

      const { error: qErr } = await supabase.from("questions").insert(rows);
      if (qErr) throw qErr;

      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      queryClient.invalidateQueries({ queryKey: ["quiz", quizId] });
      toast({ title: "Quiz updated!" });
      navigate("/quizzes");
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const emptyQuestion = (): QuestionDraft => ({
    text: "",
    options: ["", "", "", ""],
    correct_answer: 0,
    explanation: "",
    difficulty: "Medium",
    company_tags: [],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Skeleton className="h-8 w-48 mb-6" />
          <Skeleton className="h-64 rounded-xl" />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => navigate("/quizzes")}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </Button>
          <h1 className="text-xl font-bold text-foreground">Edit Quiz</h1>
        </div>

        <div className="rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="mb-4 text-lg font-semibold text-card-foreground">Quiz Details</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} rows={3} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Topic *</Label>
                <Select value={topic} onValueChange={setTopic}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{TOPICS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Difficulty</Label>
                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{DIFFICULTIES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Time Limit (seconds)</Label>
                <Input type="number" min={60} max={3600} value={timeLimit} onChange={(e) => setTimeLimit(Number(e.target.value))} />
              </div>
            </div>
            </div>
            <TagInput label="Tags" tags={quizTags} onChange={setQuizTags} placeholder="e.g. beginner, interview-prep" />
          </div>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Questions ({questions.length})</h2>
          <Button variant="outline" size="sm" onClick={() => setQuestions((p) => [...p, emptyQuestion()])}>
            <Plus className="mr-1 h-4 w-4" /> Add
          </Button>
        </div>

        <AIQuestionGenerator
          onQuestionsGenerated={(generated) => {
            const newQs = generated.map((g) => ({
              text: g.text,
              options: g.options.length === 4 ? g.options : [...g.options, ...Array(4 - g.options.length).fill("")].slice(0, 4),
              correct_answer: g.correct_answer,
              explanation: g.explanation,
              difficulty: (difficulty as "Easy" | "Medium" | "Hard") || "Medium",
              company_tags: [],
            }));
            setQuestions((prev) => [...prev, ...newQs]);
          }}
        />

        {questions.map((q, qIdx) => (
          <div key={qIdx} className="rounded-xl border border-border/50 bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Question {qIdx + 1}</span>
              {questions.length > 1 && (
                <Button variant="ghost" size="icon" onClick={() => setQuestions((p) => p.filter((_, i) => i !== qIdx))}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              )}
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Question Text *</Label>
                <Textarea value={q.text} onChange={(e) => updateQuestion(qIdx, { text: e.target.value })} maxLength={500} rows={2} />
              </div>
              <div className="space-y-2">
                <Label>Options * (mark the correct one)</Label>
                {q.options.map((opt, oIdx) => (
                  <div key={oIdx} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuestion(qIdx, { correct_answer: oIdx })}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${q.correct_answer === oIdx ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/50"}`}
                    >
                      {q.correct_answer === oIdx && <Check className="h-4 w-4" />}
                    </button>
                    <Input value={opt} onChange={(e) => updateOption(qIdx, oIdx, e.target.value)} placeholder={`Option ${oIdx + 1}`} maxLength={200} />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label>Explanation</Label>
                <Textarea value={q.explanation} onChange={(e) => updateQuestion(qIdx, { explanation: e.target.value })} maxLength={500} rows={2} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Difficulty</Label>
                  <Select value={q.difficulty} onValueChange={(v) => updateQuestion(qIdx, { difficulty: v as any })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{DIFFICULTIES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Company Tags</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g. Google"
                      value={tagInput[qIdx] ?? ""}
                      onChange={(e) => setTagInput((p) => ({ ...p, [qIdx]: e.target.value }))}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag(qIdx))}
                      maxLength={30}
                    />
                    <Button type="button" variant="outline" size="sm" onClick={() => addTag(qIdx)}>Add</Button>
                  </div>
                  {q.company_tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {q.company_tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => removeTag(qIdx, tag)}>
                          {tag} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setQuestions((p) => [...p, emptyQuestion()])}>
            <Plus className="mr-1 h-4 w-4" /> Add Question
          </Button>
          <Button variant="gradient" disabled={!valid || saving} onClick={handleSave}>
            {saving ? "Saving..." : "Save Changes"} <Save className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </main>
    </div>
  );
};

export default EditQuiz;
