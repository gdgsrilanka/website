import type { CSSProperties } from 'react';
import Icon from './Icon';

// A photo slot: shows the image when `src` is set, otherwise a labelled placeholder.
export default function Photo({
  src,
  label,
  className = '',
  style,
  as: Tag = 'div',
}: {
  src?: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  as?: 'div' | 'figure';
}) {
  return (
    <Tag className={`ph ${src ? 'has-photo' : ''} ${className}`} style={style}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} loading="lazy" />
      ) : (
        <>
          <Icon name="photo" size={26} />
          <span>{label}</span>
        </>
      )}
    </Tag>
  );
}
