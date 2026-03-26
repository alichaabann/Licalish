export interface Business {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  location: string;
  distance: string;
  verified: boolean;
  category: BusinessCategory;
  rating: number;
  reviewCount: number;
}

export type BusinessCategory =
  | 'food'
  | 'fitness'
  | 'beauty'
  | 'retail'
  | 'services'
  | 'events'
  | 'health';

export interface VideoPost {
  id: string;
  businessId: string;
  videoUrl: string;
  thumbnailUrl?: string;
  caption: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  createdAt: string;
  deal?: DealInfo;
  cta?: CallToAction;
}

export interface DealInfo {
  type: 'discount' | 'offer' | 'event' | 'new';
  label: string;
  expiresAt?: string;
}

export interface CallToAction {
  label: string;
  type: 'visit' | 'book' | 'order' | 'call' | 'directions';
}

export interface Comment {
  id: string;
  videoId: string;
  userId: string;
  username: string;
  avatarUrl: string;
  text: string;
  likes: number;
  createdAt: string;
}
