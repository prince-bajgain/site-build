"use client"

import { useCallback, useEffect, useState } from "react";
import { MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldTitle,
} from "@/components/ui/field"
import { cn } from "@/lib/utils"
import { UserSetting } from "./UserSettng"
import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { toast } from "sonner";


type ContactForm = {
  phone_number1: string;
  phone_number2: string;
  email1: string;
  email2: string;
  address1: string;
  address2: string;
  facebook_link: string;
  insta_link: string;
  tiktok_link: string;
  whatsapp_link: string;
};

let cachedContactForm: ContactForm | null = null;

type ContactSectionProps = {
  onDirtyChange?: (dirty: boolean) => void;
  onRegisterSave?: (save: () => Promise<void>) => void;
  onSavingChange?: (saving: boolean) => void;
  onLoadingChange?: (loading: boolean) => void;
};

export default function SettingsPage({
  onDirtyChange,
  onRegisterSave,
  onSavingChange,
  onLoadingChange,
}: ContactSectionProps) {

  const [activeTab, setActiveTab] = useState<"hotel-details" | "users-permissions">("hotel-details")
  const emptyForm: ContactForm = {
    phone_number1: "",
    phone_number2: "",
    email1: "",
    email2: "",
    address1: "",
    address2: "",
    facebook_link: "",
    insta_link: "",
    tiktok_link: "",
    whatsapp_link: "",
  };

  const [loading, setLoading] = useState(() => cachedContactForm === null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [form, setForm] = useState<ContactForm>(() => cachedContactForm ?? emptyForm);
  const [initialForm, setInitialForm] = useState<ContactForm>(() => cachedContactForm ?? emptyForm);
  const [isDirty, setDirty] = useState(false);

  const fetchData = useCallback(async () => {
    if (cachedContactForm) {
      setForm(cachedContactForm);
      setInitialForm(cachedContactForm);
      setDirty(false);
      onDirtyChange?.(false);
      setMessage(null);
      setLoading(false);
      onLoadingChange?.(false);
      return;
    }

    setLoading(true);
    onLoadingChange?.(true);
    setMessage(null);
    try {
      const res = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.CONTACT_GET);
      const data = res?.data?.data || {};
      const populated: ContactForm = {
        phone_number1: data.phone_number1 ?? "",
        phone_number2: data.phone_number2 ?? "",
        email1: data.email1 ?? "",
        email2: data.email2 ?? "",
        address1: data.address1 ?? "",
        address2: data.address2 ?? "",
        facebook_link: data.facebook_link ?? "",
        insta_link: data.insta_link ?? "",
        tiktok_link: data.tiktok_link ?? "",
        whatsapp_link: data.whatsapp_link ?? "",
      };
      cachedContactForm = populated;
      setForm(populated);
      setInitialForm(populated);
      setDirty(false);
      onDirtyChange?.(false);
    } catch (err) {
      setMessage('Failed to load contact info');
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  }, [onDirtyChange, onLoadingChange]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleChange = (key: keyof ContactForm, value: string) => {
    const next = { ...form, [key]: value } as ContactForm;
    setForm(next);
    const nextDirty = JSON.stringify(next) !== JSON.stringify(initialForm);
    setDirty(nextDirty);
    onDirtyChange?.(nextDirty);
  };

  const handleSave = useCallback(async () => {
  setSaving(true);
  onSavingChange?.(true);

  try {
    const payload = {
      phone_number1: form.phone_number1 || null,
      phone_number2: form.phone_number2 || null,
      email1: form.email1 || null,
      email2: form.email2 || null,
      address1: form.address1 || null,
      address2: form.address2 || null,
      facebook_link: form.facebook_link || null,
      insta_link: form.insta_link || null,
      tiktok_link: form.tiktok_link || null,
      whatsapp_link: form.whatsapp_link || null,
    };

    const response = await apiClient.patch(
      API_ENDPOINTS.WEBSITE_BUILDER.CONTACT_UPDATES,
      payload
    );

    toast.success(
      "Settings saved successfully"
    );

    cachedContactForm = { ...form };
    setInitialForm({ ...form });
    setDirty(false);
    onDirtyChange?.(false);
    } catch (error: any) {
      toast.error(
        "Failed to save contact information"
      );
    } finally {
      setSaving(false);
      onSavingChange?.(false);
    }
  }, [form, onDirtyChange, onSavingChange]);

  useEffect(() => {
    onRegisterSave?.(handleSave);
  }, [handleSave, onRegisterSave]);

  return (
    <div className="flex flex-col gap-6">

      <h1 className="text-2xl font-bold text-neutral-11">Settings</h1>

      {/* Tab Switcher */}
      <div className="inline-flex border border-neutral-4  w-fit items-center rounded-sm bg-neutral-4 p-1">
        <button
          onClick={() => setActiveTab("hotel-details")}
          className={cn(
            "rounded-sm px-4 py-1.5 text-sm font-medium transition-all cursor-pointer",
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
            "rounded-sm px-4 py-1.5 text-sm font-medium transition-all cursor-pointer",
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
          {loading && <div className="text-sm text-muted">Loading...</div>}
          {message && <div className={cn("text-sm", message.includes("success") ? "text-green-600" : "text-red-600")}>{message}</div>}
          {/* Hotel Details Section */}
          <div className="flex flex-col gap-6 rounded-sm border border-neutral-4 bg-white p-6">
            <div className="flex items-center justify-between  pb-4">
              <h2 className="text-xl font-bold text-neutral-11">Hotel Details</h2>
              {isDirty && (
                <Button className="bg-primary-6 text-white hover:bg-primary-7"
                  onClick={handleSave} disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              )}
            </div>

            <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <Field>
                <FieldTitle>Phone Number 1 </FieldTitle>
                <FieldContent>
                  <input
                    type="text"
                    placeholder="Enter phone number 1"
                    value={form.phone_number1}
                    onChange={(e) => handleChange('phone_number1', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Phone Number 2 (Optional)</FieldTitle>
                <FieldContent>
                  <input
                    type="text"
                    placeholder="Enter phone number 2"
                    value={form.phone_number2}
                    onChange={(e) => handleChange('phone_number2', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Email Address 1</FieldTitle>
                <FieldContent>
                  <input
                    type="email"
                    placeholder="Enter email address 1"
                    value={form.email1}
                    onChange={(e) => handleChange('email1', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Email Address 2 (Optional)</FieldTitle>
                <FieldContent>
                  <input
                    type="email"
                    placeholder="Enter email address 2"
                    value={form.email2}
                    onChange={(e) => handleChange('email2', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Location</FieldTitle>
                <FieldContent className="relative">
                  <input
                    type="text"
                    placeholder="Enter address"
                    value={form.address1}
                    onChange={(e) => handleChange('address1', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                  <MapPin className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-7" />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Location (Optional)</FieldTitle>
                <FieldContent className="relative">
                  <input
                    type="text"
                    placeholder="Enter address"
                    value={form.address2}
                    onChange={(e) => handleChange('address2', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                  <MapPin className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-7" />
                </FieldContent>
              </Field>
            </FieldGroup>
          </div>

          {/* Social Links Section */}
          <div className="flex flex-col gap-6 rounded-sm border border-neutral-4 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-4 pb-4">
              <h2 className="text-xl font-bold text-neutral-11">Social Links</h2>
            </div>

            <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field>
                <FieldTitle>Facebook Link</FieldTitle>
                <FieldContent>
                  <input
                    type="text"
                    placeholder="Enter facebook link"
                    value={form.facebook_link}
                    onChange={(e) => handleChange('facebook_link', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Instagram Link</FieldTitle>
                <FieldContent>
                  <input
                    type="text"
                    placeholder="Enter Instagram link"
                    value={form.insta_link}
                    onChange={(e) => handleChange('insta_link', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>Tiktok Link</FieldTitle>
                <FieldContent>
                  <input
                    type="text"
                    placeholder="Enter Tiktok link"
                    value={form.tiktok_link}
                    onChange={(e) => handleChange('tiktok_link', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldTitle>WhatsApp Link</FieldTitle>
                <FieldContent>
                  <input
                    type="text"
                    placeholder="Enter Whatsapp link"
                    value={form.whatsapp_link}
                    onChange={(e) => handleChange('whatsapp_link', e.target.value)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
                  />
                </FieldContent>
              </Field>
            </FieldGroup>
          </div>
        </div>
      ) : (
        <UserSetting />
      )}
    </div>
  )
}
