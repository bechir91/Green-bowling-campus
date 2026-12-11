/**
 * Mascotte GreenBowl : un brocoli qui montre ses biceps.
 * SVG vectoriel, lisible de 24 px à grande taille.
 */
const ARM = (
  <>
    {/* bras : contour foncé puis remplissage clair */}
    <path d="M26 44 H11.5 L9.5 31" fill="none" stroke="#0f2e1f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 44 H11.5 L9.5 31" fill="none" stroke="#7cc58f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {/* biceps gonflé */}
    <ellipse cx="17.5" cy="40.6" rx="5.6" ry="4.4" fill="#9bd7a9" stroke="#0f2e1f" strokeWidth="2" />
    {/* poing */}
    <circle cx="9.3" cy="28.5" r="4.6" fill="#7cc58f" stroke="#0f2e1f" strokeWidth="2" />
    <path d="M7.4 27.4 h3.8" stroke="#0f2e1f" strokeWidth="1.3" strokeLinecap="round" />
  </>
);

export default function LogoBroccoli({ size = 36, title = 'GreenBowl', ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={title} {...rest}>
      {/* Bras gauche et droit (symétrie) */}
      <g>{ARM}</g>
      <g transform="translate(64 0) scale(-1 1)">{ARM}</g>

      {/* Tige */}
      <path
        d="M25 29 L39 29 L41.5 56 C38 60 26 60 22.5 56 Z"
        fill="#9bd7a9"
        stroke="#0f2e1f"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Abdos */}
      <path d="M32 47 V56 M28.4 50.5 H35.6 M28.8 54 H35.2" stroke="#4f9a68" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Bouquet (fleurettes) */}
      <g stroke="#0f2e1f" strokeWidth="2">
        <circle cx="21" cy="18" r="9" fill="#2f9e5f" />
        <circle cx="43" cy="18" r="9" fill="#2f9e5f" />
        <circle cx="32" cy="12" r="10" fill="#38b26c" />
        <circle cx="26" cy="25" r="7.5" fill="#2f9e5f" />
        <circle cx="38" cy="25" r="7.5" fill="#2f9e5f" />
      </g>
      {/* Reflets */}
      <g fill="#c6f05a" opacity="0.85">
        <circle cx="29" cy="8" r="2.2" />
        <circle cx="18" cy="15" r="1.7" />
        <circle cx="40" cy="14.5" r="1.7" />
        <circle cx="35" cy="22" r="1.3" />
      </g>

      {/* Visage déterminé, sur la tige */}
      <path d="M27.2 35.4 L30.2 36.4 M36.8 35.4 L33.8 36.4" stroke="#0f2e1f" strokeWidth="1.5" strokeLinecap="round" />
      <g fill="#0f2e1f">
        <circle cx="29" cy="38.6" r="1.5" />
        <circle cx="35" cy="38.6" r="1.5" />
      </g>
      <path d="M29.6 42 Q32 44 34.4 42" stroke="#0f2e1f" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
