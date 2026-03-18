import { NavBarButton } from "./NavBarButton.tsx";

interface NavBarProps {
  currentPath: string;
}

export function NavBar(props: Readonly<NavBarProps>) {
  return (
    <nav class="navbar bg-base-100 shadow-sm flex gap-2">
      <NavBarButton label="🍊 Citrus Blog" href="/" xl />
      <NavBarButton
        label="Blogs"
        href="/blogs"
        active={props.currentPath.startsWith("/blogs")}
      />
      <NavBarButton
        label="About"
        href="/about"
        active={props.currentPath === "/about"}
      />
    </nav>
  );
}
