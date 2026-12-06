<script lang="ts">
	let { title, count }: { title: string; count: number } = $props();
</script>

<div class="flex items-center justify-between border-b border-ink pb-1">
	<span class="font-mono text-[13px] leading-[18px] font-medium">{title}</span>
	<span class="font-mono text-[13px] tabular-nums">({count})</span>
</div>
