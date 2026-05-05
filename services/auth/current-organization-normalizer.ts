type NormalizedOrganization = {
  domain: string | null;
  frontendDomain: string | null;
};

export const normalizeCurrentOrganizationResponse = (raw: unknown): NormalizedOrganization => {
  const payload = raw && typeof raw === "object" ? (raw as any) : {};
  const data = payload?.data ?? payload;

  return {
    domain: data?.domain?.domain ?? data?.organization?.frontend_domain ?? null,
    frontendDomain: data?.organization?.frontend_domain ?? null,
  };
};
