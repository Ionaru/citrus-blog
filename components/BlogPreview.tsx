// deno-lint-ignore-file react-no-danger

interface BlogPreviewProps {
  text: string;
  link: string;
  isLatest?: boolean;
  tags?: string[];
}

export function BlogPreview(props: Readonly<BlogPreviewProps>) {
  return (
    <article class="card card-border bg-base-100 shadow-sm">
      <div class="card-body">
        {props.isLatest && (
          <h2 class="card-title">
            <div class="badge badge-secondary">LATEST</div>
          </h2>
        )}
        <div class="relative">
          <div
            class="prose max-h-48 overflow-hidden mask-b-from-40% mask-b-to-100%"
            dangerouslySetInnerHTML={{ __html: props.text }}
          />
        </div>
        <div class="card-actions justify-between items-center">
          <span class="flex gap-2">
            {props.tags?.map((tag) => (
              <span class="badge badge-soft badge-secondary capitalize">
                {tag}
              </span>
            ))}
          </span>
          <a href={props.link} class="btn btn-primary">
            Read more
          </a>
        </div>
      </div>
    </article>
  );
}
