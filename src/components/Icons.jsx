// Icônes SVG au trait (1.6 px), héritent de la couleur du texte.
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const make = (paths) =>
  function Icon({ size = 24, ...rest }) {
    return (
      <svg {...base} width={size} height={size} {...rest}>
        {paths}
      </svg>
    );
  };

export const IconLeaf = make(
  <>
    <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" />
    <path d="M5 19 13 11" />
  </>
);
export const IconBag = make(
  <>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </>
);
export const IconSearch = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>
);
export const IconPhone = make(
  <>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </>
);
export const IconChef = make(
  <>
    <path d="M7 14a4 4 0 1 1 1.5-7.7A4 4 0 0 1 16 6a4 4 0 1 1 1 8" />
    <path d="M7 14v6h10v-6" />
    <path d="M7 17h10" />
  </>
);
export const IconBike = make(
  <>
    <circle cx="6" cy="16" r="3.5" />
    <circle cx="18" cy="16" r="3.5" />
    <path d="M6 16 9.5 9h6L18 16M9.5 9 12 16h-1M14 6h2" />
  </>
);
export const IconBook = make(
  <>
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
    <path d="M4 19a2 2 0 0 1 2-2h13" />
  </>
);
export const IconCheck = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const IconClock = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>
);
export const IconPin = make(
  <>
    <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </>
);
export const IconRecycle = make(
  <>
    <path d="M7 19H4.5l3.8-6.6M17 19h2.5l-3.8-6.6M9 5.5l3-1.5 3 1.5L17 9" />
    <path d="M7 19h10" />
  </>
);
export const IconWallet = make(
  <>
    <rect x="3.5" y="6" width="17" height="13" rx="2" />
    <path d="M16 12.5h4.5M3.5 9.5h17" />
  </>
);
export const IconArrowUp = make(<path d="M12 19V5M6 11l6-6 6 6" />);
export const IconClose = make(<path d="M6 6l12 12M18 6 6 18" />);
export const IconPlay = make(<path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />);
export const IconPause = make(<path d="M8.5 5.5v13M15.5 5.5v13" strokeWidth="2.6" />);
