export interface Perfume {
  id: string;
  name: string;
  arabicName: string;
  tagline: string;
  category: "men" | "women" | "unisex" | "oriental" | "niche";
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  volume: string;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  longevity: string;
  sillage: string;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  city: string;
  rating: number; // e.g. 5
  ratingText: string; // e.g. "5/5"
  date: string;
  comment: string;
  perfumePurchased: string;
  perfumeEnName: string;
  perfumePrice: string; // e.g. "LE 150.00 – LE 1,350.00"
  perfumeImage: string;
  perfumeId: string;
  verified: boolean;
}
