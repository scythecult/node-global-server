export type Comment = {
  id: number;
  avatar: string;
  message: string;
  name: string;
};

export type Picture = {
  id: number;
  url: string;
  likes: number;
  comments: Comment[];
  description: string;
};
