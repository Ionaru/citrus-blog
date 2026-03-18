import type { ButtonHTMLAttributes } from "preact";

export function Button(props: Readonly<ButtonHTMLAttributes>) {
  return <button {...props} class="btn" />;
}
