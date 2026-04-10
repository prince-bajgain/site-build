// import { z } from "zod"

// export const domainSchema = z.object({
//   client: z.string().min(2, "Client required"),
//   subdomain: z.string().min(3, "Subdomain required"),
//   customDomain: z.string().optional(),
//   dnsStatus: z.enum(["Active", "Inactive"]),
//   sslStatus: z.enum(["Active", "Pending", "Failed"]),
// })

// export type DomainFormData = z.infer<typeof domainSchema>

import { z } from "zod"

export const DnsStatusSchema = z.enum(["Active", "Inactive"])
export type DnsStatus = z.infer<typeof DnsStatusSchema>

export const SslStatusSchema = z.enum(["Active", "Pending", "Failed"])
export type SslStatus = z.infer<typeof SslStatusSchema>

export const DomainFilterSchema = z.enum(["All", "Active", "Pending"])
export type DomainFilter = z.infer<typeof DomainFilterSchema>


export const DomainSchema = z.object({
  id: z.string(),
  client: z.string().min(1, "Client name is required"),
  subdomain: z.string().min(1, "Subdomain is required"),
  customDomain: z.string().optional(),
  dnsStatus: DnsStatusSchema,
  sslStatus: SslStatusSchema,
  lastUpdated: z.string(), // ISO date string: "YYYY-MM-DD"
})
export type Domain = z.infer<typeof DomainSchema>

export const AssignDomainFormSchema = z.object({
  client: z.string().min(1, "Client name is required"),
  subdomain: z.string().min(1, "Subdomain is required"),
  customDomain: z.string().optional(),
  dnsStatus: DnsStatusSchema,
  sslStatus: SslStatusSchema,
})
export type AssignDomainForm = z.infer<typeof AssignDomainFormSchema>