import { BusinessType, ProductUnit } from '@prisma/client';

export interface BusinessFeatures {
  receiving: boolean; // prixod (kirim)
  writeoff: boolean; // spisaniye
  weight: boolean; // kiloli (tarozi)
  barcode: boolean; // shtrix-kod
  expiry: boolean; // yaroqlilik muddati
  sizeColor: boolean; // o'lcham/rang (kiyim)
  production: boolean; // razdelka / ishlab chiqarish (texnologik karta)
  booking: boolean; // band qilish (xizmat/mehmonxona/fitnes)
  warranty: boolean; // kafolat (elektronika/avto)
}

export interface BusinessConfig {
  type: BusinessType;
  label: string;
  units: ProductUnit[];
  features: BusinessFeatures;
  /** Katalog atamasi (mahsulot yoki xizmat) */
  catalogTerm: string;
}

const F = (over: Partial<BusinessFeatures>): BusinessFeatures => ({
  receiving: false,
  writeoff: false,
  weight: false,
  barcode: false,
  expiry: false,
  sizeColor: false,
  production: false,
  booking: false,
  warranty: false,
  ...over,
});

const RETAIL: BusinessFeatures = F({ receiving: true, writeoff: true, barcode: true });
const SERVICE_F: BusinessFeatures = F({ booking: true });

/** Biznes turiga qarab mavjud birliklar va funksiyalarni qaytaradi. */
export function getBusinessConfig(type: BusinessType): BusinessConfig {
  switch (type) {
    case BusinessType.GROCERY:
      return {
        type,
        label: 'Oziq-ovqat do\'koni',
        units: [ProductUnit.PIECE, ProductUnit.KG, ProductUnit.GRAM, ProductUnit.PACK, ProductUnit.LITER],
        features: F({ receiving: true, writeoff: true, weight: true, barcode: true, expiry: true }),
        catalogTerm: 'Mahsulot',
      };
    case BusinessType.BAKERY:
      return {
        type,
        label: 'Novvoyxona / Qandolat',
        units: [ProductUnit.PIECE, ProductUnit.KG, ProductUnit.GRAM, ProductUnit.PACK],
        features: F({ receiving: true, writeoff: true, weight: true, expiry: true, production: true }),
        catalogTerm: 'Mahsulot',
      };
    case BusinessType.CAFE_RESTAURANT:
      return {
        type,
        label: 'Kafe / Restoran',
        units: [ProductUnit.PORTION, ProductUnit.PIECE, ProductUnit.KG, ProductUnit.LITER],
        features: F({ receiving: true, writeoff: true, weight: true, expiry: true, production: true, booking: true }),
        catalogTerm: 'Taom',
      };
    case BusinessType.CLOTHING:
      return {
        type,
        label: 'Kiyim-kechak do\'koni',
        units: [ProductUnit.PIECE],
        features: F({ receiving: true, writeoff: true, barcode: true, sizeColor: true }),
        catalogTerm: 'Mahsulot',
      };
    case BusinessType.PHARMACY:
      return {
        type,
        label: 'Dorixona',
        units: [ProductUnit.PIECE, ProductUnit.PACK],
        features: F({ receiving: true, writeoff: true, barcode: true, expiry: true }),
        catalogTerm: 'Dori',
      };
    case BusinessType.ELECTRONICS:
      return {
        type,
        label: 'Elektronika / Texnika',
        units: [ProductUnit.PIECE],
        features: F({ ...RETAIL, warranty: true }),
        catalogTerm: 'Mahsulot',
      };
    case BusinessType.AUTO:
      return {
        type,
        label: 'Avto ehtiyot qism / xizmat',
        units: [ProductUnit.PIECE, ProductUnit.LITER],
        features: F({ ...RETAIL, warranty: true, booking: true }),
        catalogTerm: 'Mahsulot / Xizmat',
      };
    case BusinessType.BEAUTY:
      return {
        type,
        label: 'Go\'zallik / Salon',
        units: [ProductUnit.PIECE, ProductUnit.PORTION],
        features: F({ booking: true, writeoff: true }),
        catalogTerm: 'Xizmat',
      };
    case BusinessType.FITNESS:
      return {
        type,
        label: 'Fitnes / Sport',
        units: [ProductUnit.PIECE, ProductUnit.PORTION],
        features: SERVICE_F,
        catalogTerm: 'Abonement / Xizmat',
      };
    case BusinessType.HOTEL:
      return {
        type,
        label: 'Mehmonxona',
        units: [ProductUnit.PIECE],
        features: F({ booking: true }),
        catalogTerm: 'Xona / Xizmat',
      };
    case BusinessType.EDUCATION:
      return {
        type,
        label: 'Ta\'lim / Kurs',
        units: [ProductUnit.PIECE],
        features: F({ booking: true }),
        catalogTerm: 'Kurs',
      };
    case BusinessType.ENTERTAINMENT:
      return {
        type,
        label: 'Ko\'ngilochar',
        units: [ProductUnit.PIECE],
        features: F({ booking: true }),
        catalogTerm: 'Xizmat / Chipta',
      };
    case BusinessType.SERVICE:
      return {
        type,
        label: 'Xizmat',
        units: [ProductUnit.PIECE, ProductUnit.PORTION],
        features: SERVICE_F,
        catalogTerm: 'Xizmat',
      };
    default:
      return {
        type: BusinessType.GENERAL,
        label: 'Universal',
        units: [ProductUnit.PIECE, ProductUnit.KG, ProductUnit.PACK, ProductUnit.LITER, ProductUnit.PORTION],
        features: F({ receiving: true, writeoff: true, weight: true, barcode: true }),
        catalogTerm: 'Mahsulot / Xizmat',
      };
  }
}

