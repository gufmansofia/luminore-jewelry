export function ResponsiveHomeHeroMedia({ photoAlt }: { photoAlt: string }) {
  return (
    <div className="atelier-photo atelier-photo--portrait" data-phase="photo">
      <img
        src="/optimized/luminore-jewellery-hero-1280.webp"
        srcSet="/optimized/luminore-jewellery-hero-480.webp 480w, /optimized/luminore-jewellery-hero-780.webp 780w, /optimized/luminore-jewellery-hero-1280.webp 1280w, /optimized/luminore-jewellery-hero-1600.webp 1600w"
        sizes="(max-width: 800px) 100vw, (min-width: 1600px) 770px, 55vw"
        width={4071}
        height={5428}
        alt={photoAlt}
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}
