type TimelineItemProps = {
  role: string;
  at: string;
  date: string;
  description: string;
  tags: readonly string[];
};

export const TimelineItem = ({ role, at, date, description, tags }: TimelineItemProps) => (
  <li className="before:border-border before:bg-bg hover:before:border-accent hover:before:bg-accent relative pb-9 before:absolute before:top-2 before:-left-7 before:h-[13px] before:w-[13px] before:rounded-full before:border before:transition-colors before:content-[''] last:pb-0">
    <div className="flex flex-wrap items-baseline justify-between gap-6">
      <h3 className="text-fg text-[18px] font-medium tracking-[-0.015em]">
        {role} <span className="text-muted font-normal">· {at}</span>
      </h3>
      <span className="text-muted font-mono text-xs tracking-[0.04em]">{date}</span>
    </div>
    <p className="text-muted mt-2 max-w-[70ch] text-[15px]">{description}</p>
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="border-border text-muted rounded-full border px-2 py-[3px] font-mono text-[11px]"
        >
          {tag}
        </li>
      ))}
    </ul>
  </li>
);
