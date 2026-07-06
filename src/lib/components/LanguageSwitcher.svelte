<script lang="ts">
    import { locale } from "svelte-i18n";
    import { Languages } from "@lucide/svelte";

    let currentLocale = $state($locale);

    $effect(() => {
        currentLocale = $locale?.split("-")[0];
    });

    function switchLanguage() {
        const newLocale = currentLocale === "en" ? "fr" : "en";
        locale.set(newLocale);
    }
</script>

<button
    onclick={switchLanguage}
    class="relative flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
>
    <Languages class="h-[1.2rem] w-[1.2rem]" />
    <span class="uppercase">{currentLocale || "EN"}</span>
</button>
