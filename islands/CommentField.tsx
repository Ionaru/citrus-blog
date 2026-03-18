import type { Signal } from "@preact/signals";
import { TextArea } from "../components/TextArea.tsx";

interface CommentFieldProps {
  value: Signal<string>;
}

export function CommentField(props: Readonly<CommentFieldProps>) {
  return (
    <TextArea
      placeholder="Enter your comment"
      value={props.value.value}
      onInput={(e) => (props.value.value = e.currentTarget.value)}
    />
  );
}
