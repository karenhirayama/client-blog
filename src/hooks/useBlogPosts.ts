import { useQuery } from "@tanstack/react-query";
import { blogApi } from "../service/blog/blogApi";

export const useBlogPosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: blogApi.getPosts,
  });
};