import { useCallback, useEffect, useState } from "react";
import apiClient from "@/services/axios-api-client";
import dynamic from "next/dynamic";

const MapPicker = dynamic(
  () => import("./MapPicker"),
  { ssr: false }
);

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
  imap: string;
};

let cachedContactForm: ContactForm | null = null;

type ContactSectionProps = {
  onDirtyChange?: (dirty: boolean) => void;
  onRegisterSave?: (save: () => Promise<void>) => void;
  onSavingChange?: (saving: boolean) => void;
  onLoadingChange?: (loading: boolean) => void;
};

export default function ContactSection({
  onDirtyChange,
  onRegisterSave,
  onSavingChange,
  onLoadingChange,
}: ContactSectionProps) {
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
    imap: "",
  };

  const [loading, setLoading] = useState(() => cachedContactForm === null);
  const [, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [form, setForm] = useState<ContactForm>(() => cachedContactForm ?? emptyForm);
  const [initialForm, setInitialForm] = useState<ContactForm>(() => cachedContactForm ?? emptyForm);
  const [, setDirty] = useState(false);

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
      const res = await apiClient.get('/api/v1/contact/contact-info/get/');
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
        imap: data.imap ?? "",
      };
      cachedContactForm = populated;
      setForm(populated);
      setInitialForm(populated);
      setDirty(false);
      onDirtyChange?.(false);
    } catch (err) {
      console.error('Fetch contact info error:', (err as any)?.response?.data || err);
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
    setMessage(null);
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
        imap: form.imap || null,
      };
      console.log('Saving contact info payload:', payload);
      await apiClient.patch('/api/v1/contact/contact-info/update/', payload);
      setMessage('Saved successfully');
      cachedContactForm = null;
      await fetchData();
      setDirty(false);
      onDirtyChange?.(false);
    } catch (err) {
      console.error('Save contact info error:', (err as any)?.response?.data || err);
      setMessage('Failed to save contact info');
    } finally {
      setSaving(false);
      onSavingChange?.(false);
    }
  }, [fetchData, form, onDirtyChange, onSavingChange]);

  useEffect(() => {
    onRegisterSave?.(handleSave);
  }, [handleSave, onRegisterSave]);

  return (
    <div className="space-y-4 p-5">
      {loading && <div className="text-sm text-muted">Loading...</div>}
      {message && <div className="text-sm text-foreground">{message}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Phone Number 1
          </label>
          <input
            type="text"
            placeholder="Enter phone number 1"
            value={form.phone_number1}
            onChange={(e) => handleChange('phone_number1', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Phone Number 2 (Optional)
          </label>
          <input
            type="text"
            placeholder="Enter phone number 2"
            value={form.phone_number2}
            onChange={(e) => handleChange('phone_number2', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Email Address 1
          </label>
          <input
            type="email"
            placeholder="Enter email address 1"
            value={form.email1}
            onChange={(e) => handleChange('email1', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Email Address 2 (Optional)
          </label>
          <input
            type="email"
            placeholder="Enter email address 2"
            value={form.email2}
            onChange={(e) => handleChange('email2', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Address
          </label>
          <input
            type="text"
            placeholder="Enter address"
            value={form.address1}
            onChange={(e) => handleChange('address1', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Address (Optional)
          </label>
          <input
            type="text"
            placeholder="Enter address"
            value={form.address2}
            onChange={(e) => handleChange('address2', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Facebook Link
          </label>
          <input
            type="text"
            placeholder="Enter facebook link"
            value={form.facebook_link}
            onChange={(e) => handleChange('facebook_link', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Instagram Link
          </label>
          <input
            type="text"
            placeholder="Enter Instagram link"
            value={form.insta_link}
            onChange={(e) => handleChange('insta_link', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Tiktok Link
          </label>
          <input
            type="text"
            placeholder="Enter Tiktok link"
            value={form.tiktok_link}
            onChange={(e) => handleChange('tiktok_link', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Whatsapp Link
          </label>
          <input
            type="text"
            placeholder="Enter Whatsapp link"
            value={form.whatsapp_link}
            onChange={(e) => handleChange('whatsapp_link', e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
          />
        </div>
      </div>
       <div>
          <label className="text-sm font-medium block mb-2">
            Select Location
          </label>

          <MapPicker
            onLocationSelect={(iframe) => {
              handleChange("imap", iframe);
            }}
          />
        </div>
        
        {form.imap && (
          <div className="mt-4">
            <p className="text-sm font-medium mb-2">Map Preview</p>
            <div
              dangerouslySetInnerHTML={{
                __html: form.imap,
              }}
            />
          </div>
        )}
    </div>
  )
}