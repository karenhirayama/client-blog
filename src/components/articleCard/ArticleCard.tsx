import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import type { Post } from "../../service/blog/types";
import { convertToLocalDateStringEnUS } from "../../helpers/dateTimeOptions";

interface ArticleCardProps {
  post?: Post;
}

const ArticleCard = ({ post }: ArticleCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (post?.id) {
      navigate(`/post/${post.id}`);
    }
  };

  // Early return if no post data
  if (!post) {
    return (
      <div className="max-w-lg border border-gray-300 bg-stone-50 rounded-lg p-4 flex flex-col items-start gap-6 shadow-lg animate-pulse">
        <div className="flex flex-col items-start gap-2 w-full">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
        <div className="h-5 bg-gray-200 rounded w-1/3"></div>
      </div>
    );
  }

  return (
    <div 
      onClick={handleClick} 
      className="max-w-lg border border-gray-300 bg-stone-50 rounded-lg p-4 flex flex-col items-start gap-6 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    >
      <div className="flex flex-col items-start gap-2">
        <span className="text-xs text-zinc-600">
          {post.created_at
            ? convertToLocalDateStringEnUS(post.created_at)
            : "-"}
        </span>
        <h5 className="font-semibold text-lg">{post.title}</h5>
        <span className="text-gray-700 line-clamp-3">{post.content}</span>
      </div>
      <button className="flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-sky-300 rounded">
        <span className="text-sm font-semibold text-sky-600">Read More</span>
        <ArrowForwardIcon className="text-sky-600" style={{ fontSize: 16 }} />
      </button>
    </div>
  );
};

export default ArticleCard;