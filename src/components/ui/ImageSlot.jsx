import Image from "next/image";
import TechnicalGraphic from "@/components/ui/TechnicalGraphic";

/**
 * An image region that is complete with or without a photograph.
 *
 * Given `src`, it renders the photo. Given none, it renders the technical
 * drawing named by `variant`. Either way the aspect ratio is fixed, so
 * dropping a real photo in later never shifts the layout around it.
 *
 * This is why the site can be finished now and photographic later without a
 * rebuild: every image region on the page goes through here.
 */
export default function ImageSlot({
  src,
  alt = "",
  variant = "hall",
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  className = "",
}) {
  return (
    <div className={`bg-brand-dark relative overflow-hidden rounded-sm ${ratio} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <TechnicalGraphic variant={variant} />
      )}
    </div>
  );
}
