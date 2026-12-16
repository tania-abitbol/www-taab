import { PhotoId, photoUrl } from "~/config/couple/photos";

/** Decorative photo: the text next to it already says what it shows. */
export const Photo = ({
  id,
  ratio,
  sizes,
  widths,
  eager = false,
  className = "",
}: {
  id: PhotoId;
  /** Height divided by width. */
  ratio: number;
  sizes: string;
  widths: number[];
  eager?: boolean;
  className?: string;
}) => {
  const url = (width: number) => photoUrl(id, width, Math.round(width * ratio));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(widths[0])}
      srcSet={widths.map((width) => `${url(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={widths[0]}
      height={Math.round(widths[0] * ratio)}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
};
