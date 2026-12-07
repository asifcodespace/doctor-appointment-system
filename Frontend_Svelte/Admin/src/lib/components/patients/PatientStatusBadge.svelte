<script lang="ts">
	import type { PatientStatus } from '#lib/types/patient';
	import { PATIENT_BADGE_CLASSES } from '#lib/utils/status';

	let { status }: { status: PatientStatus } = $props();

	let classes = $derived(PATIENT_BADGE_CLASSES[status]);
</script>

<span
	class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.25 text-xs font-semibold {classes.bg} {classes.text}"
>
	<span class="h-1.5 w-1.5 rounded-full {classes.dot}"></span>
	{status}
</span>
