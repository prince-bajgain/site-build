"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";
import { setCurrentOrganization } from "@/store/features/current-organization-slice";

export type CurrentOrganizationPayload = {
  uniqueIdentifier: string | null;
  templateId: number | null;
  frontendDomain: string | null;
  organizationId: number | null;
  domain: string | null;
  theme: {
    primary_color: string,
    secondary_color: string,
    accent_color: string,
    background_color: string,
    foreground_color: string,
  } | null,
};

export default function CurrentOrganizationHydrator({
  organization,
}: {
  organization: CurrentOrganizationPayload;
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!organization) return;

    dispatch(
      setCurrentOrganization({
        uniqueIdentifier: organization.uniqueIdentifier,
        templateId: organization.templateId,
        frontendDomain: organization.frontendDomain,
        organizationId: organization.organizationId,
        domain: organization.domain,
        theme: organization.theme,
      }),
    );
  }, [dispatch, organization]);

  return null;
}
