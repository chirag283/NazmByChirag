export type Category = 
  | "Poetry"
  | "Nazm"
  | "Shayari"
  | "Quotes"
  | "Stories"
  | "Novels"
  | "Blogs"
  | "Articles"
  | "Technology"
  | "Motivation"
  | "Love"
  | "Life"
  | "Philosophy"
  | "Personal Journal"
  | "Kavita"
  | "Inspirational"
  | "Art";

export interface PageContent {
  pageNumber: number;
  chapterTitle?: string;
  text: string;
  imageUrl?: string;
  audioUrl?: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  authorId: string;
  coverImage: string;
  category: Category;
  description: string;
  publishedDate: string;
  rating: number;
  reviewsCount: number;
  pages: PageContent[];
  language: "Hindi" | "English" | "Urdu" | "Hinglish";
  isPaid?: boolean;
  price?: number; // in INR / USD
  readingTimeMinutes: number;
  tags: string[];
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  author: string;
  authorAvatar: string;
  authorBio?: string;
  publishedDate: string;
  category: Category;
  coverImage: string;
  readTime: string;
  likes: number;
  commentsCount: number;
  tags: string[];
  featured?: boolean;
}

export interface PoetryPiece {
  id: string;
  title: string;
  body: string[]; // lines or couplets
  poet: string;
  category: "Nazm" | "Shayari" | "Ghazal" | "Couplets" | "Free Verse";
  language: "Hindi" | "Urdu" | "English" | "Hinglish";
  publishedDate: string;
  likes: number;
  shares: number;
  backgroundGradient?: string;
  audioUrl?: string;
  tags: string[];
}

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  createdAt: string;
  likes: number;
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  email: string;
  bio: string;
  avatar: string;
  role: "reader" | "writer" | "admin";
  followers: number;
  following: number;
  publishedBooks: string[];
  publishedBlogs: string[];
  publishedPoetry: string[];
  savedBooks: string[];
  readingHistory: { bookId: string; lastPage: number; timestamp: string }[];
  bookmarks: { bookId: string; pageNumber: number; note?: string }[];
  monetized?: boolean;
}

export interface CreatorApplication {
  id: string;
  applicantName: string;
  email: string;
  sampleWorkUrl?: string;
  bio: string;
  status: "pending" | "approved" | "rejected";
  appliedAt: string;
  payoutMethod: "Razorpay" | "Stripe" | "UPI";
  payoutDetail: string;
  estimatedEarnings: number;
}
