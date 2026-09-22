import Image from "next/image";
import TechnicalGraphic from "@/components/ui/TechnicalGraphic";

/**
 * An image region that is complete with or without a photograph.
 *
 * Given `src`, it renders the photo. Given none, it renders the technical
 * drawing named by `variant`. Either way the aspect ratio is fixed, so
 * dropping a real photo in later never shifts the layout around it.
 *
 * `label` marks a region that is genuinely WAITING for a photograph, as
 * opposed to one where the drawing is the intended final artwork. Without
 * it there is no way to tell the two apart by looking — which is exactly
 * the ambiguity the backend developer asked us to remove.
 */
export default function ImageSlot({
  src,
  alt = "",
  variant = "hall",
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  label,
  className = "",
}) {
  return (
    <div className={`bg-brand-dark relative overflow-hidden rounded-sm ${ratio} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <>
          <TechnicalGraphic variant={variant} />
          {label && (
            <span className="border-accent/60 bg-brand-dark/80 text-accent font-mono absolute bottom-3 left-3 right-3 rounded-sm border border-dashed px-2 py-1.5 text-center text-2xs uppercase tracking-[0.16em] backdrop-blur-sm">
              {label}
            </span>
          )}
        </>
      )}
    </div>
  );
}
