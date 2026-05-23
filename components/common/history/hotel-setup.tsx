'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/features/authentication-slice';
import BackButton from '@/components/auth/back-button';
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
      // console.log('Hotel info saved:', formData);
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
    <div className="flex min-h-svh items-start justify-center bg-neutral-3 p-3 pt-16 sm:min-h-screen sm:items-center sm:p-6 sm:pt-6">
      <div className="w-full max-w-2xl">
          <BackButton/>

        <div className="border border-neutral-4 bg-background p-4 shadow-md sm:p-8">
          <div className="mb-6 sm:mb-8">
            <h1 className="mb-2 text-balance text-2xl font-semibold text-neutral-11 sm:text-3xl">
              Tell us about your hotel
            </h1>
            <p className="text-sm text-neutral-8 sm:text-base">
              This information will be used to personalise your website
            </p>
          </div>

          <div className="space-y-6">
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Hotel Name
                </label>
                <input
                  name="hotelName"
                    value={formData.hotelName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter your hotel name"
                    className={`w-full border ${errors.hotelName ? 'border-danger-6' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-neutral-10 placeholder:text-neutral-6 focus:outline-none focus:ring-1 focus:ring-neutral-10 transition-colors`}
                />
                {errors.hotelName && (
                  <p className="mt-1 text-sm text-danger-7">{errors.hotelName}</p>
                )}
                </div>

              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Phone
                </label>
                <input
                  name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    type="tel"
                    placeholder="Enter your phone number"
                    className={`w-full border ${errors.phoneNumber ? 'border-danger-6' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-neutral-10 placeholder:text-neutral-6 focus:outline-none focus:ring-1 focus:ring-neutral-10 transition-colors`}
                />
                {errors.phoneNumber && (
                  <p className="mt-1 text-sm text-danger-7">{errors.phoneNumber}</p>
                )}
                </div>

                <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Email Address
                </label>
                <input
                  name="emailAddress"
                    value={formData.emailAddress}
                    onChange={handleChange}
                    type="email"
                    placeholder="Enter your email address"
                    className={`w-full border ${errors.emailAddress ? 'border-danger-6' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-neutral-10 placeholder:text-neutral-6 focus:outline-none focus:ring-1 focus:ring-neutral-10 transition-colors`}
                />
                {errors.emailAddress && (
                  <p className="mt-1 text-sm text-danger-7">{errors.emailAddress}</p>
                )}
                </div>
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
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
                          errors.location ? 'border-danger-6' : 'border-borderfield'
                        } bg-inputfield px-4 py-3 pr-10 text-base text-neutral-10 placeholder:text-neutral-6 focus:outline-none focus:ring-1 focus:ring-neutral-10 transition-colors`}
                      />

                      <MapPin className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-6" />
                    </div>
                  {errors.location && (
                    <p className="mt-1 text-sm text-danger-7">{errors.location}</p>
                  )}
                </div>
          </div>

          <div className="mt-8 flex flex-col-reverse justify-end gap-3 pt-6 sm:flex-row">
            <Button
              onClick={handleBack}
              variant="outline"
              disabled={isLoading}
              className="w-full rounded-sm bg-neutral-4 px-4 py-2 text-neutral-11 hover:bg-neutral-5 sm:w-auto cursor-pointer"
            >
              Back
            </Button>
            <Button
              onClick={handleContinue}
              disabled={isLoading}
              className="w-full rounded-sm bg-secondary-4 px-4 py-2 text-white hover:bg-secondary-5 sm:w-auto cursor-pointer"
            >
              {isLoading ? 'Continuing...' : 'Continue'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
