import { Button } from "../ui/button"
import { Eye,Send } from "lucide-react"

export default function TabButtonSection() {
    return (
    <div className="flex w-full items-center gap-2 sm:w-auto">
        <Button variant="outline" size="default" className="h-9 flex-1 gap-2 rounded-none px-4 sm:h-10 sm:flex-none sm:px-6">
            Preview
            <Eye className="w-4 h-4" />
        </Button>
        <Button size="default" className="h-9 flex-1 gap-2 rounded-none bg-secondary-4 px-4 hover:bg-secondary-5 sm:h-10 sm:flex-none sm:px-6">
            Publish
            <Send className="w-4 h-4" />
        </Button>
    </div>
    )}