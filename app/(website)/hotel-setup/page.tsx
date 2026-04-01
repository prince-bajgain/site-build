'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldLabel } from '@/components/ui/field';
import { MapPin } from 'lucide-react';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/auth.slice';

export default function HotelSetupPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    hotelName: '',
    phoneNumber: '',
    emailAddress: '',
    location: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.hotelName.trim()) {
      newErrors.hotelName = 'Hotel name is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }

    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress)) {
      newErrors.emailAddress = 'Please enter a valid email address';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleContinue = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {     
      await new Promise((resolve) => setTimeout(resolve, 1000));  
      console.log('Hotel info saved:', formData);
      router.push('/dashboard');
    } catch (error) {
      console.error('Error saving hotel info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    dispatch(logout());
    router.replace('/login');
  };

  return (
    <div className="min-h-screen bg-blue bg-white p-6 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <button
          onClick={handleBack}
          className="mb-8 flex py-1 px-3 border border-[#E9EAEB] rounded-md fixed top-4 left-4 items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-medium text-sm"
        >
          <span>←</span> Back
        </button>

        <div className="bg-white shadow-md border border-slate-200 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900 mb-2 text-balance">
              Tell us about your hotel
            </h1>
            <p className="text-slate-600 text-base">
              This information will be used to personalise your website
            </p>
          </div>

          <div className="space-y-6">
            <Field>
              <FieldLabel htmlFor="hotelName">Hotel Name</FieldLabel>
              <Input
                id="hotelName"
                name="hotelName"
                type="text"
                placeholder="Enter your hotel name"
                value={formData.hotelName}
                onChange={handleChange}
                className={errors.hotelName ? 'border-red-500' : ''}
              />
              {errors.hotelName && (
                <p className="text-sm text-red-600 mt-1">{errors.hotelName}</p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="Enter hotel phone number"
                value={formData.phoneNumber}
                onChange={handleChange}
                className={errors.phoneNumber ? 'border-red-500' : ''}
              />
              {errors.phoneNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.phoneNumber}</p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="emailAddress">Email Address</FieldLabel>
              <Input
                id="emailAddress"
                name="emailAddress"
                type="email"
                placeholder="Enter hotel email address"
                value={formData.emailAddress}
                onChange={handleChange}
                className={errors.emailAddress ? 'border-red-500' : ''}
              />
              {errors.emailAddress && (
                <p className="text-sm text-red-600 mt-1">{errors.emailAddress}</p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="location">Location</FieldLabel>
              <div className="relative">
                <Input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="Pin your hotel location"
                  value={formData.location}
                  onChange={handleChange}
                  className={errors.location ? 'border-red-500 pr-10' : 'pr-10'}
                />
                <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
              </div>
              {errors.location && (
                <p className="text-sm text-red-600 mt-1">{errors.location}</p>
              )}
            </Field>
          </div>

          <div className="flex gap-3 justify-end mt-8 pt-6">
            <Button
              onClick={handleBack}
              variant="outline"
              disabled={isLoading}
              className="rounded-sm px-4 py-2 bg-[#E9EAEB] text-black text-"
            >
              Back
            </Button>
            <Button
              onClick={handleContinue}
              disabled={isLoading}
              className="bg-[#18349B] rounded-sm px-4 py-2 hover:bg-blue-700 text-white"
            >
              {isLoading ? 'Continuing...' : 'Continue'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
