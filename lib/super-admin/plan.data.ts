import { Plan } from "@/schema/super-admin/plan.schema"

export const initialPlans: Plan[] = [
  {
    id: "1",
    name: "Basic Plan",
    features: [
      "Custom Domain",
      "Unlimited Rooms",
      "Unlimited Gallery",
      "Custom Domain",
      "24/7 Support",
      "Analytics Dashboard",
      "Email Integration",
      "SEO Tools",
    ],
    yearlyPrice: 1000,
    clients: 12,
    visibleOnSite: true,
  },
  {
    id: "2",
    name: "Professional Plan",
    features: [
      "Everything in Basic",
      "Priority Support",
      "Advanced Analytics",
      "Custom Integrations",
      "White Label",
      "API Access",
      "Multi-language",
      "Booking Engine",
    ],
    yearlyPrice: 1000,
    clients: 12,
    visibleOnSite: true,
  },
]