import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Calendar } from "lucide-react";

type DateRangeValue = "today" | "week" | "month" | "year";

type DateRangePageProps = {
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
};

export default function DateRangePage({ value, onChange }: DateRangePageProps) {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="h-9 px-3 gap-2 text-sm border border-gray-200 rounded-sm shadow-none focus:ring-0 cursor-pointer">
                <Calendar className="size-4 text-gray-400 shrink-0" />
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="today" className="cursor-pointer">Today</SelectItem>
                <SelectItem value="week" className="cursor-pointer">This Week</SelectItem>
                <SelectItem value="month" className="cursor-pointer">This Month</SelectItem>
                <SelectItem value="year" className="cursor-pointer">This Year</SelectItem>
            </SelectContent>
        </Select>
    );
}