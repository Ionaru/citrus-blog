import { AnchorHTMLAttributes } from "preact";

interface NavBarButtonProps extends AnchorHTMLAttributes {
  label: string;
  xl?: boolean;
  active?: boolean;
}

export function NavBarButton(props: Readonly<NavBarButtonProps>) {
  return (
    <a
      class={`btn ${props.xl ? "text-xl" : ""} ${
        props.active ? "btn-soft" : "btn-ghost"
      }`}
      href={props.href}
    >
      {props.label}
    </a>
  );
}
