'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/auth.slice';
import BackButton from '@/app/(auth)/components/back-button';
import { MapPin } from 'lucide-react';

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
      router.push('/forgot-password');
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
          <BackButton/>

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
            <div className="mb-4">
                <label className="block text-sm font-medium text-[#414651] mb-2">
                    Hotel Name
                </label>
                <input
                  name="hotelName"
                    value={formData.hotelName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter your hotel name"
                    className={`w-full border ${errors.hotelName ? 'border-red-500' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                />
                {errors.hotelName && (
                  <p className="text-sm text-red-600 mt-1">{errors.hotelName}</p>
                )}
                </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-[#414651] mb-2">
                    Phone
                </label>
                <input
                  name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    type="tel"
                    placeholder="Enter your phone number"
                    className={`w-full border ${errors.phoneNumber ? 'border-red-500' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                />
                {errors.phoneNumber && (
                  <p className="text-sm text-red-600 mt-1">{errors.phoneNumber}</p>
                )}
                </div>

                <div className="mb-4">
                <label className="block text-sm font-medium text-[#414651] mb-2">
                    Email Address
                </label>
                <input
                  name="emailAddress"
                    value={formData.emailAddress}
                    onChange={handleChange}
                    type="email"
                    placeholder="Enter your email address"
                    className={`w-full border ${errors.emailAddress ? 'border-red-500' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                />
                {errors.emailAddress && (
                  <p className="text-sm text-red-600 mt-1">{errors.emailAddress}</p>
                )}
                </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-[#414651] mb-2">
                  Location
                </label>
                    <div className="relative">
                      <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter your hotel location"
                        className={`w-full border ${
                          errors.location ? 'border-red-500' : 'border-borderfield'
                        } bg-inputfield px-4 py-3 pr-10 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                      />

                      <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                    </div>
                  {errors.location && (
                    <p className="text-sm text-red-600 mt-1">{errors.location}</p>
                  )}
                </div>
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
