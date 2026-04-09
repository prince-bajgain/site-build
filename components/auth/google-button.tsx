"use client";

import Image from "next/image";
import { useGoogleLogin } from "@/hooks/auth/useGoogleLogin";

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
      className="flex w-full cursor-pointer items-center justify-center gap-3 border border-borderfield bg-inputfield px-4 py-3 font-medium transition-colors hover:bg-neutral-3"

    >
      <Image
        src="/icons/google.png"
        alt="Google"
        width={20}
        height={20}
        className="object-contain"
      />
      <span className="text-neutral-9">Continue with Google</span>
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
