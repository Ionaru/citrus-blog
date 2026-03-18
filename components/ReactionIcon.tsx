import { Signal } from "@preact/signals";
import { ButtonHTMLAttributes } from "preact";

interface ReactionIconProps extends ButtonHTMLAttributes {
  likes: Signal<number>;
  icon: string;
}

export function ReactionIcon(props: Readonly<ReactionIconProps>) {
  return (
    <button class="btn btn-ghost" {...props}>
      <span class="text-2xl">{props.icon}</span>
      <span class="countdown">
        <span
          style={`--value:${props.likes.value};`}
          aria-live="polite"
          aria-label={`${props.likes.value} likes`}
        >
          {props.likes.value}
        </span>
      </span>
    </button>
  );
}
