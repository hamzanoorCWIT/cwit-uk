"use client";

import { useRef, useState } from "react";
import { CONTACT_FORM_FIELD_LIMITS } from "@/app/lib/contact-form-config";

export function useServiceTags() {
  const [tags, setTags] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const service = draft.trim().replace(/\s+/g, " ");
  const duplicate = tags.some((tag) => tag.toLowerCase() === service.toLowerCase());
  const combined = service && !duplicate ? [...tags, service] : tags;
  const remaining = CONTACT_FORM_FIELD_LIMITS.services - tags.join(", ").length;

  function commit() {
    setTags(combined);
    setDraft("");
  }

  function reset() {
    setTags([]);
    setDraft("");
  }

  return {
    tags, draft, setDraft, commit, reset,
    value: combined.join(", "),
    maxLength: Math.max(0, remaining - (tags.length ? 2 : 0)),
    remove: (name: string) => setTags((current) => current.filter((tag) => tag !== name)),
  };
}

const variants = {
  figma: "min-h-[60px] px-[30px] py-[13px] rounded-[8px] bg-black text-white text-[16px] border border-[#4E4E4E] focus-within:border-[#0DFCC1] transition-colors",
  project: "min-h-[50px] md:min-h-[60px] px-4 md:px-[30px] py-2 md:py-[13px] rounded-lg bg-[#1a1a1a] text-white text-sm md:text-base border border-[#4E4E4E] focus-within:border-[#0DFCC1] transition-colors",
  light: "min-h-[61px] px-[30px] py-5 rounded-[10px] bg-white text-[#374151] text-[20px] focus-within:shadow-[0_0_0_2px_#1e3a8a] transition-shadow",
  banner: "min-h-[42px] md:min-h-[62px] px-4 md:px-6 py-1 md:py-[14px] rounded-[21px] md:rounded-[31px] bg-[#1a1a1a52] text-white text-sm md:text-base border border-[#4E4E4E] focus-within:border-[#00d4aa] transition-colors",
  packages: "min-h-[42px] md:min-h-[62px] px-4 md:px-6 py-1 md:py-[14px] rounded-[8px] bg-[#1a1a1a52] text-white text-sm md:text-base border border-[#4E4E4E] focus-within:border-[#00d4aa] transition-colors",
};

type ServiceTagsProps = {
  state: ReturnType<typeof useServiceTags>;
  variant: keyof typeof variants;
  disabled: boolean;
};

export default function ServiceTags({ state, variant, disabled }: ServiceTagsProps) {
  const input = useRef<HTMLInputElement>(null);
  const placeholderClass = variant === "light"
    ? "placeholder:text-[#374151]"
    : variant === "banner" || variant === "packages"
      ? "placeholder:text-white placeholder:text-[16px] md:placeholder:text-[20px]"
      : "placeholder:text-white/50 focus:placeholder:text-white";

  return (
    <div
      className={`flex w-full min-w-0 flex-wrap items-center gap-[8px] cursor-text ${variants[variant]}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) input.current?.focus();
      }}
    >
      {state.tags.map((tag) => (
        <span key={tag} className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full bg-[#073e39] pl-3 pr-1 py-1 text-sm text-[#0DFCC1]">
          <span className="min-w-0 [overflow-wrap:anywhere]">{tag}</span>
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            disabled={disabled}
            className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-lg leading-none"
            onClick={() => state.remove(tag)}
          >
            ×
          </button>
        </span>
      ))}
      <input
        ref={input}
        aria-label="Services"
        autoComplete="off"
        placeholder={state.tags.length ? "Add another service" : "Which service you want?"}
        className={`min-w-0 max-w-full flex-[1_1_12rem] outline-none ${placeholderClass}`}
        style={{ background: "transparent", border: 0, padding: 0, margin: 0, height: "auto" }}
        disabled={disabled}
        maxLength={state.maxLength}
        value={state.draft}
        onChange={(event) => state.setDraft(event.target.value)}
        onBlur={state.commit}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            state.commit();
          }
        }}
      />
    </div>
  );
}
