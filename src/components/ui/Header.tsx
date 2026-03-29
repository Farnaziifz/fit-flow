type HeaderProps = {
  title: string;
  subtitle?: string;
};

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="mb-8 pt-8 text-right">
      <h1 className="text-4xl font-serif font-bold text-warm-olive leading-tight">{title}</h1>
      {subtitle ? <p className="text-warm-muted mt-1 italic font-serif">{subtitle}</p> : null}
    </div>
  );
}
