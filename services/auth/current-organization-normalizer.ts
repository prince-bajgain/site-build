export type NormalizedCurrentOrganization = {
  domain: string | null;
  frontendDomain: string | null;
  uniqueIdentifier: string | null;
  templateId: number | null;
  organizationId: number | null;
};

const getOrganizationRecord = (payload: any) => {
  const data = payload?.data ?? payload;

  if (data?.organization && typeof data.organization === "object") {
    return data.organization;
  }

  if (Array.isArray(data?.data) && data.data.length > 0) {
    return data.data[0]?.organization ?? null;
  }

  return null;
};

export const normalizeCurrentOrganizationResponse = (
  raw: unknown,
): NormalizedCurrentOrganization => {
  const payload = raw && typeof raw === "object" ? (raw as any) : {};
  const data = payload?.data ?? payload;
  const organization = getOrganizationRecord(payload);

  const domainCandidate =
    data?.domain?.domain ??
    data?.domain ??
    organization?.domain?.domain ??
    organization?.domain ??
    null;

  const templateCandidate = organization?.template ?? {};

  return {
    domain: typeof domainCandidate === "string" ? domainCandidate : null,
    frontendDomain:
      typeof organization?.frontend_domain === "string"
        ? organization.frontend_domain
        : null,
    uniqueIdentifier:
      typeof templateCandidate?.unique_identifier === "string"
        ? templateCandidate.unique_identifier
        : null,
    templateId:
      typeof templateCandidate?.id === "number"
        ? templateCandidate.id
        : null,
    organizationId:
      typeof organization?.id === "number" ? organization.id : null,
  };
};
