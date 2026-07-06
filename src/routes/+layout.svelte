<script lang="ts">
	import "../i18n";
	import { isLoading } from "svelte-i18n";
	import "./layout.css";
	import favicon from "$lib/assets/favicon.svg";
	import { ModeWatcher } from "mode-watcher";
	import Header from "$lib/components/Header.svelte";
	import Footer from "$lib/components/Footer.svelte";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<ModeWatcher defaultMode="system" />

{#if $isLoading}
	<!-- Loading state while dictionaries fetch -->
{:else}
	<div
		class="relative flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300 selection:bg-primary/30"
	>
		<Header />
		<main class="flex-1">
			{@render children()}
		</main>
		<Footer />
	</div>
{/if}
