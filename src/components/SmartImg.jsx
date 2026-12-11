import { useState } from 'react';
import { IconLeaf } from './Icons';

/**
 * Image avec repli automatique : essaie chaque source dans l'ordre
 * (Unsplash → Pexels → Pixabay…), puis affiche un visuel dégradé.
 */
export default function SmartImg({ srcs, alt, className = '', emoji, ...rest }) {
  const list = Array.isArray(srcs) ? srcs : [srcs];
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  if (index >= list.length) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <IconLeaf size={40} />
      </div>
    );
  }

  return (
    <img
      src={list[index]}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${className} smart-img ${loaded ? 'is-loaded' : ''}`}
      onLoad={() => setLoaded(true)}
      onError={() => {
        setLoaded(false);
        setIndex((i) => i + 1);
      }}
      {...rest}
    />
  );
}
