export type UUID = string;

export type Profile = {
  id: UUID;
  created_at?: string;
  locale?: string; // e.g. "ms-MY"
  halal_default?: boolean;
};

export type PantryItem = {
  id: UUID;
  profile_id: UUID;
  name: string;
  qty?: string; // "1kg", "2 pcs"
  expiry_date?: string; // ISO
  created_at?: string;
};

export type GroceryItem = {
  id: UUID;
  profile_id: UUID;
  name: string;
  qty?: string;
  est_price_rm?: number;
  bought?: boolean;
  created_at?: string;
};

export type MealPlanDay = {
  id: UUID;
  profile_id: UUID;
  date: string; // "YYYY-MM-DD"
  breakfast?: string;
  lunch?: string;
  dinner?: string;
  created_at?: string;
};

export type Recipe = {
  id: UUID;
  title: string;
  description?: string;
  kcal_est?: number;
  halal?: boolean;
};
