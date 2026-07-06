<script lang="ts">
    import { Mail, MapPin, Linkedin, Github, Twitter } from "@lucide/svelte";
    import { _ } from "svelte-i18n";
</script>

<svelte:head>
    <title>{$_("nav.contact")} | {$_("header.title")}</title>
</svelte:head>

<div class="container mx-auto px-4 md:px-8 py-16 max-w-5xl">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div
            class="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700"
        >
            <div class="space-y-4">
                <h1
                    class="text-4xl font-extrabold tracking-tight lg:text-5xl text-balance"
                >
                    {$_("contact.title")}
                </h1>
                <p class="text-xl text-muted-foreground">
                    {$_("contact.subtitle")}
                </p>
            </div>

            <div class="space-y-6 pt-4">
                <div
                    class="flex items-center space-x-4 text-foreground/80 hover:text-primary transition-colors cursor-pointer group"
                >
                    <div
                        class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform"
                    >
                        <Mail class="h-5 w-5" />
                    </div>
                    <div>
                        <p class="text-sm font-medium text-muted-foreground">
                            {$_("contact.email_label")}
                        </p>
                        <p class="text-base font-semibold">
                            contact@example.com
                        </p>
                    </div>
                </div>

                <div
                    class="flex items-center space-x-4 text-foreground/80 hover:text-primary transition-colors cursor-pointer group"
                >
                    <div
                        class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform"
                    >
                        <MapPin class="h-5 w-5" />
                    </div>
                    <div>
                        <p class="text-sm font-medium text-muted-foreground">
                            {$_("contact.location_label")}
                        </p>
                        <p class="text-base font-semibold">
                            {$_("contact.location_value")}
                        </p>
                    </div>
                </div>
            </div>

            <div class="pt-8 flex gap-4">
                <a
                    href="#"
                    class="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                >
                    <Github class="h-5 w-5" />
                    <span class="sr-only">GitHub</span>
                </a>
                <a
                    href="#"
                    class="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                >
                    <Linkedin class="h-5 w-5" />
                    <span class="sr-only">LinkedIn</span>
                </a>
                <a
                    href="#"
                    class="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                >
                    <Twitter class="h-5 w-5" />
                    <span class="sr-only">Twitter</span>
                </a>
            </div>
        </div>

        <div
            class="w-full flex justify-center lg:justify-end animate-in fade-in slide-in-from-right-8 duration-1000 delay-150"
        >
            <!-- Profile Picture Placeholder -->
            <div
                class="relative w-full max-w-sm aspect-square md:aspect-[4/5] overflow-hidden rounded-2xl border-2 border-border/50 shadow-xl group"
            >
                <div
                    class="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10 pointer-events-none"
                ></div>

                <!-- Replace the div below with an img tag when the picture is provided -->
                <!-- Example: <img src="/my-picture.jpg" alt="Profile" class="h-full w-full object-cover" /> -->
                <div
                    class="w-full h-full bg-muted/30 flex items-center justify-center text-muted-foreground flex-col gap-4 relative"
                >
                    <div
                        class="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"
                    ></div>

                    <div
                        class="flex h-32 w-32 items-center justify-center rounded-full bg-primary/20 text-primary backdrop-blur-sm z-20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="64"
                            height="64"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="opacity-80"
                            ><path d="M18 20a6 6 0 0 0-12 0" /><circle
                                cx="12"
                                cy="10"
                                r="4"
                            /><circle cx="12" cy="12" r="10" /></svg
                        >
                    </div>
                    <p class="text-sm font-medium z-20">
                        {$_("contact.profile_placeholder")}
                    </p>
                </div>
            </div>
        </div>
    </div>
</div>
