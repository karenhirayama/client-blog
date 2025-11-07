export interface Post {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  author_name: string;
}

export interface PostsResponse {
    success: boolean;
    message: string;
    data: Post[];
}

export interface PostResponse {
    success: boolean;
    message: string;
    data: Post;
}