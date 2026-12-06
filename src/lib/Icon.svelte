<script lang="ts">
	let {
		name,
		class: className = '',
		hidden = false
	}: {
		name: string;
		class?: string;
		hidden?: boolean;
	} = $props();
</script>

<span class="material-symbols-outlined {className}" aria-hidden={hidden ? 'true' : undefined}>{name}</span>
