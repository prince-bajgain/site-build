// 'use client'

// import { useState } from 'react'
// import BackButton from '@/components/auth/back-button'
// import Link from 'next/link'
// import ThemeCard from '@/components/website/theme-card'

// interface Theme {
//   id: string
//   name: string
//   description: string
//   image: string
// }

// const themes: Theme[] = [
//   {
//     id: '1',
//     name: 'Heritage / Traditional Theme',
//     description: 'Classic elegance with timeless design',
//     image: ''
//   },
//   {
//     id: '2',
//     name: 'Luxury Resort Theme',
//     description: 'Premium experience with sophistication',
//     image: ''
//   },
//   {
//     id: '3',
//     name: 'Boutique Hotel Theme',
//     description: 'Intimate and personalized service',
//     image: ''
//   },
//   {
//     id: '4',
//     name: 'Minimal Modern Hotel Theme',
//     description: 'Contemporary minimalist design',
//     image: ''
//   },
//   {
//     id: '5',
//     name: 'Business Hotel Theme',
//     description: 'Professional and efficient',
//     image: ''
//   },
//   {
//     id: '6',
//     name: 'Beachfront Hotel Theme',
//     description: 'Tropical paradise experience',
//     image: ''
//   }
// ]

// export default function ThemesPage() {
//   const [selectedTheme, setSelectedTheme] = useState<string | null>(null)

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <div className="border-b border-border">
//         <div className="max-w-7xl mx-auto pt-6 ">
//           <Link
//             href="/dashboard"
//             className="inline-flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors mb-6"
//           >
//             <BackButton />
//           </Link>
//           <div>
//           </div>
//         </div>
//       </div>
//       <div className="max-w-7xl mx-auto pt-4">
//          <h1 className="text-[36px] font-medium text-center text-foreground text-balance">
//               Choose a theme that fits best for your website
//           </h1>
//       </div>  
//       {/* Themes Grid */}
//       <div className="max-w-7xl mx-auto px-6 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {themes.map((theme) => (
//             <ThemeCard
//               key={theme.id}
//               theme={theme}
//               isSelected={selectedTheme === theme.id}
//               onSelect={() => setSelectedTheme(theme.id)}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }


// theme-card

// 'use client'

// import { useState } from 'react'
// import Image from 'next/image'
// import { Edit2, Eye } from 'lucide-react'

// interface ThemeCardProps {
//   theme: {
//     id: string
//     name: string
//     description: string
//     image: string
//   }
//   isSelected: boolean
//   onSelect: () => void
// }

// export default function ThemeCard({ theme, isSelected, onSelect }: ThemeCardProps) {
//   const [showActions, setShowActions] = useState(false)

//   return (
//     <div
//       className={`rounded-lg border transition-all cursor-pointer overflow-hidden ${
//         isSelected
//           ? 'border-primary bg-primary/5'
//           : 'border-border hover:border-primary/50 bg-card'
//       }`}
//       onMouseEnter={() => setShowActions(true)}
//       onMouseLeave={() => setShowActions(false)}
//       onClick={onSelect}
//     >
//       {/* Image Container */}
//       <div className="relative h-48 overflow-hidden bg-muted group">
//         <Image
//           src={theme.image}
//           alt={theme.name}
//           fill
//           className="object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//         {/* Action Buttons Overlay */}
//         {showActions && (
//           <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 animate-in fade-in duration-200">
//             <button
//               className="flex items-center gap-2 rounded-md bg-secondary-4 px-4 py-2 font-medium text-white transition-colors hover:bg-secondary-5"
//               onClick={(e) => {
//                 e.stopPropagation()
//               }}
//             >
//               <Edit2 className="w-4 h-4" />
//               Edit Site
//             </button>
//             <button
//               className="flex items-center gap-2 px-4 py-2 bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors"
//               onClick={(e) => {
//                 e.stopPropagation()
//               }}
//             >
//               <Eye className="w-4 h-4" />
//               Preview
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="p-4">
//         <h3 className="font-semibold text-foreground">{theme.name}</h3>
//         <p className="text-sm text-muted-foreground mt-1">{theme.description}</p>
//       </div>
//     </div>
//   )
// }
