import { SettingTable } from "@/components/super-admin/settings/setting.table"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="px-1.5 pt-2">
        <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">Staff Settings</h1>
      </div>
      
      <div className="px-1.5 pb-20">
        <SettingTable />
      </div>
    </div>
  )
}
