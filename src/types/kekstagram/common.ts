export type Comment = {
  id: ReturnType<typeof crypto.randomUUID>;
  avatar: string;
  message: string;
  name: string;
};

export type Publication = {
  id: number;
  url: string;
  likes: number;
  comments: Comment[];
  description: string;
  isLiked: boolean;
};
