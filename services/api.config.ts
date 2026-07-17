import { API_BASE_URL } from "./api.endpoint";

const FALLBACK_API_BASE_URL = "https://templates-api.hamroyouthit.com";

const BASE_URL = API_BASE_URL || FALLBACK_API_BASE_URL;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${BASE_URL}/api/v1/user/auth/login/`,
    ISSUE_PASSWORD_RESET: `${BASE_URL}/api/v1/user/auth/reset-password-link/`,
    RESET_PASSWORD: `${BASE_URL}/api/v1/user/auth/reset-password/`,
    CHANGE_PASSWORD: `${BASE_URL}/api/v1/user/auth/change-password/`,
    VERIFY_OTP: `${BASE_URL}/auth/verify-otp/`,
    VERIFY_REGISTRATION_TOKEN: `${BASE_URL}/auth/verify-token-for-registration/`,
    REFRESH_TOKEN: `${BASE_URL}/api/v1/user/token/refresh/`,
    GOOGLE_LOGIN: `${BASE_URL}/api/v1/user/auth/login-with-google/`,
    CURRENT_ORGANIZATION: `${BASE_URL}/api/v1/customer/client/get-current-organization/`,
    CURRENT_USER_INFO: `${BASE_URL}/api/v1/user/auth/my-profile/`,
    CREATE_UNION: `${BASE_URL}/user/create-union/`,
  },
  WEBSITE_BUILDER: {
    GET_HOME_HEADER: `/api/v1/home-page/header-and-hero/get/`,
    UPDATE_HEADER: `/api/v1/home-page/header-and-hero/update/`,
    GET_ABOUT_US: `/api/v1/aboutus/aboutus/get/`,
    UPDATE_ABOUT_US: `/api/v1/aboutus/aboutus/update/`,
    HOME_FACILITIES_BASE: `/api/v1/home-page/facilities-home-page/`,
    GET_FACILITIES: `/api/v1/facilities/facilities/`,
    FACILITIES_BASE: `/api/v1/facilities/facilities/`,
    CONTACT_GET: `/api/v1/contact/contact-info/get/`,
    CONTACT_UPDATES: `/api/v1/contact/contact-info/update/`,
    GET_COMMON_BANNER_IMAGES: `/api/v1/common/banner-imgs/get/`,
    UPDATE_COMMON_BANNER_IMAGES: `/api/v1/common/banner-imgs/update/`,
    AWARDS_RECOGNITION_BASE: `/api/v1/home-page/awards-and-recognition/`,
    GUEST_TESTIMONIAL_BASE: `/api/v1/home-page/testemonail/`,
    BENEFITS_BASE: `/api/v1/home-page/benefits/`,
    CORE_VALUES_BASE: `/api/v1/aboutus/core-values/`,
    TEAM_MEMBERS_BASE: `/api/v1/aboutus/teams/`,
    RESTAURANT_MENU_CATEGORY_BASE: `/api/v1/resturant-menu/menu-category/`,
    RESTAURANT_MENU_BASE: `/api/v1/resturant-menu/menu-item/`,
    ROOM_ORDERS_BASE: `/api/v1/resturant-menu/room-orders/`,
    ROOM_BASE: `/api/v1/room/rooms/`,
    OTHER_IMAGE: `/api/v1/room/room-image/`,
    ROOM_FACILITIES_CATEGORY_BASE: `/api/v1/room/room-facilities-categories/`,
    ROOM_FACILITIES_ITEM_BASE: `/api/v1/room/room-facilities-items/`,
    ROOM_TYPE_BASE: `/api/v1/room/room-type/`,
    ROOM_IMAGE_BASE: `/api/v1/room/room-image/`,
    ROOM_FLOORS_BASE: `/api/v1/room/floors/`,
    ROOM_DASHBOARD_DATA: `/api/v1/room/dashboard/dashboard-data/`,
    RESTAURANT_DASHBOARD_DATA: `/api/v1/resturant-menu/dashboard/`,
    GALLERY_CATEGORY_BASE: `/api/v1/gallery/gallery-category/`,
    GALLERY_IMAGE_BASE: `/api/v1/gallery/gallery-image/`,
    GET_PRIVACY_POLICY: `/api/v1/terms-and-conditions/privacy-policy/get/`,
    UPDATE_PRIVACY_POLICY: `/api/v1/terms-and-conditions/privacy-policy/update/`,
    GET_TERMS_CONDITIONS: `/api/v1/terms-and-conditions/terms-and-conditions/get/`,
    UPDATE_TERMS_CONDITIONS: `/api/v1/terms-and-conditions/terms-and-conditions/update/`,
  },
  STAFF: {
    STAFF_BASE: `/api/v1/staff/staff/`,
  },
  DASHBOARD: {
    DASHBOARD_BASE: `/api/v1/customer/dashboard/dashboard-data/`
  },
  BOOKING: {
    BASE: `/api/v1/booking/bookings/`,
    DASHBOARD_KPI: `/api/v1/booking/dashboard/`,
    BOOKINGS: `/api/v1/booking/bookings/`,
  },
  RESERVATION: {
    BASE: `/api/v1/booking/reservation/`,
    RESERVATION_DASHBOARD: `/api/v1/booking/dashboard/reservation-dashboard/`
  },
  INVOICE: {
    BASE: `/api/v1/booking/invoice/`
  },
  TEMPLATES: {
    ABOUT_US: `/api/v1/public/aboutus/get/`,
  },
  PUBLIC: {
    VISITS: `/api/v1/public/visits/`,
  },
  THEME: {
    GET_THEME_SETTINGS: `/api/v1/setting/theme/get/`,
    UPDATE_THEME_SETTINGS: `/api/v1/setting/theme/update/`,
    SET_DEFAULT_THEME: `/api/v1/setting/theme/update-default-theme/`,
  },
  SEO: {
   GET_SEO_SETTINGS: `/api/v1/setting/seo-setting/get/`,
   UPDATE_SEO_SETTINGS: `/api/v1/setting/seo-setting/update/`,
  },
  ANALYTICS: {
    DASHBOARD_STATS: `/api/v1/customer/dashboard/dashboard-data/`,
  },
  ROOM: {
    GET_ALL_ROOMS: (page: number) => `/api/v1/public/rooms/?page=${page}`,
    GET_SPECIFIC_ROOM: (slug: string) => `/api/v1/public/rooms/${slug}/`,
    GET_ROOM_FACILITY_CATEGORIES: `/api/v1/public/room-facilities-categories/`,
    GET_ROOM_FACILITY_ITEMS: `/api/v1/public/room-facilities-items/`,
    GET_ROOM_TYPES: `/api/v1/public/room-types/`,
  },
  BANNER: {
    GET_ALL_BANNERS: `/api/v1/public/banner/get/`,
  },
  TERMS_CONDITIONS: {
    GET_TERMS_AND_CONDITIONS: `/api/v1/public/terms-and-conditions/get`,
    GET_PRIVACY_POLICY: `/api/v1/public/privacy-policy/get`
  },
  CONTACT_MESSAGES: {
    GET_CONTACT_MESSAGES: `/api/v1/contact/contact-message/`
  }
};

export default API_ENDPOINTS;
