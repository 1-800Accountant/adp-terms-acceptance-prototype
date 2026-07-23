import React from 'react';

export interface AvatarProps {
  /** Initials shown when no image `src` is provided. */
  initials?: string;
  /** Image URL; when set, shows the photo instead of initials. */
  src?: string;
  /** Alt text for the image. */
  alt?: string;
  /**
   * Diameter in pixels.
   * @default 36
   */
  size?: number;
}

/**
 * A circular user avatar showing a photo or letter-style initials on the teal icon
 * background (per the Figma avatars sheet).
 */
export function Avatar({ initials, src, alt = '', size = 36 }: AvatarProps) {
  const style: React.CSSProperties = {
    width: size,
    height: size,
    fontSize: Math.round(size * 0.4),
  };
  return (
    <span className="pui2-avatar" style={style}>
      {src ? <img src={src} alt={alt} /> : initials}
    </span>
  );
}
