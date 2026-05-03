export interface VendorCardProps {
  id: string;
  name: string;
  rating: number;
  ratingCount: string;
  deliveryFee: number;
  deliveryTime: string;
  bannerUrl: string;
  categories: string[];
  isSuperVendor?: boolean;
  offers?: string[];
  priceRange?: string;
  logoUrl?: string; // Optional for cards but present in data
  type?: string; 
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export interface User {
  uid: string;
  name?: string;
  email: string;
  photoURL?: string;
}
