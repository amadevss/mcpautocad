import { getImageProps } from "next/image";

type Props = {
  light: string;
  dark: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/** Imagen con versión clara y oscura: el navegador descarga solo la que corresponde al tema. */
export function ThemeImage({ light, dark, alt, width, height, sizes, className, priority }: Props) {
  const common = { alt, width, height, sizes, quality: 85 };
  const {
    props: { srcSet: darkSet },
  } = getImageProps({ ...common, src: dark });
  const {
    props: { srcSet: lightSet, ...rest },
  } = getImageProps({ ...common, src: light });
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={darkSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- el alt llega en rest */}
      <img {...rest} srcSet={lightSet} className={className} fetchPriority={priority ? "high" : undefined} loading={priority ? undefined : "lazy"} />
    </picture>
  );
}
