"use client";

import Image from "next/image";
import { useGoogleLogin } from "@/app/(auth)/hooks/useGoogleLogin";

const CustomGoogleButton = () => {
  useGoogleLogin();

  const redirectToGoogle = () => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      console.error("Google Client ID is not defined");
      return;
    }

    const redirectUri = `${window.location.origin}/login`;
    const scope = "openid profile email";
    const responseType = "id_token";
    const nonce = Math.random().toString(36).substring(2);

    const authUrl =
      `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${encodeURIComponent(clientId)}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=${encodeURIComponent(responseType)}&` +
      `scope=${encodeURIComponent(scope)}&` +
      `nonce=${encodeURIComponent(nonce)}&` +
      `prompt=select_account`;

    window.location.href = authUrl;
  };

  return (
    <button
      onClick={redirectToGoogle}
      type="button"
      className="w-full flex items-center bg-inputfield justify-center gap-3 border border-borderfield py-3 px-4 hover:bg-gray-50 transition-colors cursor-pointer font-medium"

    >
      <Image
        src="/icons/google.png"
        alt="Google"
        width={20}
        height={20}
        className="object-contain"
      />
      <span className="text-gray-700">Continue with Google</span>
    </button>
  );
};

export const GoogleLoginButton = () => {
  return (
    <div className="flex justify-center w-full">
      <div className="w-full">
        <CustomGoogleButton />
      </div>
    </div>
  );
};
