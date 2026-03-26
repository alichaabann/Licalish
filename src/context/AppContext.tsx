import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { VideoPost, Comment } from '../types';
import { initialVideos, initialComments, businesses } from '../data/mockData';

type AppScreen = 'splash' | 'auth' | 'role-select' | 'shopper-setup' | 'business-setup' | 'app';

interface UserData {
  name: string;
  email: string;
  role?: 'shopper' | 'business';
}

interface AppContextType {
  // Auth & Onboarding
  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  user: UserData | null;
  setUser: (user: UserData | null) => void;

  // App
  videos: VideoPost[];
  comments: Comment[];
  currentPage: string;
  setCurrentPage: (page: string) => void;
  toggleLike: (videoId: string) => void;
  addComment: (videoId: string, text: string) => void;
  addVideo: (video: Omit<VideoPost, 'id' | 'likes' | 'comments' | 'shares' | 'isLiked' | 'createdAt'>) => void;
  getBusinessById: (id: string) => typeof businesses[0] | undefined;
  getCommentsForVideo: (videoId: string) => Comment[];
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [user, setUser] = useState<UserData | null>(null);
  const [videos, setVideos] = useState<VideoPost[]>(initialVideos);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [currentPage, setCurrentPage] = useState('home');

  const toggleLike = useCallback((videoId: string) => {
    setVideos(prev =>
      prev.map(v =>
        v.id === videoId
          ? { ...v, isLiked: !v.isLiked, likes: v.isLiked ? v.likes - 1 : v.likes + 1 }
          : v
      )
    );
  }, []);

  const addComment = useCallback((videoId: string, text: string) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      videoId,
      userId: 'current-user',
      username: 'you',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser',
      text,
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    setComments(prev => [...prev, newComment]);
    setVideos(prev =>
      prev.map(v => (v.id === videoId ? { ...v, comments: v.comments + 1 } : v))
    );
  }, []);

  const addVideo = useCallback(
    (video: Omit<VideoPost, 'id' | 'likes' | 'comments' | 'shares' | 'isLiked' | 'createdAt'>) => {
      const newVideo: VideoPost = {
        ...video,
        id: `v${Date.now()}`,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        createdAt: new Date().toISOString(),
      };
      setVideos(prev => [newVideo, ...prev]);
    },
    []
  );

  const getBusinessById = useCallback((id: string) => businesses.find(b => b.id === id), []);

  const getCommentsForVideo = useCallback(
    (videoId: string) => comments.filter(c => c.videoId === videoId),
    [comments]
  );

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
        user,
        setUser,
        videos,
        comments,
        currentPage,
        setCurrentPage,
        toggleLike,
        addComment,
        addVideo,
        getBusinessById,
        getCommentsForVideo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
