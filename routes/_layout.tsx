import { define } from "../utils.ts";
import { NavBar } from "../components/NavBar.tsx";
import { Footer } from "../components/Footer.tsx";
import { ToastContainer } from "../islands/ToastContainer.tsx";

export default define.layout(function RootLayout({ Component, url }) {
  return (
    <div class="min-h-screen grid grid-rows-[auto_1fr_auto]">
      <NavBar currentPath={url.pathname} />
      <main class="bg-base-200">
        <Component />
        <ToastContainer />
      </main>
      <Footer />
    </div>
  );
});
