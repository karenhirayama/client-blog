import {
  type RouteConfig,
  route,
} from "@react-router/dev/routes";

export default [
  route("/", "./pages/Home.tsx"),
  route("/about", "./pages/About.tsx"),
  route("/post/:postId", "./pages/Post.tsx"),
  route("*?", "catchall.tsx"),
] satisfies RouteConfig;
