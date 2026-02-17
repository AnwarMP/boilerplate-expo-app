export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type ApiError = {
  message: string;
  status?: number;
};
