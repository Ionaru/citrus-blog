import { Signal } from "@preact/signals";
import { ReactionIcon } from "../components/ReactionIcon.tsx";
import { pushToast } from "../utils/toasts.ts";

interface ReactionButtonProps {
  likes: Signal<number>;
  icon: string;
}

async function handleReaction(icon: string, likes: Signal<number>) {
  const response = await fetch(document.location.href, {
    method: "POST",
    body: JSON.stringify({ icon }),
  });
  if (response.ok) {
    pushToast({ message: "Reaction added", kind: "success" });
    likes.value++;
  }
}

export function ReactionButton(props: Readonly<ReactionButtonProps>) {
  return (
    <ReactionIcon
      icon={props.icon}
      likes={props.likes}
      onClick={() => handleReaction(props.icon, props.likes)}
    />
  );
}
