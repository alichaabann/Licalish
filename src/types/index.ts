export interface Business {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  location: string;
  verified: boolean;
}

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
