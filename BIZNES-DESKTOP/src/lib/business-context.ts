import { getBusinessConfigClient, type BusinessConfig, type BusinessTypeCode } from "./inventory";

/**
 * Demo (mock) rejimda joriy biznes turi.
 * Real rejimda bu backend `/inventory/config` dan keladi.
 *
 * Hozir: GROCERY (oziq-ovqat do'koni / Market) — sof market konfiguratsiyasi.
 */
export const DEMO_BUSINESS_TYPE: BusinessTypeCode = "GROCERY";

export const DEMO_BUSINESS = {
  type: DEMO_BUSINESS_TYPE,
  name: "Oila Market",
  categoryLabel: "Oziq-ovqat do'koni",
  plan: "Pro",
  address: "Toshkent sh., Chilonzor 9-kvartal",
};

export const demoConfig: BusinessConfig = getBusinessConfigClient(DEMO_BUSINESS_TYPE);
