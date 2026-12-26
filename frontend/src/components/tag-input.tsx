"use client"

import { Tag, TagInput as EmblorInput } from "emblor";
import { ComponentProps, useState } from "react";

interface TagInputProps {
  onChange: (tags: string[]) => void
  attr?: ComponentProps<typeof EmblorInput>
}

export default function TagInput({ onChange, attr }: TagInputProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [activeTagIndex, setActiveTagIndex] = useState<number | null>(null);

  return (
    <EmblorInput
      {...attr}
      tags={tags}
      setTags={(newTags) => {
        const resolvedTags =
          typeof newTags === "function" ? newTags(tags) : newTags;

        setTags(resolvedTags);

        onChange(resolvedTags.map((tag) => tag.text))
      }}
      activeTagIndex={activeTagIndex}
      setActiveTagIndex={setActiveTagIndex}
      styleClasses={{
        input:
          "border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none",
      }}
    />
  )
}
