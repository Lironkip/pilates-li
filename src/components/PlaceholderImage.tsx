import Image from "next/image";

type PlaceholderImageProps = {
  seed: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  grayscale?: boolean;
};

export default function PlaceholderImage({
  seed,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  grayscale = true,
}: PlaceholderImageProps) {
  const src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/1600/1600${
    grayscale ? "?grayscale" : ""
  }`;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
