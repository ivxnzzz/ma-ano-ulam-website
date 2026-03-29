interface RecipeImageProps {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  loading?: "eager" | "lazy";
}

const FALLBACKS: Record<string, string> = {
  Adobong:
    "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80",
  Sinigang:
    "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
  Kare: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
  Lechon:
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
  Chicken_tinola:
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  Pancit_Canton:
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
  Bistek:
    "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
  BULALO:
    "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800&q=80",
  Pork_Menudo:
    "https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&q=80",
  Giniling:
    "https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=800&q=80",
  Palabok:
    "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80",
  Caldereta:
    "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&q=80",
  Lumpia:
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
  Arroz:
    "https://images.unsplash.com/photo-1615484478336-b5aa4590e4cb?w=800&q=80",
  "Halo-Halo":
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
};

const GENERIC_FALLBACK =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80";

function getFallback(src: string): string {
  for (const [key, url] of Object.entries(FALLBACKS)) {
    if (src.includes(key)) return url;
  }
  return GENERIC_FALLBACK;
}

export default function RecipeImage({
  src,
  alt,
  className,
  loading = "lazy",
}: RecipeImageProps) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const fallback = getFallback(src);
    if (img.src !== fallback) img.src = fallback;
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={handleError}
    />
  );
}
