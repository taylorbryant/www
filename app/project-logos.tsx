type ProjectLogoProps = {
  className?: string;
};

export function HaunterLogo({ className }: ProjectLogoProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      focusable="false"
      viewBox="0 0 24 24"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4 19.5Q6.7 22 9.3 19.5 12 22 14.7 19.5 17.3 22 20 19.5L20 10C20 5.58 16.42 2 12 2 7.58 2 4 5.58 4 10Z M8.3 10.2a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 1 0-2.2 0z M13.5 10.2a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 1 0-2.2 0z"
      />
    </svg>
  );
}

export function BeignetLogo({ className }: ProjectLogoProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      focusable="false"
      viewBox="0 0 100 100"
    >
      <g transform="rotate(-11 50 50)">
        <path
          fill="#EE7117"
          d="M6 50C7 27 25 16 47 16C58 16 66 13 74 15C88 18 92 34 94 50C97 72 86 88 61 90L33 90C14 90 3 82 4 65Z"
        />
        <path
          fill="#FFB82E"
          d="M6 50C7 27 25 16 47 16C58 16 66 13 74 15C88 18 92 34 94 50C95 66 80 79.5 57 79.5H28C13 79.5 3.6 73 4.4 62Z"
        />
        <path
          fill="#FFFAE5"
          d="M11.5 44C14 30 27 21 47 21C57 21 66 18 73 20Q80 22 82 29C68 26 66 40 49 36C32 32 26 48 11.5 44Z"
        />
        <path
          fill="#2D1C1F"
          d="M36.5 55.5a4.7 7.8 0 1 0 9.4 0a4.7 7.8 0 1 0 -9.4 0ZM71.7 53.5a4.7 7.8 0 1 0 9.4 0a4.7 7.8 0 1 0 -9.4 0ZM51 61.2C56.3 62 61.5 61.6 66.8 60.2C69.5 59.5 70.6 60.5 69.6 63.3C66 72.5 54 73.7 49.2 64.1C48.4 62.3 49.2 61 51 61.2Z"
        />
      </g>
      <g transform="translate(11 16) scale(0.82)">
        <path
          fill="#FFA21B"
          d="M0 -14C1.6 -5.3 3.5 -2.3 11.5 0C3.5 2.3 1.6 5.3 0 14C-1.6 5.3 -3.5 2.3 -11.5 0C-3.5 -2.3 -1.6 -5.3 0 -14Z"
        />
      </g>
    </svg>
  );
}
