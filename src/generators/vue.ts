import { ComponentInfo, GeneratedFile } from '../types';

export const generateVue = (info: ComponentInfo, style: 'options' | 'composition'): GeneratedFile[] => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;

	let content = '';
	if (style === 'composition') {
		const propType = isTS ? `interface Props {\n${props.map(p => `\t${p.name}${p.isRequired ? '' : '?'}: ${p.type};`).join('\n')}\n}\n\n` : '';
		const emitsType = isTS ? `const emit = defineEmits<{\n${emits.map(e => `\t(e: '${e.name}'): void;`).join('\n')}\n}>();` : `const emit = defineEmits([${emits.map(e => `'${e.name}'`).join(', ')}]);`;

		content = `<script setup${isTS ? ' lang="ts"' : ''}>
import { ${examples.useComputed ? 'computed, ' : ''}${examples.useLifecycle ? 'onMounted, onUnmounted, ' : ''}${examples.useTemplateVars ? 'ref' : ''} } from 'vue';

${propType}const props = withDefaults(defineProps<Props>(), {
${props.map(p => `\t${p.name}: ${p.defaultValue}`).join(',\n')}
});

${emitsType}

${examples.useTemplateVars ? `const count = ref(0);\n` : ''}${examples.useRefs ? `const containerRef = ref${isTS ? '<HTMLElement | null>' : ''}(null);\n` : ''}${examples.useComputed ? `const computedValue = computed(() => 'computed result');\n` : ''}${examples.useLifecycle ? `\nonMounted(() => console.log('${name} mounted', ${examples.useRefs ? 'containerRef.value' : ''}));\nonUnmounted(() => console.log('${name} unmounted'));\n` : ''}
${emits.map(e => `const on${e.name.charAt(0).toUpperCase() + e.name.slice(1)} = () => emit('${e.name}');`).join('\n')}
</script>

<template>
	<div ref="${examples.useRefs ? 'containerRef' : ''}" class="${name.toLowerCase()}-container">
		<h1>{{ title || '${name}' }}</h1>
${examples.useTemplateVars ? `\t\t<p>Count: {{ count }}</p>\n\t\t<button @click="count++">Increment</button>\n` : ''}${emits.map(e => `\t\t<button @click="on${e.name.charAt(0).toUpperCase() + e.name.slice(1)}">${e.name}</button>`).join('\n')}
	</div>
</template>

<style scoped>
.${name.toLowerCase()}-container {
	padding: 1rem;
}
</style>`;
	} else {
		// Options API
		const propTypes = props.map(p => `\t\t${p.name}: {\n\t\t\ttype: ${p.type.charAt(0).toUpperCase() + p.type.slice(1)},\n\t\t\trequired: ${p.isRequired},\n\t\t\tdefault: ${p.defaultValue}\n\t\t}`).join(',\n');

		content = `<script${isTS ? ' lang="ts"' : ''}>
import { defineComponent } from 'vue';

export default defineComponent({
	name: '${name}',
	props: {
${propTypes}
	},
	emits: [${emits.map(e => `'${e.name}'`).join(', ')}],
	data() {
		return {
			count: 0
		};
	},
${examples.useComputed ? `\tcomputed: {\n\t\tcomputedValue() {\n\t\t\treturn 'computed result';\n\t\t}\n\t},\n` : ''}${examples.useLifecycle ? `\tmounted() {\n\t\tconsole.log('${name} mounted');\n\t},\n\tunmounted() {\n\t\tconsole.log('${name} unmounted');\n\t},\n` : ''}\tmethods: {
${emits.map(e => `\t\ton${e.name.charAt(0).toUpperCase() + e.name.slice(1)}() {\n\t\t\tthis.$emit('${e.name}');\n\t\t}`).join(',\n')}
	}
});
</script>

<template>
	<div class="${name.toLowerCase()}-container">
		<h1>{{ title || '${name}' }}</h1>
${examples.useTemplateVars ? `\t\t<p>Count: {{ count }}</p>\n\t\t<button @click="count++">Increment</button>\n` : ''}${emits.map(e => `\t\t<button @click="on${e.name.charAt(0).toUpperCase() + e.name.slice(1)}">${e.name}</button>`).join('\n')}
	</div>
</template>`;
	}

	return [{
		name: `${name}.vue`,
		language: 'html',
		content
	}];
};

export const generateVueUsage = (info: ComponentInfo): string => {
	const { name, props, emits, examples } = info;
	
	const staticProps = props.map(p => `${p.name}=${p.defaultValue}`).join(' ');
	const dynamicProps = props.map(p => `:${p.name}="${p.name}Val"`).join(' ');
	const eventProps = examples.useEvents 
		? emits.map(e => `@${e.name}="handle${e.name.charAt(0).toUpperCase() + e.name.slice(1)}"`).join(' ')
		: '';

	return `<!-- Static Usage -->
<${name} ${staticProps} />

${examples.useDynamicProps ? `<!-- Dynamic Usage -->\n<${name} ${dynamicProps} ${eventProps} />` : ''}

${examples.useEvents ? `<!-- Event Handling -->
<script setup>
const handleEvent = (data) => console.log('Emitted:', data);
</script>

<template>
	<${name} ${eventProps} />
</template>` : ''}`;
};
