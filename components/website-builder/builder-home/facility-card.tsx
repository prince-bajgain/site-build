import { Check, Plus } from 'lucide-react';

interface FacilityCardProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export default function FacilityCard({
  label,
  selected = false,
  onClick,
}: FacilityCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center gap-3 cursor-pointer border border-border bg-primary/5 px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
      aria-pressed={selected}
    >
      <span>{label}</span>
      {selected ? <Check className="h-4 w-4 " /> : <Plus className="h-4 w-4 " />}
    </button>
  );
}