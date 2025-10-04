
export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

export interface Comment {
  id: string;
  text: string;
  author: User;
  createdAt: string;
}

export interface Post {
  id:string;
  content: string;
  author: User;
  createdAt: string;
  likes: string[]; // Array of user IDs who liked it
  comments: Comment[];
  isEvent: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
