import { extractYaml } from "@std/front-matter";
import { marked } from "marked";

export const blogFolder = "assets/blogs";

export const getBlogPost = (name: string) => {
  const blogContent = Deno.readTextFileSync(`${blogFolder}/${name}`);
  const blogData = extractYaml<{ title: string; tags: string[] }>(blogContent);
  return {
    title: blogData.attrs.title,
    text: marked.parse(blogData.body, { async: false }),
    tags: blogData.attrs.tags,
  };
};

export const getBlogPosts = () => {
  const blogs = Deno.readDirSync(blogFolder);
  return blogs.map(({ name }) => {
    const blog = getBlogPost(name);
    return {
      title: blog.title,
      text: blog.text,
      link: `/blogs/${name.replace(".md", "")}`,
      tags: blog.tags,
    };
  });
};
