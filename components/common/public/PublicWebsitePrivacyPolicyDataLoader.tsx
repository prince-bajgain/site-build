"use client"

import { useCommonPlanPolicyData } from "@/hooks/public/useCommonPlanPolicyData";

export const PublicWebsitePrivacyPolicyDataLoader = () => {
    useCommonPlanPolicyData();
    return null;
}