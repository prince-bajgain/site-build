// import axios from "axios";
// import apiClient from "../axios-api-client";
// export type { CommonHomePageData } from "@/schema/public/common-home-page-data";
// import { CommonHomePageDataSchema } from "@/schema/public/common-home-page-data";
// import { BACKEND_URL } from "@/apiConfig/backendURL";

// // export const getCommonHomePageData = async () => {
// //   const res = await apiClient.get(
// //     "/api/v1/public/common/get-all-home-page-data/",
// //   );

// export const getCommonHomePageData = async () => {
// const res=await axios.get(
//   "https://hotel9.templates-api.hamroyouthit.com/api/v1/public/common/get-all-home-page-data/",
// )

// // export const getCommonHomePageData = async () => {
// //   const res = await axios.get(
// //     `${BACKEND_URL}/api/v1/public/common/get-all-home-page-data/`,
// //   );
// //   console.log("BACKEND_URL =", BACKEND_URL);


//   return CommonHomePageDataSchema.parse(res.data?.data ?? res.data);
// };


// // import axios from "axios";
// // import apiClient from "../axios-api-client";
// // export type { CommonHomePageData } from "@/schema/public/common-home-page-data";
// // import { CommonHomePageDataSchema } from "@/schema/public/common-home-page-data";
// // import { BACKEND_URL } from "@/apiConfig/backendURL";

// // // export const getCommonHomePageData = async () => {
// // //   const res = await apiClient.get(
// // //     "/api/v1/public/common/get-all-home-page-data/",
// // //   );

// // export const getCommonHomePageData = async () => {
// //   const res=await axios.get(
// //   "https://hotel9.templates-api.hamroyouthit.com/api/v1/public/common/get-all-home-page-data/",
// // )


// //   return CommonHomePageDataSchema.parse(res.data?.data ?? res.data);
// // };



import axios from "axios";
import apiClient from "../axios-api-client";
export type { CommonHomePageData } from "@/schema/public/common-home-page-data";
import { CommonHomePageDataSchema } from "@/schema/public/common-home-page-data";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import API_ENDPOINTS from "@/services/api.config";

const DEFAULT_BACKEND =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  "https://templates-api.hamroyouthit.com";

const isLocalHostname = (hostname: string) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  hostname === "[::1]" ||
  hostname.endsWith(".localhost");

const normalizeOrigin = (value: string): string => {
  try {
    return new URL(value).origin;
  } catch {
    const cleaned = value.replace(/^\/+|\/+$/g, "");
    const hostname = cleaned.split("/")[0]?.split(":")[0] || "";
    const protocol = isLocalHostname(hostname) ? "http" : "https";
    return `${protocol}://${cleaned}`;
  }
};

const extractBackendDomain = (payload: any, frontendHostname: string): string | null => {
  const data = payload?.data ?? payload;
  const organizations = data?.data ?? [];

  if (Array.isArray(organizations) && organizations.length > 0) {
    const matched = organizations.find((org: any) => {
      const orgDomain = String(org?.frontend_domain ?? "");
      const cleaned = orgDomain.replace(/^https?:\/\//, "").split("/")[0]?.split(":")[0] || "";
      return cleaned.toLowerCase() === frontendHostname.toLowerCase();
    });

    if (matched) {
      const candidate =
        matched?.backend_domain ??
        matched?.domain?.domain ??
        matched?.organization?.domain?.domain ??
        matched?.organization?.domain ??
        matched?.domain ??
        null;
      if (typeof candidate === "string") return candidate;
    }
  }

  const candidate =
    data?.backend_domain ??
    data?.domain?.domain ??
    data?.organization?.domain?.domain ??
    data?.organization?.domain ??
    data?.domain ??
    null;

  return typeof candidate === "string" ? candidate : null;
};

// Server-side: resolve tenant backend using request headers (same as getPublicTemplateContext)
const resolveServerBackendOrigin = async (): Promise<string> => {
  const { headers } = await import("next/headers");
  const requestHeaders = await headers();

  const rawHost =
    (requestHeaders.get("x-forwarded-host") || "").split(",")[0]?.trim() ||
    (requestHeaders.get("host") || "").split(",")[0]?.trim() ||
    "localhost:3000";

  const hostname = rawHost.split(":")[0];
  const proto = (requestHeaders.get("x-forwarded-proto") || "").toLowerCase();
  const protocol = proto === "https" ? "https" : isLocalHostname(hostname) ? "http" : "https";
  const frontendOrigin = (requestHeaders.get("origin") || "").split(",")[0]?.trim() || `${protocol}://${rawHost}`;

  const defaultOrigin = normalizeOrigin(DEFAULT_BACKEND);

  throw new Error(`
===== DEBUG =====

frontendOrigin: ${frontendOrigin}
rawHost: ${rawHost}
hostname: ${hostname}
protocol: ${protocol}

DEFAULT_BACKEND: ${DEFAULT_BACKEND}
defaultOrigin: ${normalizeOrigin(DEFAULT_BACKEND)}

host: ${requestHeaders.get("host")}
origin: ${requestHeaders.get("origin")}
referer: ${requestHeaders.get("referer")}
x-forwarded-host: ${requestHeaders.get("x-forwarded-host")}
x-forwarded-proto: ${requestHeaders.get("x-forwarded-proto")}
x-forwarded-for: ${requestHeaders.get("x-forwarded-for")}
x-real-ip: ${requestHeaders.get("x-real-ip")}
user-agent: ${requestHeaders.get("user-agent")}

ALL HEADERS:
${JSON.stringify(Object.fromEntries(requestHeaders.entries()), null, 2)}

=================
`);

  try {
    const response = await fetch(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        Origin: frontendOrigin,
      },
    });

    if (!response.ok) return defaultOrigin;

    const payload = await response.json();

    if (
      payload?.status === "error" &&
      payload?.message === "No organization found for the given origin"
    ) {
      return defaultOrigin;
    }

    const candidateDomain = extractBackendDomain(payload, hostname);
    if (!candidateDomain) return defaultOrigin;

    return normalizeOrigin(candidateDomain);

    
  } catch {
    return defaultOrigin;
  }
};

export const getCommonHomePageData = async () => {
  // Server-side (generateMetadata, SSR): resolve tenant backend dynamically
  if (typeof window === "undefined") {
    const backendOrigin = await resolveServerBackendOrigin();

    const res = await axios.get(
      `${backendOrigin}/api/v1/public/common/get-all-home-page-data/`,
      {
        headers: { Accept: "application/json" },
      }
    );

    return CommonHomePageDataSchema.parse(res.data?.data ?? res.data);
  }

  // Client-side: use apiClient as normal (it resolves tenant via localStorage/cookies)
  const res = await apiClient.get(
    "/api/v1/public/common/get-all-home-page-data/",
  );

  return CommonHomePageDataSchema.parse(res.data?.data ?? res.data);
};
