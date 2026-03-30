import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-screen gap-6">
        <h1 className="text-4xl font-bold text-foreground">Welcome to your Dashboard</h1>
        <p className="text-muted-foreground text-lg">Select a theme to get started</p>
        <Link
          href="/theme-select"
          className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          Browse Themes
        </Link>
      </div>
    </div>
  )
}
