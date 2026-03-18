import { define } from "../utils.ts";

export default define.page(function Home() {
  return (
    <div class="hero h-full">
      <div class="hero-content text-center">
        <div class="max-w-2xl mx-auto">
          <h1 class="text-4xl font-bold">Welcome to the Citrus Blog</h1>
          <p class="my-4">
            This is the home page of the Citrus Blog, for all your
            citrus-related needs.
          </p>
          <p class="text-8xl font-bold">🍊🍋🍋‍🟩</p>
        </div>
      </div>
    </div>
  );
});
