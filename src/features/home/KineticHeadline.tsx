import type { CSSProperties } from "react";

type KineticHeadlineProps = {
  main: string;
  accent: string;
};

const CHAR_DELAY_MS = 22;
const INITIAL_DELAY_MS = 100;

const splitWords = (text: string): string[] => text.split(/(\s+)/);

const renderWord = (word: string, indexRef: { value: number }, key: string) => {
  if (/^\s+$/.test(word)) return word;
  const chars = Array.from(word);
  return (
    <span key={key} className="inline-block whitespace-nowrap">
      {chars.map((char, c) => {
        const i = indexRef.value++;
        const style: CSSProperties = {
          animationDelay: `${i * CHAR_DELAY_MS + INITIAL_DELAY_MS}ms`,
        };
        return (
          <span key={c} className="animate-char-rise inline-block" style={style}>
            {char === " " ? " " : char}
          </span>
        );
      })}
    </span>
  );
};

export const KineticHeadline = ({ main, accent }: KineticHeadlineProps) => {
  const idx = { value: 0 };
  const mainWords = splitWords(main);
  const accentWords = splitWords(accent);
  return (
    <h1 className="tracking-tight-3 text-fg my-6 max-w-[14ch] text-[clamp(40px,7vw,84px)] leading-[0.98] font-semibold">
      {mainWords.map((w, i) => renderWord(w, idx, `m-${i}`))}{" "}
      <span className="text-muted font-normal italic">
        {accentWords.map((w, i) => renderWord(w, idx, `a-${i}`))}
      </span>
    </h1>
  );
};
