import type { SVGProps, ReactNode } from "react";
const paths: Record<string, ReactNode> = {
  spark: <><path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7z"/><path d="M19 2v5M16.5 4.5h5"/></>,
  chart: <><path d="M3 3v18h18M7 17v-5m5 5V8m5 9V4"/></>,
  file: <><path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/></>,
  check: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
  book: <><path d="M12 6c-4-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2zm0 0v15"/></>,
  box: <><path d="m12 3 9 4.5v9L12 21l-9-4.5v-9zM3 7.5l9 4.5 9-4.5M12 12v9M7.5 5.3l9 4.5"/></>,
  people: <><circle cx="9" cy="7" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 4a3 3 0 0 1 0 6m3 4c2 1 3 3 3 6"/></>,
  git: <><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10m0-3c0-4 12 0 12-4"/></>,
  flow: <><rect x="8" y="2" width="8" height="5" rx="1"/><rect x="2" y="17" width="8" height="5" rx="1"/><rect x="14" y="17" width="8" height="5" rx="1"/><path d="M12 7v5M6 17v-5h12v5"/></>,
  network: <><circle cx="12" cy="12" r="3"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="20" r="2"/><path d="m6 6 4 4m4 0 4-4m-8 8-4 4m8-4 4 4"/></>,
  search: <><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></>,
  chat: <path d="M21 11a8 8 0 0 1-8 8H5l-3 3v-7a8 8 0 1 1 19-4Z"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>, left: <path d="M20 12H5m6-6-6 6 6 6"/>, diagonal: <path d="M5 19 19 5M6 5h13v13"/>, down: <path d="M12 4v15m-6-6 6 6 6-6"/>,
  play: <path d="m8 4 13 8-13 8z"/>, pause: <><path d="M8 5v14M16 5v14"/></>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
  menu: <path d="M3 8h18M3 16h18"/>, close: <path d="m5 5 14 14M5 19 19 5"/>,
};
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.spark}</svg>;
}
