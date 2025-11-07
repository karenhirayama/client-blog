import { useParams } from "react-router-dom";

import { usePost } from "../hooks/usePost";

import { convertToLocalDateStringEnUS } from "../helpers/dateTimeOptions";

const Post = () => {
  const { postId } = useParams();

  const { data: post, isLoading } = usePost(postId ?? "");

  if (isLoading) return <div>Loading...</div>;
  return (
    <div className="max-w-7xl mx-auto px-10 py-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">{post?.data?.title}</h1>
          <span className="text-sm text-zinc-400">
            {post?.data.created_at
              ? convertToLocalDateStringEnUS(post.data.created_at)
              : "-"}
          </span>
        </div>
        <p>{post?.data?.content}</p>
      </div>
    </div>
  );
};

export default Post;
