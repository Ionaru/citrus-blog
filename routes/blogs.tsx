import { BlogPreview } from "../components/BlogPreview.tsx";
import { define } from "../utils.ts";
import { getBlogPosts } from "../utils/blogs.ts";

export default define.page(function Blogs() {
  const blogs = getBlogPosts();

  return (
    <div class="flex flex-col gap-4 max-w-2xl mx-auto my-8">
      <p>Most recent blogs:</p>
      {blogs.toArray().map((blog, index) => (
        <BlogPreview
          text={blog.text}
          link={blog.link}
          tags={blog.tags}
          isLatest={index === 0}
        />
      ))}
    </div>
  );
});
