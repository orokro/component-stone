import { ComponentInfo, GeneratedFile } from '../types';

export const generateSvelte = (info: ComponentInfo, style: string): GeneratedFile[] => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;

	let content = '';
	if (style === 'Svelte 5') {
		content = `<script${isTS ? ' lang="ts"' : ''}>
\tlet { 
${props.map(p => `\t\t${p.name} = ${p.defaultValue}`).join(',\n')}${emits.length ? ',\n' : ''}${emits.map(e => `\t\t${e.name}`).join(',\n')}
\t} = $props();

${examples.useTemplateVars ? `\tlet count = $state(0);\n` : ''}${examples.useRefs ? `\tlet containerRef = $state${isTS ? '<HTMLElement | null>' : ''}(null);\n` : ''}${examples.useComputed ? `\tlet computedValue = $derived('computed result');\n` : ''}${examples.useLifecycle ? `\t$effect(() => {\n\t\tconsole.log('${name} mounted/updated', ${examples.useRefs ? 'containerRef' : ''});\n\t});\n` : ''}
\tfunction increment() {
\t\tcount += 1;
\t}
</script>

<div bind:this={${examples.useRefs ? 'containerRef' : ''}} class="${name.toLowerCase()}-container">
	<h1>{title || '${name}'}</h1>
${examples.useTemplateVars ? `\t<p>Count: {count}</p>\n\t<button onclick={increment}>Increment</button>\n` : ''}${emits.map(e => `\t<button onclick={() => ${e.name}()}>${e.name}</button>`).join('\n')}
</div>`;
	} else {
		content = `<script${isTS ? ' lang="ts"' : ''}>
	import { ${examples.useLifecycle ? 'onMount, ' : ''}createEventDispatcher } from 'svelte';

${props.map(p => `\texport let ${p.name}${isTS ? `: ${p.type}` : ''} = ${p.defaultValue};`).join('\n')}

\tconst dispatch = createEventDispatcher();
${examples.useTemplateVars ? `\tlet count = 0;\n` : ''}${examples.useComputed ? `\t$: computedValue = 'computed result';\n` : ''}${examples.useLifecycle ? `\n\tonMount(() => {\n\t\tconsole.log('${name} mounted');\n\t});\n` : ''}
\tfunction increment() {
\t\tcount += 1;
\t}
</script>

<div class="${name.toLowerCase()}-container">
	<h1>{title}</h1>
${examples.useTemplateVars ? `\t<p>Count: {count}</p>\n\t<button on:click={increment}>Increment</button>\n` : ''}${emits.map(e => `\t<button on:click={() => dispatch('${e.name}')}>${e.name}</button>`).join('\n')}
</div>`;
	}

	return [{
		name: `${name}.svelte`,
		language: 'html',
		content
	}];
};

export const generateSvelteUsage = (info: ComponentInfo): string => {
	const { name, props, emits, examples } = info;
	
	const propBindings = props.map(p => `\t${p.name}={${p.name}Val}`).join('\n');
	const eventBindingsSvelte4 = examples.useEvents 
		? emits.map(e => `\ton:${e.name}={handle${e.name.charAt(0).toUpperCase() + e.name.slice(1)}}`).join('\n')
		: '';
	const eventBindingsSvelte5 = examples.useEvents 
		? emits.map(e => `\t${e.name}={handle${e.name.charAt(0).toUpperCase() + e.name.slice(1)}}`).join('\n')
		: '';

	return `<!-- Svelte 4 Usage -->
<${name} 
${propBindings}
${eventBindingsSvelte4}
/>

<!-- Svelte 5 Usage -->
<${name} 
${propBindings}
${eventBindingsSvelte5}
/>

${examples.useEvents ? `
<script>
\tconst handleEvent = (e) => console.log('Event:', e);
</script>` : ''}`;
};
