type NormalizedOrganization = {
  domain: string | null;
  frontendDomain: string | null;
};

export const normalizeCurrentOrganizationResponse = (raw: unknown): NormalizedOrganization => {
  const payload = raw && typeof raw === "object" ? (raw as any) : {};
  const data = payload?.data ?? payload;

  const domainCandidate =
    data?.domain?.domain ??
    data?.organization?.domain?.domain ??
    data?.organization?.domain ??
    data?.domain ??
    null;

  return {
    domain: typeof domainCandidate === "string" ? domainCandidate : null,
    frontendDomain:
      typeof data?.organization?.frontend_domain === "string"
        ? data.organization.frontend_domain
        : null,
  };
};
