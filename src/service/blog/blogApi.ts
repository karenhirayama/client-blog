import { apiService } from "../api";

import type { PostResponse, PostsResponse } from "./types";

export const blogApi = {
    getPosts: async () => {
        const respose = await apiService.get<PostsResponse>('/api/posts');
        return respose;
    },

    getPost: async (postId: string) => {
        const response = await apiService.get<PostResponse>(`/api/posts/${postId}`);
        return response;
    }
}