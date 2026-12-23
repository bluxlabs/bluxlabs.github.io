import React from 'react';

export function Media({ media }) {
  return (
    <figure className={`product-media ${!media ? 'unfilled' : ''}`}>
      {media &&
        (media.type === 'video' ? (
          <video controls playsInline src={media.src} />
        ) : (
          <a
            className="observation-window"
            data-pointer-feedback="image"
            href={media.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open image: ${media.alt}`}
          >
            <img loading="lazy" decoding="async" src={media.src} alt={media.alt || ''} />
          </a>
        ))}
      {media?.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  );
}
