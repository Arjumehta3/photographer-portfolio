type GalleryHeaderProps = {
  title: string;
  description: string;
  count: number;
};

export default function GalleryHeader({ title, description, count }: GalleryHeaderProps) {
  return (
    <section className="border-b border-white/10 pb-8">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-[var(--color-accent)]">COLLECTION</p>

      <h1 className="font-serif text-5xl text-white md:text-7xl">{title}</h1>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-2xl text-xs leading-7 text-white/45">{description}</p>

        <span className="text-[9px] tracking-[0.15em] text-white/30">
          {count} {count === 1 ? "ITEM" : "ITEMS"}
        </span>
      </div>
    </section>
  );
}
