export type User = {
  id: number;
  email: string;
  displayName: string;
  role: "USER" | "ADMIN";
};

export type AuthResponse = {
  token: string;
  user: User;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  authorId: number;
  authorName: string;
  createdAt: string;
  updatedAt: string;
};

