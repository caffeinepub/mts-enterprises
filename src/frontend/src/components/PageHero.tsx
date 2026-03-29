interface PageHeroProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
}

export default function PageHero({ title, subtitle, bgImage }: PageHeroProps) {
  return (
    <section
      className="relative pt-28 pb-16 flex items-center"
      style={{
        background: bgImage
          ? `linear-gradient(to right, rgba(11,22,36,0.88) 0%, rgba(11,22,36,0.60) 100%), url(${bgImage}) center/cover no-repeat`
          : "linear-gradient(135deg, #0B1624 0%, #0E2236 100%)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="inline-block mb-3">
          <span className="h-0.5 w-10 bg-gold inline-block align-middle mr-2" />
          <span className="text-gold text-xs font-bold uppercase tracking-widest">
            MTS Enterprises
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-white/70 text-base max-w-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
