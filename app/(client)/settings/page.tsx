"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"hotel-details" | "users-permissions">("hotel-details")

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-neutral-11">Settings</h1>

      {/* Tab Switcher */}
      <div className="inline-flex border border-neutral-4  w-fit items-center rounded-sm bg-neutral-4 p-1">
        <button
          onClick={() => setActiveTab("hotel-details")}
          className={cn(
            "rounded-sm px-4 py-2 text-sm font-medium transition-all cursor-pointer",
            activeTab === "hotel-details"
              ? "bg-white text-neutral-11 shadow-sm "
              : "text-neutral-7 hover:text-neutral-11"
          )}
        >
          Hotel Details
        </button>
        <button
          onClick={() => setActiveTab("users-permissions")}
          className={cn(
            "rounded-sm px-4 py-2 text-sm font-medium transition-all cursor-pointer",
            activeTab === "users-permissions"
              ? "bg-white text-neutral-11 shadow-sm "
              : "text-neutral-7 hover:text-neutral-11"
          )}
        >
          Users Permissions
        </button>
      </div>

      {activeTab === "hotel-details" ? (
        <div className="flex flex-col gap-8">
          {/* Hotel Details Section */}
          <div className="flex flex-col gap-6 rounded-sm border border-neutral-4 bg-white p-6">
            <div className="flex items-center justify-between  pb-4">
              <h2 className="text-xl font-bold text-neutral-11">Hotel Details</h2>
              <Button className="bg-primary-6 text-white hover:bg-primary-7">
                Save Changes
              </Button>
            </div>

            <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field>
                <FieldTitle>Hotel Name</FieldTitle>
                <FieldContent>
                  <Input placeholder="e.g. Hotel Youth IT" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Phone Number 2 (Optional)</FieldTitle>
                <FieldContent>
                  <Input placeholder="e.g. 9814336566" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Phone Number 1</FieldTitle>
                <FieldContent>
                  <Input placeholder="e.g. 9814336566" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Phone Number 2 (Optional)</FieldTitle>
                <FieldContent>
                  <Input placeholder="e.g. 9814336566" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Email Address 1</FieldTitle>
                <FieldContent>
                  <Input placeholder="e.g. booking@hotel.com" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Email Address 2 (Optional)</FieldTitle>
                <FieldContent>
                  <Input placeholder="e.g. booking@hotel.com" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Location</FieldTitle>
                <FieldContent className="relative">
                  <Input placeholder="Pin your hotel location" className="pr-10" />
                  <MapPin className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-7" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Location (Optional)</FieldTitle>
                <FieldContent className="relative">
                  <Input placeholder="Pin your hotel location" className="pr-10" />
                  <MapPin className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-7" />
                </FieldContent>
              </Field>
            </FieldGroup>
          </div>

          {/* Social Links Section */}
          <div className="flex flex-col gap-6 rounded-sm border border-neutral-4 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-4 pb-4">
              <h2 className="text-xl font-bold text-neutral-11">Social Links</h2>
              <Button className="bg-primary-6 text-white hover:bg-primary-7">
                Save Changes
              </Button>
            </div>

            <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field>
                <FieldTitle>Facebook Link</FieldTitle>
                <FieldContent>
                  <Input placeholder="Enter Facebook Link" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Instagram Link</FieldTitle>
                <FieldContent>
                  <Input placeholder="Enter Instagram Link" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Tiktok Link</FieldTitle>
                <FieldContent>
                  <Input placeholder="Enter Tiktok Link" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>WhatsApp Link</FieldTitle>
                <FieldContent>
                  <Input placeholder="Enter WhatsApp Link" />
                </FieldContent>
              </Field>
            </FieldGroup>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-sm border border-neutral-4 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-neutral-11">Users Permissions</h2>
          <p className="text-neutral-7">User permission settings will appear here.</p>
        </div>
      )}
    </div>
  )
}
