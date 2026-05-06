import { API_BASE_URL } from "./api.endpoint";

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_SERVER_URL environment variable is not defined");
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/v1/user/auth/login/`,
    ISSUE_PASSWORD_RESET: `${API_BASE_URL}/api/v1/user/auth/reset-password-link/`,
    RESET_PASSWORD: `${API_BASE_URL}/api/v1/user/auth/reset-password/`,
    CHANGE_PASSWORD: `${API_BASE_URL}/api/v1/user/auth/change-password/`,
    VERIFY_OTP: `${API_BASE_URL}/auth/verify-otp/`,
    VERIFY_REGISTRATION_TOKEN: `${API_BASE_URL}/auth/verify-token-for-registration/`,
    REFRESH_TOKEN: `${API_BASE_URL}/api/v1/user/token/refresh/`,
    GOOGLE_LOGIN: `${API_BASE_URL}/api/v1/user/auth/login-with-google/`,
    CURRENT_ORGANIZATION: `${API_BASE_URL}/api/v1/customer/client/get-current-organization/`,
    CURRENT_USER_INFO: `${API_BASE_URL}/api/v1/user/auth/my-profile/`,
    CREATE_UNION: `${API_BASE_URL}/user/create-union/`,
  },
  WEBSITE_BUILDER: {
    GET_HEADER: `/api/v1/home-page/header-and-hero/get/`,
    UPDATE_HEADER: `/api/v1/home-page/header-and-hero/update/`,
  },
  TEMPLATES:{
    ABOUT_US: `/api/v1/public/aboutus/get/`,
  }
};

export default API_ENDPOINTS;
