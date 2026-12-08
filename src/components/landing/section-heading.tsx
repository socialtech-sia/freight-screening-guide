export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
}

export function SectionHeading({ eyebrow, title, text }: SectionHeadingProps): React.JSX.Element {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}
