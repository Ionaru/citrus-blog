import { useSignal } from "@preact/signals";
import { BlogPost } from "../../components/BlogPost.tsx";
import { define } from "../../utils.ts";
import { getBlogPost } from "../../utils/blogs.ts";
import { ReactionButton } from "../../islands/ReactionButton.tsx";
import { getReactions, insertReaction } from "../../utils/db.ts";

export const handler = define.handlers({
  async GET(ctx) {
    const reactions = await getReactions(ctx.params.name);
    return {
      data: {
        thumbsUp: reactions.filter((reaction) => reaction.reaction === "👍")
          ?.length,
        lightbulbs: reactions.filter((reaction) =>
          reaction.reaction === "💡"
        )?.length || 0,
        eyes: reactions.filter((reaction) =>
          reaction.reaction === "👀"
        )?.length || 0,
        thinking: reactions.filter((reaction) =>
          reaction.reaction === "🤔"
        )?.length || 0,
        fire: reactions.filter((reaction) =>
          reaction.reaction === "🔥"
        )?.length || 0,
      },
    };
  },

  async POST(ctx) {
    const body = await ctx.req.json();
    insertReaction(
      ctx.params.name,
      body.icon,
      ctx.state.session?.id ?? "anonymous",
    );
    ctx.state.session.data.reactionsGiven[ctx.params.name] =
      (ctx.state.session.data.reactionsGiven[ctx.params.name] || 0) + 1;
    return new Response(null, { status: 204 });
  },
});

export default define.page<typeof handler>(({ data, params }) => {
  const thumbsUp = useSignal(data.thumbsUp);
  const lightbulbs = useSignal(data.lightbulbs);
  const eyes = useSignal(data.eyes);
  const thinking = useSignal(data.thinking);
  const fire = useSignal(data.fire);

  const blogPost = getBlogPost(params.name + ".md");
  return (
    <div class="flex flex-col gap-4 max-w-4xl mx-auto my-8">
      <a href="/blogs" class="btn btn-ghost w-max">⬅️ Back to blogs</a>
      <BlogPost text={blogPost.text} tags={blogPost.tags} />
      <div class="flex gap-2">
        <ReactionButton likes={thumbsUp} icon="👍" />
        <ReactionButton likes={lightbulbs} icon="💡" />
        <ReactionButton likes={eyes} icon="👀" />
        <ReactionButton likes={thinking} icon="🤔" />
        <ReactionButton likes={fire} icon="🔥" />
      </div>
    </div>
  );
});
