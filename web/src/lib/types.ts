export type Floor = { id: number; level: number; name_uz: string };
export type Category = { id: number; slug: string; name_uz: string; icon: string | null; sort: number };

export type Store = {
  id: string;
  slug: string;
  name: string;
  category_id: number;
  floor_id: number;
  unit_code: string;
  short_description_uz: string | null;
  description_uz: string | null;
  product_types: string[];
  origin: string | null;
  aliases: string[];
  logo_url: string | null;
  photos: string[];
  phone: string | null;
  telegram: string | null;
  instagram: string | null;
  hours: string | null;
  is_temporarily_closed: boolean;
  is_featured?: boolean; // set by the database from the tenant's tier (migration 0004)
};

export type Settings = {
  mall_name: string;
  tagline_uz: string | null;
  address_uz: string;
  hours_uz: string;
  phone: string | null;
  telegram: string | null;
  instagram: string | null;
  map_url: string | null;
};

/** A store joined with its category and floor, ready to render or search. */
export type CatalogStore = Store & { category: Category; floor: Floor };
