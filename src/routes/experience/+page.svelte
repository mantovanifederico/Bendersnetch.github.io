<script lang="ts">
    import ExperienceCard from "$lib/components/ExperienceCard.svelte";
    import { _ } from "svelte-i18n";

    let experiences = $derived([
        {
            role: $_("experience.roles.senior.role"),
            company: $_("experience.roles.senior.company"),
            duration: $_("experience.roles.senior.duration"),
            description: $_("experience.roles.senior.description"),
            points: $_("experience.roles.senior.points") as unknown as string[],
        },
        {
            role: $_("experience.roles.engineer.role"),
            company: $_("experience.roles.engineer.company"),
            duration: $_("experience.roles.engineer.duration"),
            description: $_("experience.roles.engineer.description"),
            points: $_(
                "experience.roles.engineer.points",
            ) as unknown as string[],
        },
        {
            role: $_("experience.roles.intern.role"),
            company: $_("experience.roles.intern.company"),
            duration: $_("experience.roles.intern.duration"),
            description: $_("experience.roles.intern.description"),
            points: $_("experience.roles.intern.points") as unknown as string[],
        },
    ]);
</script>

<svelte:head>
    <title>{$_("nav.experience")} | {$_("header.title")}</title>
</svelte:head>

<div class="container mx-auto px-4 md:px-8 py-16 max-w-4xl">
    <div
        class="space-y-4 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700"
    >
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl">
            {$_("experience.title")}
        </h1>
        <p class="text-xl text-muted-foreground w-full max-w-2xl">
            {$_("experience.subtitle")}
        </p>
    </div>

    <div
        class="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both relative before:absolute before:left-[1.3125rem] md:before:left-[26%] before:top-2 before:bottom-0 before:w-px before:bg-border/50"
    >
        {#each experiences as experience}
            <ExperienceCard {...experience} />
        {/each}
    </div>
</div>
