export type Comment = {
  id: string | number;
  avatar: string;
  message: string;
  name: string;
};

export type Publication = {
  id: string | number;
  url: string;
  likes: number;
  comments: Comment[];
  description: string;
  isLiked: boolean;
};

export type User = {
  id: ReturnType<typeof crypto.randomUUID>;
  name?: string;
  email: string;
  password: string;
  noteMessage?: string;
  avatar?: string;
  subscribedUsers?: string[];
  publications?: Publication[];
};
