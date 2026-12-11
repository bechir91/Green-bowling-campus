/**
 * Mascotte GreenBowl : un brocoli qui montre ses biceps.
 * Illustration réalisée avec Canva, détourée sur fond transparent.
 */
const base = import.meta.env.BASE_URL;

export default function LogoBroccoli({ size = 36, title = 'GreenBowl', ...rest }) {
  return (
    <img
      src={`${base}logo-brocoli.png`}
      srcSet={`${base}logo-brocoli.png 1x, ${base}logo-brocoli@2x.png 2x`}
      width={size}
      height={size}
      alt={title}
      decoding="async"
      {...rest}
    />
  );
}
