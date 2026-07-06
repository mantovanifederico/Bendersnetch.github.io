<script lang="ts">
    import { ArrowRight } from "@lucide/svelte";
    import { _ } from "svelte-i18n";
</script>

<div
    class="container mx-auto px-4 md:px-8 py-24 md:py-32 flex flex-col items-center justify-center text-center max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000"
>
    <div
        class="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary shadow-sm backdrop-blur-md transition-colors hover:bg-primary/20"
    >
        <span class="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
        {$_("home.available")}
    </div>

    <h1
        class="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground"
    >
        {$_("home.title_part1")}<span
            class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >{$_("home.title_part2")}</span
        >
    </h1>

    <p
        class="text-xl md:text-2xl text-muted-foreground w-full max-w-2xl leading-relaxed"
    >
        {$_("home.description")}
    </p>

    <div class="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
        <a
            href="/projects"
            class="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md bg-primary px-8 text-base font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        >
            {$_("home.view_work")}
            <ArrowRight class="ml-2 h-4 w-4" />
        </a>
        <a
            href="/contact"
            class="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md border border-input bg-transparent px-8 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        >
            {$_("home.get_in_touch")}
        </a>
    </div>
</div>
