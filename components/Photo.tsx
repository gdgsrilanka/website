import type { CSSProperties } from 'react';
import Image from 'next/image';
import Icon from './Icon';

// A photo slot: shows the image when `src` is set, otherwise a labelled placeholder.
export default function Photo({
  src,
  label,
  className = '',
  style,
  sizes = '100vw',
  preload = false,
  as: Tag = 'div',
}: {
  src?: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  preload?: boolean;
  as?: 'div' | 'figure';
}) {
  return (
    <Tag className={`ph ${src ? 'has-photo' : ''} ${className}`} style={style}>
      {src ? (
        <Image src={src} alt={label} fill sizes={sizes} preload={preload} />
      ) : (
        <>
          <Icon name="photo" size={26} />
          <span>{label}</span>
        </>
      )}
    </Tag>
  );
}
