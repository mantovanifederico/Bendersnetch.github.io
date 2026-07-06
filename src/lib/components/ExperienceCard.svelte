<script lang="ts">
    import { Briefcase } from "@lucide/svelte";

    let {
        role,
        company,
        duration,
        description,
        points = [],
    } = $props<{
        role: string;
        company: string;
        duration: string;
        description: string;
        points?: string[];
    }>();
</script>

<div class="relative pl-8 md:pl-0">
    <div
        class="md:hidden absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 ring-4 ring-background"
    >
        <div class="h-2 w-2 rounded-full bg-primary"></div>
    </div>

    <div
        class="flex flex-col md:flex-row gap-4 md:gap-8 rounded-xl border border-border/50 bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50 relative overflow-hidden group"
    >
        <!-- Subtle background decoration -->
        <div
            class="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-colors pointer-events-none"
        ></div>

        <div class="md:w-1/4 shrink-0 flex flex-col space-y-2">
            <div class="flex items-center text-sm font-medium text-primary">
                <Briefcase class="mr-2 h-4 w-4" />
                {duration}
            </div>
            <div
                class="hidden md:block h-full w-px bg-border/50 ml-2 mt-4"
            ></div>
        </div>

        <div class="md:w-3/4 space-y-4">
            <div class="space-y-1">
                <h3 class="text-xl font-bold tracking-tight text-foreground">
                    {role}
                </h3>
                <h4 class="text-lg font-medium text-muted-foreground">
                    {company}
                </h4>
            </div>

            <p class="text-sm text-foreground/80 leading-relaxed">
                {description}
            </p>

            {#if points.length > 0}
                <ul
                    class="space-y-2 text-sm text-muted-foreground ml-4 list-disc marker:text-primary/50 pt-2"
                >
                    {#each points as point (point)}
                        <li class="pl-1 leading-relaxed text-foreground/80">
                            {point}
                        </li>
                    {/each}
                </ul>
            {/if}
        </div>
    </div>
</div>
