<script lang="ts">
  import { _ } from "svelte-i18n";
  const currentYear = new Date().getFullYear();
</script>

<footer class="border-t py-6 md:py-0 border-border/40">
  <div
    class="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row mx-auto px-4 md:px-8"
  >
    <div
      class="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0"
    >
      <p
        class="text-center text-sm leading-loose text-muted-foreground md:text-left"
      >
        {$_("footer.built_with")}
        <a
          href="https://svelte.dev"
          target="_blank"
          rel="noreferrer"
          class="font-medium underline underline-offset-4 text-primary"
          >SvelteKit</a
        >
        {$_("footer.and")}
        <a
          href="https://shadcn-svelte.com/"
          target="_blank"
          rel="noreferrer"
          class="font-medium underline underline-offset-4 text-primary"
          >shadcn-svelte</a
        >. © {currentYear}
      </p>
    </div>
  </div>
</footer>
