"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  MapPin,
  Eye,
  EyeOff,
  Building2,
  Shield,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { toast } from "sonner";

import { useCreateBroker } from "@/hooks/broker/useCreateBroker";

type FieldErrors = {
  fullName?: string;
  username?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  address?: string;
  client?: string;
};

function FieldError({
  message,
}: {
  message?: string;
}) {
  if (!message) return null;

  return (
    <p className="mt-1 text-xs text-red-500">
      {message}
    </p>
  );
}

export default function BrokerAdd() {
  const router = useRouter();

  const { mutate: createBroker, isPending } =
    useCreateBroker();

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] =
    useState<FieldErrors>({});

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const clearFieldError = (
    field: keyof FieldErrors
  ) => {
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const isValidPhone = (
    value: string
  ) => {
    const digits = value.replace(/\D/g, "");

    return /^\d{7,15}$/.test(digits);
  };

    const validate = () => {
    const newErrors: FieldErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email.";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!isValidPhone(phone)) {
      newErrors.phone = "Phone number must be 7-15 digits.";
    }

    if (!address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    createBroker(
      {
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        password,
      },
      {
        onSuccess: () => {
          setLoading(false);

          toast.success(
            `${fullName} has been successfully created as a broker.`
          );

          router.push("/superadmin/brokers");
        },

        onError: (error: any) => {
          setLoading(false);

          const data = error?.response?.data;

          if (data && typeof data === "object") {
            const serverErrors: FieldErrors = {};

            if (data.username)
              serverErrors.username = Array.isArray(data.username)
                ? data.username[0]
                : data.username;

            if (data.full_name)
              serverErrors.fullName = Array.isArray(data.full_name)
                ? data.full_name[0]
                : data.full_name;

            if (data.email)
              serverErrors.email = Array.isArray(data.email)
                ? data.email[0]
                : data.email;

            if (data.phone)
              serverErrors.phone = Array.isArray(data.phone)
                ? data.phone[0]
                : data.phone;

            if (data.address)
              serverErrors.address = Array.isArray(data.address)
                ? data.address[0]
                : data.address;

            if (data.password)
              serverErrors.password = Array.isArray(data.password)
                ? data.password[0]
                : data.password;

            if (data.client)
              serverErrors.client = Array.isArray(data.client)
                ? data.client[0]
                : data.client;

            if (Object.keys(serverErrors).length > 0) {
              setErrors(serverErrors);
            } else {
              toast.error(
                data.message || "Failed to create broker."
              );
            }
          } else {
            toast.error("Failed to create broker.");
          }
        },
      }
    );
  };

  return (
  <div className="max-w-7xl space-y-6 pb-10">
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
      noValidate
    >
      {/* ================= Broker Information ================= */}
      <div className="bg-white p-6 rounded-sm border border-gray-100 space-y-5">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
          <Shield className="size-4 text-primary-6" />
          <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
            Broker Information
          </h2>
        </div>

        {/* Full Name */}
        <div className="space-y-1.5">
          <Label>
            Full Name <span className="text-red-500">*</span>
          </Label>

          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />

            <Input
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError("fullName");
              }}
              className={`pl-10 h-11 bg-gray-50/30 ${
                errors.fullName
                  ? "border-red-400 focus-visible:ring-red-300"
                  : ""
              }`}
            />
          </div>

          <FieldError message={errors.fullName} />
        </div>


        {/* Email */}
        <div className="space-y-1.5">
          <Label>
            Email <span className="text-red-500">*</span>
          </Label>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />

            <Input
              type="email"
              placeholder="broker@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              className={`pl-10 h-11 bg-gray-50/30 ${
                errors.email
                  ? "border-red-400 focus-visible:ring-red-300"
                  : ""
              }`}
            />
          </div>

          <FieldError message={errors.email} />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <Label>
            Phone Number <span className="text-red-500">*</span>
          </Label>

          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />

            <Input
              value={phone}
              placeholder="9800000000"
              inputMode="numeric"
              autoComplete="off"
              onChange={(e) => {
                setPhone(
                  e.target.value.replace(/\D/g, "")
                );

                clearFieldError("phone");
              }}
              className={`pl-10 h-11 bg-gray-50/30 ${
                errors.phone
                  ? "border-red-400 focus-visible:ring-red-300"
                  : ""
              }`}
            />
          </div>

          <FieldError message={errors.phone} />
        </div>

        {/* Address */}
        <div className="space-y-1.5">
          <Label>
            Address <span className="text-red-500">*</span>
          </Label>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />

            <Input
              placeholder="Itahari, Nepal"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                clearFieldError("address");
              }}
              className={`pl-10 h-11 bg-gray-50/30 ${
                errors.address
                  ? "border-red-400 focus-visible:ring-red-300"
                  : ""
              }`}
            />
          </div>

          <FieldError message={errors.address} />
        </div>
      </div>
            {/* ================= Account Information ================= */}
      <div className="bg-white p-6 rounded-sm border border-gray-100 space-y-5 flex flex-col">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
          <Building2 className="size-4 text-primary-6" />

          <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
            Account Information
          </h2>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <Label>
            Password <span className="text-red-500">*</span>
          </Label>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />

            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              autoComplete="new-password"
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError("password");
              }}
              className={`pl-10 pr-10 h-11 bg-gray-50/30 ${
                errors.password
                  ? "border-red-400 focus-visible:ring-red-300"
                  : ""
              }`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>

          <FieldError message={errors.password} />
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <Label>
            Confirm Password <span className="text-red-500">*</span>
          </Label>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />

            <Input
              type={
                showConfirmPassword ? "text" : "password"
              }
              placeholder="Confirm password"
              value={confirmPassword}
              autoComplete="new-password"
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearFieldError("confirmPassword");
              }}
              className={`pl-10 pr-10 h-11 bg-gray-50/30 ${
                errors.confirmPassword
                  ? "border-red-400 focus-visible:ring-red-300"
                  : ""
              }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>

          <FieldError
            message={errors.confirmPassword}
          />
        </div>

        {/* User Type */}
        <div className="space-y-2">
          <Label>User Type</Label>

          <div className="h-11 rounded-md border bg-gray-50 px-3 flex items-center">
            <span className="rounded-full bg-primary-6/10 text-primary-6 text-xs font-semibold px-3 py-1">
              Broker
            </span>
          </div>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <Label>Status</Label>

          <div className="h-11 rounded-md border bg-gray-50 px-3 flex items-center">
            <span className="rounded-full bg-green-100 text-green-700 text-xs font-semibold px-3 py-1">
              Active
            </span>
          </div>
        </div>

        {/* Summary */}
        <div className="rounded-md border bg-primary-50 p-4 space-y-2">
          <h3 className="font-semibold text-sm text-primary-7">
            Broker Summary
          </h3>

          <p className="text-xs text-gray-600">
            • Broker account will be created as
            Active.
          </p>

          <p className="text-xs text-gray-600">
            • Selected client will be linked to
            this broker.
          </p>

          <p className="text-xs text-gray-600">
            • Credentials can be used immediately
            after creation.
          </p>
        </div>
      </div>
            {/* ================= Action Buttons ================= */}
      <div className="md:col-span-2 flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={loading || isPending}
          onClick={() => router.back()}
        >
          Discard
        </Button>

        <Button
          type="submit"
          disabled={loading || isPending}
          className="h-9 px-4 text-sm cursor-pointer rounded-sm whitespace-nowrap bg-primary-6 hover:bg-primary-7 text-white"
        >
          {loading || isPending ? "Creating..." : "Create Broker"}
        </Button>
      </div>
    </form>
  </div>
);
}