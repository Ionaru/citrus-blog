// deno-lint-ignore-file react-no-danger

interface BlogPostProps {
  text: string;
  tags?: string[];
}

export function BlogPost(props: Readonly<BlogPostProps>) {
  return (
    <article class="card card-border bg-base-100 shadow-sm">
      <div class="card-body">
        <span class="flex gap-2">
          {props.tags?.map((tag) => (
            <span class="badge badge-soft badge-secondary capitalize">
              {tag}
            </span>
          ))}
        </span>
        <div
          class="prose relative max-w-full"
          dangerouslySetInnerHTML={{ __html: props.text }}
        />
      </div>
    </article>
  );
}
