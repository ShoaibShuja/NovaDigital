export const NAV_ITEMS = [
  ["Home", "/#top"],
  ["About", "/#about"],
  ["Services", "/#services"],
  ["Work", "/portfolio"],
  ["Process", "/#process"],
  ["Insights", "/#insights"],
  ["Contact", "/contact"],
] as const;

export type ActivePage = "home" | "portfolio" | "contact";
