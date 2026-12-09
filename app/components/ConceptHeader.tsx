type ConceptHeaderProps = {
  title: string;
  subtitle: string;
};

export default function ConceptHeader({ title, subtitle }: ConceptHeaderProps) {
  return (
    <div className="space-y-2 font-sans leading-normal">
      <h1 className="text-strong text-3xl font-bold lg:text-4xl">{title}</h1>
      <p className="text-muted">{subtitle}</p>
    </div>
  );
}
