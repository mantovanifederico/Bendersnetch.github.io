<script lang="ts">
    import { ExternalLink, Github } from "@lucide/svelte";

    let {
        title,
        description,
        technologies = [],
        imageUrl,
        demoUrl,
        githubUrl,
    } = $props<{
        title: string;
        description: string;
        technologies?: string[];
        imageUrl?: string;
        demoUrl?: string;
        githubUrl?: string;
    }>();
</script>

<div
    class="group relative flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card text-card-foreground shadow-sm transition-all hover:shadow-md hover:border-primary/50"
>
    {#if imageUrl}
        <div class="aspect-video w-full overflow-hidden bg-muted/50">
            <img
                src={imageUrl}
                alt={`Screenshot of ${title}`}
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
            />
        </div>
    {:else}
        <div
            class="aspect-video w-full flex flex-col items-center justify-center bg-gradient-to-br from-muted/50 to-muted/20 text-muted-foreground/50 border-b border-border/20"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="mb-4 opacity-50"
                ><rect
                    width="18"
                    height="18"
                    x="3"
                    y="3"
                    rx="2"
                    ry="2"
                /><circle cx="9" cy="9" r="2" /><path
                    d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
                /></svg
            >
            <span class="text-sm">Image not available</span>
        </div>
    {/if}

    <div class="flex flex-1 flex-col justify-between p-6">
        <div class="space-y-4">
            <h3
                class="text-2xl font-semibold tracking-tight leading-none group-hover:text-primary transition-colors"
            >
                {title}
            </h3>
            <p class="text-sm text-muted-foreground leading-relaxed">
                {description}
            </p>
            {#if technologies.length > 0}
                <div class="flex flex-wrap gap-2 pt-2">
                    {#each technologies as tech (tech)}
                        <span
                            class="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary shadow-sm border border-primary/20 backdrop-blur-sm"
                        >
                            {tech}
                        </span>
                    {/each}
                </div>
            {/if}
        </div>
        <div class="flex items-center gap-4 pt-6 mt-auto">
            {#if demoUrl}
                <a
                    href={demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                    <ExternalLink class="mr-2 h-4 w-4" />
                    View Demo
                </a>
            {/if}
            {#if githubUrl}
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex h-9 items-center justify-center rounded-md border border-input bg-transparent hover:bg-accent hover:text-accent-foreground px-4 py-2 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                    <Github class="mr-2 h-4 w-4" />
                    Source Code
                </a>
            {/if}
        </div>
    </div>
</div>
