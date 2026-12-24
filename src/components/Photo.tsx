import SiteImage from "@/components/SiteImage";
import type { Copy } from "@/lib/pages";
type Props = { copy: Copy; slot: string };
export function Photo({ copy, slot }: Props) {
  const src = copy["media" + slot],
    alt = copy["description" + slot],
    caption = copy["caption" + slot];
  return (
    <figure
      data-photo={src.split("/").pop()} className={"storyPhoto" + (src.startsWith("video:") ? " storyFilm" : "")}
    >
      {src.startsWith("video:") ? (
        <video
          controls
          playsInline
          preload="metadata"
          aria-label={alt}
          src={src.slice(6)}
        />
      ) : (
        <SiteImage loading="lazy" decoding="async" src={src} alt={alt} />
      )}
      {caption && !/unsplash/i.test(caption) && (
        <figcaption>{caption}</figcaption>
      )}
    </figure>
  );
}
export function FieldNote({
  copy,
  slot,
  title,
  children,
}: Props & { title: string; children: React.ReactNode }) {
  return (
    <article className="fieldNote">
      <Photo copy={copy} slot={slot} />
      <div>
        <small>{copy["Example label"]}</small>
        <h2>{title}</h2>
        {children}
      </div>
    </article>
  );
}
