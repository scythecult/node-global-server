export type Comment = {
  id: string | number;
  avatarUrl: string;
  message: string;
  username: string;
};

export type Publication = {
  id: string | number;
  url: string;
  likes: number;
  comments: Comment[];
  description: string;
  isLiked: boolean;
};

export type Auditory = 'subscribed' | 'friends';

export type Note = {
  message: string;
  auditory: Auditory;
};

export type User = {
  id: ReturnType<typeof crypto.randomUUID>;
  avatarUrl: string;
  email: string;
  password: string;
  username: string;
  fullname: string;
  birthdate: string;
  note?: Note;
  subscribedUsers?: string[];
  publications?: Publication[];
};

export type CreateUserPayload = Omit<User, 'id'>;

export type JwtUserPlayload = {
  id: string;
};
