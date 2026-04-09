const statusColor = {
  Pending: "bg-blue-50 rounded-sm text-blue-600 border-blue-100",
  Live: "bg-green-50 rounded-sm text-green-600 border-green-100",
  Expired: "bg-red-50 rounded-sm text-red-600 border-red-100",
  Cancelled: "bg-gray-50 rounded-sm text-gray-600 border-gray-100",
  badge: "bg-[#F4F6FA] text-[#101828] border-gray-100 rounded-sm h-6",
};

export function StatusBadge({ status }: { status: string }) {
  const colorClass = statusColor[status as keyof typeof statusColor] || "bg-gray-50 text-gray-600 border-gray-100 rounded-sm h-6";

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${colorClass} rounded-sm h-6`}>
      {status}
    </span>
  );
}


const roleColor = {
  Owner: "bg-purple-50 rounded-sm text-purple-600 border-purple-100",
  Manager: "bg-red-50 rounded-sm text-red-600 border-red-100",
  Developer: "bg-blue-50 rounded-sm text-blue-600 border-blue-100",
  "Support Technician": "bg-green-50 rounded-sm text-green-600 border-green-100",
};

export function RoleBadge({ status }: { status: string }) {
  const colorClass = roleColor[status as keyof typeof roleColor] || "bg-gray-50 text-gray-600 border-gray-100 rounded-sm h-6";

  return (
    <span className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-medium ${colorClass}`}>
      {status}
    </span>
  );
}
