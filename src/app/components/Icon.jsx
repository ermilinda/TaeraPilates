import React from 'react';

const PATHS = {
  home: <path d="M4 10.2 12 3.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19z" />,
  calendar: <path d="M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5zM4 9.5h16M8.5 3v4M15.5 3v4" />,
  card: <path d="M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5zM3 10h18M7 14.5h3.5" />,
  user: <path d="M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c0-4 3.3-6.5 7.5-6.5s7.5 2.5 7.5 6.5" />,
  bell: <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5c.9 1 3.1 1 4 0" />,
  filters: <path d="M3 8.5h11M18.5 8.5H21M3 15.5h3M10.5 15.5H21M16.250 10.750a2.250 2.250 0 1 0 0-4.5 2.250 2.250 0 0 0 0 4.5zM8.250 17.750a2.250 2.250 0 1 0 0-4.5 2.250 2.250 0 0 0 0 4.5z" />,
  back: <path d="M20.5 12H4M11 5l-7 7 7 7" />,
  forward: <path d="M3.5 12H20M13 5l7 7-7 7" />,
  heart: <path d="M12 20.5C7 17 3.5 13.5 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 4.5-3.5 8-8.5 11.5z" />,
  check: <path d="m4 13 5 5L20 6.5" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5.5l3 1.5" />,
  sock: <path d="M9 4v11c0 3-2 5-5 5M9 4c1.5-1 4-1 5.5 0M14.5 4v11c0 3 2 5 5.5 5" />,
  sun: <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />,
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
