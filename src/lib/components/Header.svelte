<script lang="ts">
	import { untrack } from "svelte";
	import { page } from "$app/state";
	import { toggleMode } from "mode-watcher";
	import { Sun, Moon } from "@lucide/svelte";
	import LanguageSwitcher from "./LanguageSwitcher.svelte";
	import { _ } from "svelte-i18n";

	let navItems = $derived([
		{ name: $_("nav.home"), path: "/" },
		{ name: $_("nav.projects"), path: "/projects" },
		{ name: $_("nav.experience"), path: "/experience" },
		{ name: $_("nav.contact"), path: "/contact" },
	]);
</script>

<header
	class="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
>
	<div
		class="container flex h-16 max-w-screen-xl items-center mx-auto px-4 md:px-8"
	>
		<div class="mr-4 hidden md:flex">
			<a href="/" class="mr-6 flex items-center space-x-2">
				<span class="hidden font-bold sm:inline-block text-xl">
					{$_("header.title")}
				</span>
			</a>
			<nav class="flex items-center space-x-6 text-sm font-medium">
				{#each navItems as item}
					<a
						href={item.path}
						class="transition-colors hover:text-foreground/80 text-foreground/60 {page
							.url.pathname === item.path
							? 'text-foreground font-semibold'
							: ''}"
					>
						{item.name}
					</a>
				{/each}
			</nav>
		</div>

		<!-- Mobile Menu (Simple layout for now) -->
		<div
			class="flex flex-1 items-center justify-between space-x-2 md:justify-end"
		>
			<div class="md:hidden flex space-x-4">
				{#each navItems as item}
					<a
						href={item.path}
						class="transition-colors hover:text-foreground/80 text-xs {page
							.url.pathname === item.path
							? 'text-primary font-semibold'
							: 'text-foreground/60'}"
					>
						{item.name}
					</a>
				{/each}
			</div>

			<nav class="flex items-center gap-4">
				<LanguageSwitcher />
				<button
					onclick={toggleMode}
					class="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
				>
					<Sun
						class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
					/>
					<Moon
						class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
					/>
					<span class="sr-only">Toggle theme</span>
				</button>
				<span
					class="text-xs text-muted-foreground hidden md:inline-block"
					>{$_("header.subtitle")}</span
				>
			</nav>
		</div>
	</div>
</header>
