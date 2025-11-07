import { useQuery } from "@tanstack/react-query";
import { blogApi } from "../service/blog/blogApi";

export const usePost = (postId: string) => {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: () => blogApi.getPost(postId),
    enabled: !!postId,
  });
}