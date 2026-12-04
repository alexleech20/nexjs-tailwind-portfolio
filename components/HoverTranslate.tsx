"use client";

import { useRef, useState } from "react";

type HoverTranslateProps = {
  text: string;
  translation: string;
  lang?: string;
};

export default function HoverTranslate({
  text,
  translation,
  lang = "de",
}: HoverTranslateProps) {
  const [showTranslation, setShowTranslation] = useState(false);
  const lastPointer = useRef("");

  return (
    <button
      type="button"
      className="inline-grid cursor-help text-left underline decoration-sage-400 decoration-dotted underline-offset-4 hover:decoration-sage-700"
      onPointerEnter={(e) => {
        lastPointer.current = e.pointerType;
        if (e.pointerType === "mouse") setShowTranslation(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setShowTranslation(false);
      }}
      onPointerDown={(e) => {
        lastPointer.current = e.pointerType;
      }}
      onClick={() => {
        if (lastPointer.current !== "mouse") setShowTranslation((v) => !v);
        lastPointer.current = "";
      }}
      onBlur={() => setShowTranslation(false)}
    >
      <span
        aria-hidden={showTranslation}
        className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${
          showTranslation ? "opacity-0" : "opacity-100"
        }`}
      >
        {text}
      </span>
      <span
        lang={lang}
        aria-hidden={!showTranslation}
        className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${
          showTranslation ? "opacity-100" : "opacity-0"
        }`}
      >
        {translation}
      </span>
    </button>
  );
}
