export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    icon_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Host extends CosmicObject {
  type: 'hosts';
  metadata: {
    full_name?: string;
    bio?: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    email?: string;
    join_date?: string;
    superhost?: boolean;
  };
}

export interface Listing extends CosmicObject {
  type: 'listings';
  metadata: {
    title?: string;
    description?: string;
    location?: string;
    price_per_night?: number;
    bedrooms?: number;
    bathrooms?: number;
    max_guests?: number;
    amenities?: string[];
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    category?: Category;
    host?: Host;
  };
}

export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    guest_name?: string;
    rating?: number;
    comment?: string;
    review_date?: string;
    listing?: Listing;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}