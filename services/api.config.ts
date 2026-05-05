import { API_BASE_URL } from "./api.endpoint";

if (!API_BASE_URL) {
  throw new Error(
    "NEXT_PUBLIC_SERVER_URL environment variable is not defined"
  );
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
    CURRENT_ORGANIZATION:`${API_BASE_URL}/api/v1/customer/client/get-current-organization/`,
    CURRENT_USER_INFO: `${API_BASE_URL}/api/v1/user/auth/my-profile/`,
    CREATE_UNION: `${API_BASE_URL}/user/create-union/`,
  },
  TEMPLATES:{
    ABOUT_US: `/api/v1/public/aboutus/get/`,
  }
};
//   UNIONS: {
//     UNION_DASHBOARD: `${API_BASE_URL}/union/union/dashboard/`,
//     BASE: `${API_BASE_URL}/unions/`,
//     CREATE: `${API_BASE_URL}/user/create-union/`,
//     PERSON_UNION_AUTO: `${API_BASE_URL}/union/union/person-union-auto/`,
//     YEARS: {
//       BASE: `${API_BASE_URL}/union/year/`,
//       BY_ID: (id: number | string) => `${API_BASE_URL}/union/year/${encodeURIComponent(String(id))}/`,
//       BY_UNION: (id: number | string) => `${API_BASE_URL}/union/year/${encodeURIComponent(String(id))}/year-from-union/`,
//     },
//   },
//   NEWS: {
//     BASE: `${API_BASE_URL}/news/`,
//     CREATE: `${API_BASE_URL}/news/`,
//     GET_ALL: `${API_BASE_URL}/news/`,

//     BY_SLUG: (slug: string) => `${API_BASE_URL}/news/${encodeURIComponent(slug)}/slug/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/news/${encodeURIComponent(String(id))}/`,


//     EDIT: (slug: string) => `${API_BASE_URL}/news/${encodeURIComponent(slug)}/`,
//     DELETE: (slug: string) => `${API_BASE_URL}/news/${encodeURIComponent(slug)}/`,
//   },
//   NOTICES: {
//     BASE: `${API_BASE_URL}/general-notices/`,
//     CREATE: `${API_BASE_URL}/general-notices/`,
//     GET_ALL: `${API_BASE_URL}/general-notices/`,
//     BY_SLUG: (slug: string) => `${API_BASE_URL}/general-notices/${encodeURIComponent(slug)}/slug/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/general-notices/${encodeURIComponent(String(id))}/`,
//     EDIT: (slug: string) => `${API_BASE_URL}/general-notices/${encodeURIComponent(slug)}/`,
//     DELETE: (slug: string) => `${API_BASE_URL}/general-notices/${encodeURIComponent(slug)}/`,
//   },
//   MEETING_NOTICES: {
//     BASE: `${API_BASE_URL}/meeting-notices/`,
//     CREATE: `${API_BASE_URL}/meeting-notices/`,
//     GET_ALL: `${API_BASE_URL}/meeting-notices/`,
//     BY_SLUG: (slug: string) => `${API_BASE_URL}/meeting-notices/${encodeURIComponent(slug)}/slug/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/meeting-notices/${encodeURIComponent(String(id))}/`,
//     EDIT: (slug: string) => `${API_BASE_URL}/meeting-notices/${encodeURIComponent(slug)}/`,
//     DELETE: (slug: string) => `${API_BASE_URL}/meeting-notices/${encodeURIComponent(slug)}/`,
//   },
//   STORIES: {

//     BASE: `${API_BASE_URL}/stories/`,
//     CREATE: `${API_BASE_URL}/stories/`,
//     GET_ALL: `${API_BASE_URL}/stories/`,

//     BY_SLUG: (slug: string) => `${API_BASE_URL}/stories/${encodeURIComponent(slug)}/slug/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/stories/${encodeURIComponent(String(id))}/`,

//     EDIT: (slug: string) => `${API_BASE_URL}/stories/${encodeURIComponent(slug)}/`,
//     DELETE: (slug: string) => `${API_BASE_URL}/stories/${encodeURIComponent(slug)}/`,
//   },
//   EVENTS: {
//     BASE: `${API_BASE_URL}/events/`,
//     CREATE: `${API_BASE_URL}/events/`,
//     GET_ALL: `${API_BASE_URL}/events/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/events/${encodeURIComponent(String(id))}/`,
//     BY_SLUG: (slug: string) => `${API_BASE_URL}/events/${encodeURIComponent(slug)}/slug/`,
//     EDIT: (slug: string) => `${API_BASE_URL}/events/${encodeURIComponent(slug)}/`,
//     DELETE: (slug: string) => `${API_BASE_URL}/events/${encodeURIComponent(slug)}/`,
//   },
//   TESTIMONIALS: {
//     BASE: `${API_BASE_URL}/testimonial/`,
//     CREATE: `${API_BASE_URL}/testimonial/`,
//     GET_ALL: `${API_BASE_URL}/testimonial/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/testimonial/${encodeURIComponent(String(id))}/`,
//     EDIT: (id: number | string) => `${API_BASE_URL}/testimonial/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/testimonial/${encodeURIComponent(String(id))}/`,
//   },
//   NOTIFICATIONS: {
//     BASE: `${API_BASE_URL}/notifications/`,
//     CREATE: `${API_BASE_URL}/notifications/`,
//     GET_ALL: `${API_BASE_URL}/notifications/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/notifications/${encodeURIComponent(String(id))}/`,
//     EDIT: (id: number | string) => `${API_BASE_URL}/notifications/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/notifications/${encodeURIComponent(String(id))}/`,
//   },
//   FAQS: {
//     BASE: `${API_BASE_URL}/faqs/`,
//     CREATE: `${API_BASE_URL}/faqs/`,
//     GET_ALL: `${API_BASE_URL}/faqs/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/faqs/${encodeURIComponent(String(id))}/`,
//     EDIT: (id: number | string) => `${API_BASE_URL}/faqs/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/faqs/${encodeURIComponent(String(id))}/`,
//   },
//   TEAMS: {
//     BASE: `${API_BASE_URL}/teams/`,
//     CREATE: `${API_BASE_URL}/teams/`,
//     GET_ALL: `${API_BASE_URL}/teams/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/teams/${encodeURIComponent(String(id))}/`,
//     EDIT: (id: number | string) => `${API_BASE_URL}/teams/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/teams/${encodeURIComponent(String(id))}/`,
//   },
//   HISTORY: {
//     BASE: `${API_BASE_URL}/history/`,
//     CREATE: `${API_BASE_URL}/history/`,
//     GET_ALL: `${API_BASE_URL}/history/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/history/${encodeURIComponent(String(id))}/`,
//     EDIT: (id: number | string) => `${API_BASE_URL}/history/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/history/${encodeURIComponent(String(id))}/`,
//   },
//   YEAR_TEAM: {
//     BASE: `${API_BASE_URL}/year-team/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/year-team/${encodeURIComponent(String(id))}/`,
//   },
//   GALLERY: {
//     BASE: `${API_BASE_URL}/gallery-images/`,
//     CREATE: `${API_BASE_URL}/gallery-images/`,
//     GET_ALL: `${API_BASE_URL}/gallery-images/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/gallery-images/${encodeURIComponent(String(id))}/`,
//     BY_CATEGORY_ID: (id: number | string) => `${API_BASE_URL}/gallery-images/${encodeURIComponent(String(id))}/from-category-id/`,
//     BY_CATEGORY_SLUG: (slug: string) => `${API_BASE_URL}/gallery-images/${encodeURIComponent(slug)}/from-category-slug/`,
//     EDIT: (id: number | string) => `${API_BASE_URL}/gallery-images/${encodeURIComponent(String(id))}/`,
//     DELETE: `${API_BASE_URL}/gallery-images/delete-imgs/`,
//   },
//   CONTACTS: {
//     GET_ALL: `${API_BASE_URL}/contacts/`,
//   },
//   SETTINGS: {
//     PROFILE: {
//       GET_ALL: `${API_BASE_URL}/profile/`,
//       BY_ID: (id: number | string) => `${API_BASE_URL}/profile/${encodeURIComponent(String(id))}/`,
//       UPDATE: (id: number | string) => `${API_BASE_URL}/profile/${encodeURIComponent(String(id))}/`,
//       DELETE: (id: number | string) => `${API_BASE_URL}/profile/${encodeURIComponent(String(id))}/`,
//     },
//     TERMS: {
//       CREATE: `${API_BASE_URL}/terms/`,
//       GET_ALL: `${API_BASE_URL}/terms/`,
//       BY_ID: (id: number | string) => `${API_BASE_URL}/terms/${encodeURIComponent(String(id))}/`,
//       UPDATE: (id: number | string) => `${API_BASE_URL}/terms/${encodeURIComponent(String(id))}/`,
//       DELETE: (id: number | string) => `${API_BASE_URL}/terms/${encodeURIComponent(String(id))}/`,
//     },
//     PRIVACY: {
//       CREATE: `${API_BASE_URL}/privacy/`,
//       GET_ALL: `${API_BASE_URL}/privacy/`,
//       BY_ID: (id: number | string) => `${API_BASE_URL}/privacy/${encodeURIComponent(String(id))}/`,
//       UPDATE: (id: number | string) => `${API_BASE_URL}/privacy/${encodeURIComponent(String(id))}/`,
//       DELETE: (id: number | string) => `${API_BASE_URL}/privacy/${encodeURIComponent(String(id))}/`,
//     },
//   },
//   NEWS_CATEGORY: {
//     CREATE: `${API_BASE_URL}/news-category/`,
//     GET_ALL: `${API_BASE_URL}/news-category/`,
//     ACTIVE: `${API_BASE_URL}/news-category/active-categories`,
//     BY_SLUG: (slug: string) => `${API_BASE_URL}/news-category/${encodeURIComponent(slug)}/slug/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/news-category/${encodeURIComponent(String(id))}/`,
//     UPDATE: (id: number | string) => `${API_BASE_URL}/news-category/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/news-category/${encodeURIComponent(String(id))}/`,
//   },
//   GALLERY_CATEGORY: {
//     CREATE: `${API_BASE_URL}/gallery-category/`,
//     GET_ALL: `${API_BASE_URL}/gallery-category/`,
//     ACTIVE: `${API_BASE_URL}/gallery-category/active-categories`,
//     BY_SLUG: (slug: string) => `${API_BASE_URL}/gallery-category/${encodeURIComponent(slug)}/slug/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/gallery-category/${encodeURIComponent(String(id))}/`,
//     UPDATE: (id: number | string) => `${API_BASE_URL}/gallery-category/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/gallery-category/${encodeURIComponent(String(id))}/`,
//   },
//   COMMON: {
//     NEWS: {
//       GET_ALL: `${API_BASE_URL}/common/news/`,
//       BY_SLUG: (slug: string) => `${API_BASE_URL}/common/news/${encodeURIComponent(slug)}/slug/`,
//     },
//     STORIES: {
//       GET_ALL: `${API_BASE_URL}/common/stories/`,
//       BY_SLUG: (slug: string) => `${API_BASE_URL}/common/stories/${encodeURIComponent(slug)}/slug/`,
//     },
//     EVENTS: {
//       GET_ALL: `${API_BASE_URL}/common/events/`,
//       BY_SLUG: (slug: string) => `${API_BASE_URL}/common/events/${encodeURIComponent(slug)}/slug/`,
//     },
//     TESTIMONIAL: {
//       GET_ALL: `${API_BASE_URL}/common/testemonials/`,
//     },
//     FAQS: {
//       GET_ALL: `${API_BASE_URL}/common/faqs/`,
//     },
//     TEAMS: {
//       GET_ALL: `${API_BASE_URL}/common/teams/`,
//       ALL_TEAMS_YEAR: `${API_BASE_URL}/common/teams/all-teams-year/`,
//     },
//     VISITS: `${API_BASE_URL}/common/visits/`,

//   },
//   ANALYTICS: {
//     VISITS: `${API_BASE_URL}/analytics/visits/`,
//     USER_COUNTS: `${API_BASE_URL}/analytics/user-counts/counts/`,
//     USER_ANALYTICS: `${API_BASE_URL}/analytics/user-counts/user-analytics/`,
//     GRAPH: `${API_BASE_URL}/analytics/graph-analytics/`,
//   },
//   USERS: {
//     BASE: `${API_BASE_URL}/user/`,
//     GET_ALL: `${API_BASE_URL}/user/`,
//     BY_ID: (id: number | string) => `${API_BASE_URL}/user/${encodeURIComponent(String(id))}/`,
//     UPDATE: (id: number | string) => `${API_BASE_URL}/user/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) => `${API_BASE_URL}/user/${encodeURIComponent(String(id))}/`,
//   },
//   PROGRESS: {
//     BASE: `${API_BASE_URL}/progress/`,
//     CREATE: `${API_BASE_URL}/progress/`,
//     GET_ALL: `${API_BASE_URL}/progress/`,
//     BY_ID: (id: number | string) =>
//       `${API_BASE_URL}/progress/${encodeURIComponent(String(id))}/`,
//     UPDATE: (id: number | string) =>
//       `${API_BASE_URL}/progress/${encodeURIComponent(String(id))}/`,
//     DELETE: (id: number | string) =>
//       `${API_BASE_URL}/progress/${encodeURIComponent(String(id))}/`,
//   },
// };

export default API_ENDPOINTS;
