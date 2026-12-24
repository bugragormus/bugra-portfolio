const iconPaths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  out: "M5 19 19 5M6 5h13v13",
  back: "M20 12H4m7-7-7 7 7 7",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  brief: "M4 7h16q2 0 2 2v10H2V9q0-2 2-2M8 7V4h8v3M2 11q10 5 20 0M12 12v3",
  code: "M7 6 1 12l6 6M17 6l6 6-6 6M14 3l-4 18",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
  search: "M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 1 7",
  mac: "M2 4h20v13H2zM12 17v4m-5 0h10",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  mail: "M2 5h20v14H2zM2 6l10 8L22 6",
  up: "M12 20V4m-7 7 7-7 7 7",
  command: "M9 9V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z",
} as const;

export type IconName = keyof typeof iconPaths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
