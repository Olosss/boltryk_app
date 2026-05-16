import { SectionNumber } from "@/components/ui/SectionNumber";

type SectionHeadProps = {
  number: string;
  label: string;
  title: string;
  sub?: string;
};

export const SectionHead = ({ number, label, title, sub }: SectionHeadProps) => (
  <div className="mb-10 grid grid-cols-1 items-end gap-3 sm:mb-14 sm:grid-cols-[200px_1fr] sm:gap-8">
    <SectionNumber number={number} label={label} />
    <div>
      <h2 className="tracking-tight-2 text-fg m-0 max-w-[22ch] text-[clamp(28px,4vw,44px)] leading-[1.1] font-medium">
        {title}
      </h2>
      {sub && <p className="text-muted mt-3 max-w-[60ch]">{sub}</p>}
    </div>
  </div>
);
