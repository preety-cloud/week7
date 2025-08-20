export interface User {
  id: string;
  name: string;
  houseNumber: string;
  createdAt: Date;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  houseNumber: string;
  content: string;
  timestamp: Date;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  houseNumber: string;
  content: string;
  timestamp: Date;
}