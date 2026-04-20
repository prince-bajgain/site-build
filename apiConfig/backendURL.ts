const backendDomain =
  process.env.NEXT_PUBLIC_SERVER_URL || "https://hiaa.templates-api.hamroyouthit.com";

export const BACKEND_URL = backendDomain;
console.log("BACKEND_URL =", process.env.NEXT_PUBLIC_SERVER_URL);

export const FRONTEND_URLS = [
  "http://localhost:3000",
  "https://hiaa.templates.hamroyouthit.com",
];

// Base frontend URL
export const BASE_URL =
  process.env.NEXT_PUBLIC_FRONTEND_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://hiaa.templates.hamroyouthit.com"
    : "http://localhost:3000");
    

// Function to get the current frontend origin
export function getBaseUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_FRONTEND_URL || BASE_URL;
}
