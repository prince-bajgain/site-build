"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter, usePathname } from "next/navigation";
import { RootState } from "@/store";

export default function AuthRedirect() {
    const router = useRouter();
    const pathname = usePathname();

    const { user, accessToken } = useSelector(
        (state: RootState) => state.auth
    );

    const auth = Boolean(user && accessToken);
    const userRole = user?.user_type?.toLowerCase();
    const isUnion = userRole === "union";

    // useEffect(() => {
    //     if (!auth && pathname !== "/login") {
    //         router.replace("/login");
    //     }
    // }, [auth, isUnion, pathname, router]);

    return null;
}
