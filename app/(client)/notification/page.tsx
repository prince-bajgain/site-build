"use client"

import { DateFilterDropdown } from "@/components/common/date-filter-dropdown"

interface Notification {
  id: string
  title: string
  description: string
  time: string
}

interface NotificationGroupProps {
  date: string
  notifications: Notification[]
}

const NotificationItem = ({ notification }: { notification: Notification }) => (
  <div className="flex  items-start justify-between border-b border-neutral-4 bg-neutral-1 p-4 last:border-b-0">
    <div className="flex flex-col gap-1">
      <h3 className="text-sm font-semibold text-neutral-11">{notification.title}</h3>
      <p className="text-[13px] text-neutral-7">{notification.description}</p>
    </div>
    <span className="text-[13px] text-neutral-6 shrink-0">{notification.time}</span>
  </div>
)

const NotificationGroup = ({ date, notifications }: NotificationGroupProps) => (
  <div className="mb-6 last:mb-0">
    <h2 className="mb-4 text-[#101828] font-bold">{date}</h2>
    <div className="flex flex-col gap-2 overflow-hidden rounded-sm">
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  </div>
)

export default function NotificationPage() {
  const notificationsData = [
    {
      date: "Today",
      notifications: [
        {
          id: "1",
          title: "New Booking Received",
          description: "You have a new booking for Deluxe Room from John Doe.",
          time: "2 min ago",
          unread: true,
        },
        {
          id: "2",
          title: "Payment Successful",
          description: "Payment of $120 has been successfully received.",
          time: "10 min ago",
        },
      ],
    },
    {
      date: "Yesterday",
      notifications: [
        {
          id: "3",
          title: "Room Updated",
          description: "You updated the pricing for Suite Room.",
          time: "3:45 PM",
        },
        {
          id: "4",
          title: "New Review",
          description: "A customer left a 5-star review on your hotel.",
          time: "1:20 PM",
          unread: true,
        },
      ],
    },
  ]
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-neutral-11">Notifications</h1>
        <DateFilterDropdown className="w-[140px]" />
      </div>

      <div className="flex flex-col">
        {notificationsData.map((group) => (
          <NotificationGroup
            key={group.date}
            date={group.date}
            notifications={group.notifications}
          />
        ))}
      </div>
    </div>
  )
}
