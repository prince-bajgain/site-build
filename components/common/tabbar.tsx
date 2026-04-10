export default function TabBarSection() {
    return (  
    <div className="inline-flex w-full bg-muted p-1 sm:w-auto">
        <button className="flex-1 bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm sm:flex-none sm:px-6">
            Design
        </button>
        <button className="flex-1 px-4 py-2 text-sm font-medium text-muted-foreground sm:flex-none sm:px-6">
            Appearance
        </button>
    </div>  
)}