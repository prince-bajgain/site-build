import { templatesSchema } from "@/schema/super-admin/template.schema"

const rawTemplates = [
  {
    id: "1",
    name: "Luxury Hotel Template",
    version: "1.0.0",
    lastUpdated: "30 March 2026",
    usedBy: 3200,
    visible: true,
    thumbnail: "/twin.webp",
  },
//   {
//     id: "1",
//     name: "Luxury Hotel Template",
//     version: "1.0.0",
//     lastUpdated: "30 March 2026",
//     usedBy: 3200,
//     visible: true,
//     thumbnail: "/twin.webp",
//   },
  {
    id: "2",
    name: "Luxury Hotel Template",
    version: "1.0.0",
    lastUpdated: "30 March 2026",
    usedBy: 3200,
    visible: true,
    thumbnail: "/twin.webp",
  },
  {
    id: "3",
    name: "Luxury Hotel Template",
    version: "1.0.0",
    lastUpdated: "30 March 2026",
    usedBy: 3200,
    visible: true,
    thumbnail: "/twin.webp",
  },
  {
    id: "4",
    name: "Luxury Hotel Template",
    version: "1.0.0",
    lastUpdated: "30 March 2026",
    usedBy: 3200,
    visible: true,
    thumbnail: "/twin.webp",
  },
]

export const initialTemplates = templatesSchema.parse(rawTemplates)