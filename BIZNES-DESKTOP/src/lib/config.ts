/** Dashboard konfiguratsiyasi (env orqali). */
export const config = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000/api",
  // true -> demo (mock); false -> haqiqiy backend API
  useMock: (process.env.NEXT_PUBLIC_USE_MOCK ?? "true") !== "false",
};

export const TOKEN_KEY = "onepass_biz_token";
