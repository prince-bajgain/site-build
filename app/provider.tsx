// "use client";

// import { setAccessTokenProvider } from "@/lib/axios";
// import { useEffect } from "react";

// export default function Providers({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   useEffect(() => {
//     setAccessTokenProvider(() => {
//       return localStorage.getItem("access_token");
//     });
//   }, []);

//   return <>{children}</>;
// }