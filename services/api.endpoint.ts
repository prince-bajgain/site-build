const trimTrailingSlash = (url?: string) => url?.replace(/\/+$/, "");

export const API_BASE_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SERVER_URL,
);
export const IMAGE_BASE_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_IMAGE_BASE_URL,
);
