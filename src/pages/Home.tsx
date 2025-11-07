import GitHub from "@mui/icons-material/GitHub";
import LinkedIn from "@mui/icons-material/LinkedIn";

import ArticleCard from "../components/articleCard";

import profileImage from "../assets/karenhirayama.jpeg";

import { useBlogPosts } from "../hooks/useBlogPosts";

const Home = () => {
  const { data: posts, isLoading, error } = useBlogPosts();

  return (
    <div>
      <section className="bg-stone-100">
        <div className="max-w-7xl mx-auto px-10 py-10 flex flex-col md:flex-row items-center justify-between">
          <div className="flex flex-col gap-4 items-center md:items-start">
            <div className="flex flex-col gap-1 md:gap-2 items-center md:items-start">
              <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
                Karen Hirayama
              </h1>
              <span className="text-lg text-gray-600 md:text-xl">
                Software Developer and passionate to travel.
              </span>
            </div>
            <div className="flex gap-2">
              <a
                href="https://github.com/karenhirayama"
                aria-label="GitHub Profile Karen Hirayama"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHub className="cursor-pointer text-gray-500 hover:text-gray-700" />
              </a>
              <a
                href="https://www.linkedin.com/in/karenhirayama/"
                aria-label="LinkedIn Profile Karen Hirayama"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedIn className="cursor-pointer text-gray-500 hover:text-gray-700" />
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src={profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-10 py-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Recent writing</h2>
            {posts?.data && posts?.data?.length > 3 ? (
              <button className="px-4 py-2 bg-sky-100 hover:bg-sky-200 text-sky-700 font-semibold rounded-lg transition-colors">
                View All Articles
              </button>
            ) : null}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center items-center py-12">
              <div className="text-lg text-gray-600">Loading posts...</div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="flex justify-center items-center py-12">
              <div className="text-lg text-red-600">
                Error loading posts. Please try again later.
              </div>
            </div>
          )}

          {/* Success State */}
          {!isLoading &&
            !error &&
            posts?.success &&
            posts?.data?.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts?.data?.map((post) => (
                  <ArticleCard key={post.id} post={post} />
                ))}
              </div>
            )}

          {/* Empty State */}
          {!isLoading &&
            !error &&
            posts &&
            posts?.success &&
            posts?.data?.length === 0 && (
              <div className="flex justify-center items-center py-12">
                <div className="text-lg text-gray-600">No posts available.</div>
              </div>
            )}
        </div>
      </section>
    </div>
  );
};

export default Home;
