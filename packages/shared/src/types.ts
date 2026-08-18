export type CarStatus = 'available' | 'reserved' | 'sold';

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  transmission: string;
  color: string;
  description: string;
  image_url: string;
  status: CarStatus;
  created_at: string;
}

export type CarInput = Omit<Car, 'id' | 'created_at'>;

export interface Brand {
  id: number;
  name: string;
  tagline: string;
  primary_color: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
}

export type BrandInput = Partial<Omit<Brand, 'id'>>;

export type CarSort = 'newest' | 'price_asc' | 'price_desc' | 'year_desc' | 'mileage_asc';

export interface CarFilters {
  search?: string;
  make?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: CarStatus | 'all';
  sort?: CarSort;
}

export interface ApiErrorBody {
  error: string;
}
