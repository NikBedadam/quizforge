import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface TagInputProps {
  label: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  maxLength?: number;
}

const TagInput = ({ label, tags, onChange, placeholder = "Add tag...", maxLength = 30 }: TagInputProps) => {
  const [value, setValue] = useState("");

  const addTag = () => {
    const tag = value.trim();
    if (!tag || tags.includes(tag)) return;
    onChange([...tags, tag]);
    setValue("");
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex gap-2">
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
          maxLength={maxLength}
        />
        <Button type="button" variant="outline" size="sm" onClick={addTag}>Add</Button>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-1">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => onChange(tags.filter((t) => t !== tag))}>
              {tag} ×
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagInput;