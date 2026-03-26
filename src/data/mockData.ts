import type { Business, VideoPost, Comment } from '../types';

export const businesses: Business[] = [
  {
    id: 'b1',
    name: 'Main Street Cafe',
    handle: '@mainstreetcafe',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=MSC&backgroundColor=f47373',
    location: 'Downtown Portland',
    verified: true,
  },
  {
    id: 'b2',
    name: 'Golden Bakery',
    handle: '@goldenbakery',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=GB&backgroundColor=f4d03f',
    location: 'Pearl District',
    verified: true,
  },
  {
    id: 'b3',
    name: 'FitZone Gym',
    handle: '@fitzonegym',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=FZ&backgroundColor=5dade2',
    location: 'Eastside',
    verified: false,
  },
  {
    id: 'b4',
    name: 'Glow Salon',
    handle: '@glowsalon',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=GS&backgroundColor=af7ac5',
    location: 'Hawthorne',
    verified: true,
  },
  {
    id: 'b5',
    name: 'Book Nook',
    handle: '@booknookpdx',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=BN&backgroundColor=45b39d',
    location: 'Alberta Arts',
    verified: false,
  },
  {
    id: 'b6',
    name: 'Pizza Palace',
    handle: '@pizzapalace',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=PP&backgroundColor=e74c3c',
    location: 'Division Street',
    verified: true,
  },
];

export const initialVideos: VideoPost[] = [
  {
    id: 'v1',
    businessId: 'b1',
    videoUrl: '',
    caption: 'Start your morning right with our new lavender latte! ☕',
    tags: ['#coffee', '#localcafe', '#morningvibes', '#portland'],
    likes: 1243,
    comments: 89,
    shares: 34,
    isLiked: false,
    createdAt: '2024-03-15T10:30:00Z',
  },
  {
    id: 'v2',
    businessId: 'b2',
    videoUrl: '',
    caption: 'Fresh croissants out the oven! Come grab them before they are gone 🥐',
    tags: ['#bakery', '#freshbaked', '#croissants', '#localfood'],
    likes: 2891,
    comments: 156,
    shares: 78,
    isLiked: false,
    createdAt: '2024-03-14T08:00:00Z',
  },
  {
    id: 'v3',
    businessId: 'b3',
    videoUrl: '',
    caption: 'New year, new you! Join our 30-day challenge starting Monday 💪',
    tags: ['#fitness', '#gym', '#30daychallenge', '#getfit'],
    likes: 4521,
    comments: 234,
    shares: 189,
    isLiked: false,
    createdAt: '2024-03-13T16:00:00Z',
  },
  {
    id: 'v4',
    businessId: 'b4',
    videoUrl: '',
    caption: 'Transform your look! Book a consultation today and get 20% off ✨',
    tags: ['#salon', '#beauty', '#hairtransformation', '#deal'],
    likes: 3102,
    comments: 198,
    shares: 95,
    isLiked: false,
    createdAt: '2024-03-12T14:30:00Z',
  },
  {
    id: 'v5',
    businessId: 'b5',
    videoUrl: '',
    caption: 'Cozy reading corner just got cozier! New arrivals this week 📚',
    tags: ['#books', '#bookstore', '#reading', '#cozy'],
    likes: 876,
    comments: 45,
    shares: 23,
    isLiked: false,
    createdAt: '2024-03-11T11:00:00Z',
  },
  {
    id: 'v6',
    businessId: 'b6',
    videoUrl: '',
    caption: 'Our secret recipe pizza is BACK for a limited time only! 🍕',
    tags: ['#pizza', '#limitedtime', '#foodie', '#localfood'],
    likes: 5678,
    comments: 312,
    shares: 245,
    isLiked: false,
    createdAt: '2024-03-10T18:00:00Z',
  },
];

export const initialComments: Comment[] = [
  // Comments for video v1
  { id: 'c1', videoId: 'v1', userId: 'u1', username: 'sarah_pdx', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', text: 'This looks amazing! Definitely stopping by tomorrow', likes: 12, createdAt: '2024-03-15T11:00:00Z' },
  { id: 'c2', videoId: 'v1', userId: 'u2', username: 'coffeelover99', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=coffee', text: 'Best cafe in Portland hands down', likes: 8, createdAt: '2024-03-15T11:30:00Z' },
  { id: 'c3', videoId: 'v1', userId: 'u3', username: 'foodie_mike', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike', text: 'Lavender latte? Say less! 😍', likes: 15, createdAt: '2024-03-15T12:00:00Z' },
  // Comments for video v2
  { id: 'c4', videoId: 'v2', userId: 'u4', username: 'baker_fan', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=baker', text: 'I can almost smell them through the screen!', likes: 23, createdAt: '2024-03-14T09:00:00Z' },
  { id: 'c5', videoId: 'v2', userId: 'u1', username: 'sarah_pdx', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', text: 'Do you do gluten-free options?', likes: 5, createdAt: '2024-03-14T09:30:00Z' },
  // Comments for video v3
  { id: 'c6', videoId: 'v3', userId: 'u5', username: 'gym_rat_pdx', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gymrat', text: 'Signed up! Lets gooo 🔥', likes: 18, createdAt: '2024-03-13T17:00:00Z' },
  { id: 'c7', videoId: 'v3', userId: 'u6', username: 'wellness_jane', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane', text: 'What are the class times?', likes: 3, createdAt: '2024-03-13T17:30:00Z' },
  // Comments for video v4
  { id: 'c8', videoId: 'v4', userId: 'u7', username: 'style_queen', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=queen', text: 'OMG booking right now!!', likes: 9, createdAt: '2024-03-12T15:00:00Z' },
  // Comments for video v5
  { id: 'c9', videoId: 'v5', userId: 'u8', username: 'bookworm_pdx', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bookworm', text: 'My happy place 📖', likes: 7, createdAt: '2024-03-11T12:00:00Z' },
  // Comments for video v6
  { id: 'c10', videoId: 'v6', userId: 'u9', username: 'pizza_addict', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pizza', text: 'FINALLY! Been waiting for this!!', likes: 31, createdAt: '2024-03-10T19:00:00Z' },
  { id: 'c11', videoId: 'v6', userId: 'u10', username: 'localfoodie', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=foodie', text: 'How long is it available?', likes: 14, createdAt: '2024-03-10T19:30:00Z' },
];

// Color gradients to use as video placeholders
export const videoGradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
];
