<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { Sidebar } from '#lib';
	import { provideServerStatus } from '#lib/state';
	import '../app.css';

	let { children } = $props();

	const serverStatus = provideServerStatus();

	let activePage = $derived.by(() => {
		const path = page.url.pathname;
		if (path.startsWith('/appointments')) return 'Appointments';
		if (path.startsWith('/patients')) return 'Patients';
		if (path.startsWith('/doctors')) return 'Doctors';
		return 'Dashboard';
	});

	let isFixedViewport = $derived(activePage === 'Patients');

	onMount(() => {
		const initialCheck = setTimeout(() => {
			void serverStatus.refreshIfStale(2000);
		}, 200);

		const tickTimer = setInterval(() => {
			serverStatus.tickElapsed();
		}, 1000);

		const syncTimer = setInterval(() => {
			if (typeof document === 'undefined' || !document.hidden) {
				void serverStatus.refreshIfStale();
			}
		}, 15000);

		return () => {
			clearTimeout(initialCheck);
			clearInterval(tickTimer);
			clearInterval(syncTimer);
		};
	});
</script>

<svelte:head>
	<title>Admin Appointments - MediDesk</title>
</svelte:head>

<div
	class="box-border flex w-full bg-brand-bg font-sans text-text-primary {isFixedViewport
		? 'h-screen overflow-hidden'
		: 'min-h-screen overflow-x-hidden'}"
>
	<Sidebar serverStatus={serverStatus.status} {activePage} />
	{@render children()}
</div>
