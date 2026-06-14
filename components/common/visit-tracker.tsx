"use client";

import { useEffect } from "react";
import publicApiClient from "@/services/public/public-api-client";

export default function VisitTracker() {
  useEffect(() => {
    const trackVisit = async () => {
      try {
        let ip_address = "";
        try {
          const res = await fetch("https://api.ipify.org?format=json");
          const data = await res.json();
          ip_address = data.ip;
        } catch {
          // IP fetch failed, send without it
        }

        const res = await publicApiClient.post("/v1/public/visits/", {
          ip_address,
          page_url: window.location.href,
        });

      } catch {
      }
    };

    trackVisit();
  }, []);

  return null;
}
