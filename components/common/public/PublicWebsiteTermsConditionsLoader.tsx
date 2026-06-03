"use client"

import { useCommonTermsAndConditionsData } from "@/hooks/public/useCommonTerms&ConditionsData";

export const PublicWebsiteTermsConditionsDataLoader = () => {
    useCommonTermsAndConditionsData();
    return null;
}