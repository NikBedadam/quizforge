import Navbar from "@/components/Navbar";
import QuizCard from "@/components/QuizCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuizzes, useBookmarks } from "@/hooks/useQuizzes";
import { useAuth } from "@/contexts/AuthContext";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, ChevronLeft, ChevronRight, Bookmark } from "lucide-react";

const topics = ["All", "Arrays", "Trees", "Graphs", "Dynamic Programming", "System Design", "Behavioral"] as const;
const difficulties = ["All", "Easy", "Medium", "Hard"] as const;

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "popular", label: "Most Popular" },
  { value: "easy", label: "Easy First" },
  { value: "hard", label: "Hard First" },
] as const;

const difficultyOrder: Record<string, number> = { Easy: 0, Medium: 1, Hard: 2 };

const PAGE_SIZE = 9;

const Quizzes = () => {
  const [filter, setFilter] = useState<string>("All");
  const [diffFilter, setDiffFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<string>("newest");
  const [page, setPage] = useState(1);
  const [tagFilter, setTagFilter] = useState<string>("");
  const [showBookmarked, setShowBookmarked] = useState(false);
  const { data: quizzes, isLoading } = useQuizzes();
  const { user } = useAuth();
  const { data: bookmarks } = useBookmarks(user?.id);

  // Collect all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    quizzes?.forEach((q) => q.tags?.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [quizzes]);

  const filtered = useMemo(() => {
    let result = quizzes
      ?.filter(q => filter === "All" || q.topic === filter)
      ?.filter(q => diffFilter === "All" || q.difficulty === diffFilter)
      ?.filter(q => !tagFilter || q.tags?.includes(tagFilter))
      ?.filter(q => !showBookmarked || bookmarks?.has(q.id))
      ?.filter(q => {
        if (!search.trim()) return true;
        const s = search.toLowerCase();
        return q.title.toLowerCase().includes(s) || q.description?.toLowerCase().includes(s) || q.tags?.some(t => t.toLowerCase().includes(s));
      }) ?? [];

    result = [...result].sort((a, b) => {
      switch (sort) {
        case "oldest": return a.created_at.localeCompare(b.created_at);
        case "popular": return b.times_taken - a.times_taken;
        case "easy": return (difficultyOrder[a.difficulty] ?? 1) - (difficultyOrder[b.difficulty] ?? 1);
        case "hard": return (difficultyOrder[b.difficulty] ?? 1) - (difficultyOrder[a.difficulty] ?? 1);
        default: return b.created_at.localeCompare(a.created_at);
      }
    });

    return result;
  }, [quizzes, filter, diffFilter, search, sort, tagFilter, showBookmarked, bookmarks]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleFilter = (t: string) => { setFilter(t); setPage(1); };
  const handleDiffFilter = (d: string) => { setDiffFilter(d); setPage(1); };
  const handleSearch = (v: string) => { setSearch(v); setPage(1); };
  const handleSort = (v: string) => { setSort(v); setPage(1); };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-foreground">Quiz Library</h1>
        <p className="mt-1 text-muted-foreground">Choose a topic and start practicing.</p>

        <div className="relative mt-6">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
           <Input
            placeholder="Search quizzes by title, description, or tag..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {topics.map(t => (
            <Button key={t} variant={filter === t ? "gradient" : "outline"} size="sm" onClick={() => handleFilter(t)}>
              {t}
            </Button>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {difficulties.map(d => (
            <Button key={d} variant={diffFilter === d ? "gradient" : "outline"} size="sm" onClick={() => handleDiffFilter(d)}>
              {d}
            </Button>
          ))}
          <div className="mx-1 h-5 w-px bg-border" />
          <Button
            variant={showBookmarked ? "gradient" : "outline"}
            size="sm"
            onClick={() => { setShowBookmarked(!showBookmarked); setPage(1); }}
            className="gap-1"
          >
            <Bookmark className={`h-3.5 w-3.5 ${showBookmarked ? "fill-current" : ""}`} /> Saved
          </Button>
          <div className="ml-auto flex items-center gap-2">
            {allTags.length > 0 && (
              <Select value={tagFilter} onValueChange={(v) => { setTagFilter(v === "all" ? "" : v); setPage(1); }}>
                <SelectTrigger className="h-8 w-[140px]">
                  <SelectValue placeholder="All tags" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All tags</SelectItem>
                  {allTags.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Select value={sort} onValueChange={handleSort}>
              <SelectTrigger className="h-8 w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map(o => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 rounded-xl" />)}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginated?.map(q => (
              <QuizCard key={q.id} quiz={q} isBookmarked={bookmarks?.has(q.id) ?? false} />
            ))}
          </div>
        )}

        {!isLoading && filtered?.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">No quizzes found for this filter.</p>
        )}

        {!isLoading && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <Button variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(p => p - 1)}>
              <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {safePage} of {totalPages}
            </span>
            <Button variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(p => p + 1)}>
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Quizzes;