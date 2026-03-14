import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Share2, Copy, Check, Twitter, Linkedin } from "lucide-react";
import { toast } from "sonner";

interface ShareQuizProps {
  quizId: string;
  quizTitle: string;
  variant?: "icon" | "button";
}

const ShareQuiz = ({ quizId, quizTitle, variant = "icon" }: ShareQuizProps) => {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/quiz/${quizId}/preview`;
  const text = `Check out this quiz: ${quizTitle}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
  };

  const shareLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        {variant === "button" ? (
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" /> Share
          </Button>
        ) : (
          <button className="p-1 transition-colors hover:text-primary">
            <Share2 className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-52 p-2" align="end">
        <div className="space-y-1">
          <button
            onClick={copyLink}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied!" : "Copy link"}
          </button>
          <button
            onClick={shareTwitter}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
          >
            <Twitter className="h-4 w-4" /> Share on X
          </button>
          <button
            onClick={shareLinkedIn}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
          >
            <Linkedin className="h-4 w-4" /> Share on LinkedIn
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ShareQuiz;
