<script lang="ts">
    import ProjectCard from "$lib/components/ProjectCard.svelte";
    import { _ } from "svelte-i18n";

    let projects = $derived([
        {
            title: $_("projects.items.ecommerce.title"),
            description: $_("projects.items.ecommerce.description"),
            technologies: ["SvelteKit", "Tailwind CSS", "PostgreSQL", "Stripe"],
            demoUrl: "#",
            githubUrl: "#",
        },
        {
            title: $_("projects.items.task_manager.title"),
            description: $_("projects.items.task_manager.description"),
            technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
            demoUrl: "#",
            githubUrl: "#",
        },
        {
            title: $_("projects.items.ai_content.title"),
            description: $_("projects.items.ai_content.description"),
            technologies: ["Next.js", "OpenAI API", "Vercel", "Tailwind CSS"],
            githubUrl: "#",
        },
        {
            title: $_("projects.items.portfolio.title"),
            description: $_("projects.items.portfolio.description"),
            technologies: ["Svelte 5", "Tailwind CSS v4", "shadcn-svelte"],
            demoUrl: "#",
            githubUrl: "#",
        },
    ]);
</script>

<svelte:head>
    <title>{$_("projects.title")} | {$_("header.title")}</title>
</svelte:head>

<div class="container mx-auto px-4 md:px-8 py-16 max-w-5xl">
    <div
        class="space-y-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
    >
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl">
            {$_("projects.title")}
        </h1>
        <p class="text-xl text-muted-foreground w-full max-w-2xl">
            {$_("projects.subtitle")}
        </p>
    </div>

    <div
        class="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both"
    >
        {#each projects as project}
            <ProjectCard {...project} />
        {/each}
    </div>
</div>
