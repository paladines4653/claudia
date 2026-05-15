export const APP_NAME = "Claudia";

export const DATA_SOURCE = {
  MOCK: "mock",
  API: "api",
} as const;

export type DataSourceType =
  (typeof DATA_SOURCE)[keyof typeof DATA_SOURCE];
