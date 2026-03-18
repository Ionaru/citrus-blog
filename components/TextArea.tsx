import type { TextareaHTMLAttributes } from "preact";

export function TextArea(props: Readonly<TextareaHTMLAttributes>) {
  return <textarea {...props} class="textarea" />;
}
