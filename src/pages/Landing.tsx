import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Zap, Trophy, BarChart3, ArrowRight, CheckCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const features = [
  { icon: Brain, title: "1000+ Questions", desc: "Curated questions from FAANG and top tech companies." },
  { icon: Zap, title: "Timed Practice", desc: "Simulate real interview conditions with timed quizzes." },
  { icon: Trophy, title: "Leaderboards", desc: "Compete globally and track your progress." },
  { icon: BarChart3, title: "Analytics", desc: "Deep insights into your strengths and weak areas." },
];

const Landing = () => {
  const { user } = useAuth();
  const ctaLink = user ? "/dashboard" : "/auth";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 [background:var(--gradient-hero)] opacity-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(262_83%_58%/0.15),transparent_70%)]" />
        <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg [background:var(--gradient-primary)]">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">QuizForge</span>
          </div>
          <div className="flex gap-2">
            {user ? (
              <Link to="/dashboard"><Button variant="gradient" size="sm">Dashboard</Button></Link>
            ) : (
              <>
                <Link to="/auth"><Button variant="ghost" size="sm">Log in</Button></Link>
                <Link to="/auth"><Button variant="gradient" size="sm">Get Started</Button></Link>
              </>
            )}
          </div>
        </nav>

        <section className="relative mx-auto max-w-4xl px-4 pb-24 pt-20 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
            <Zap className="h-4 w-4 text-primary" /> Trusted by 100K+ developers
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            Ace Your Next
            <span className="block bg-clip-text text-transparent [background:var(--gradient-primary)]"> Tech Interview</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Practice coding problems, system design, and behavioral questions with timed quizzes, instant feedback, and detailed analytics.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link to={ctaLink}>
              <Button variant="gradient" size="lg" className="gap-2 text-base px-8">
                Start Practicing <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to={user ? "/quizzes" : "/auth"}>
              <Button variant="outline" size="lg" className="gap-2 text-base px-8">
                Browse Quizzes
              </Button>
            </Link>
          </div>
          <div className="mx-auto mt-8 flex max-w-md flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Free to start", "FAANG prep", "Track progress"].map(t => (
              <span key={t} className="flex items-center gap-1"><CheckCircle className="h-4 w-4 text-primary" />{t}</span>
            ))}
          </div>
        </section>
      </div>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-foreground">Everything You Need to Prepare</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Level up your interview game with our comprehensive prep platform.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-xl border border-border/50 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg [background:var(--gradient-primary)] transition-transform group-hover:scale-110">
                <Icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/50">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-foreground">Ready to Level Up?</h2>
          <p className="mt-3 text-muted-foreground">Join thousands of developers acing their interviews.</p>
          <Link to={ctaLink}>
            <Button variant="gradient" size="lg" className="mt-8 gap-2 px-10 text-base">
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border/50 py-8 text-center text-sm text-muted-foreground">
        © 2026 QuizForge. Built with ❤️ for developers.
      </footer>
    </div>
  );
};

export default Landing;
