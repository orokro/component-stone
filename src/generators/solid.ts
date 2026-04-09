import { ComponentInfo, GeneratedFile } from '../types';

export const generateSolid = (info: ComponentInfo): GeneratedFile[] => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;

	const propType = isTS ? `interface ${name}Props {\n${props.map(p => `\t${p.name}${p.isRequired ? '' : '?'}: ${p.type};`).join('\n')}\n}\n\n` : '';

	const content = `import { ${examples.useTemplateVars ? 'createSignal, ' : ''}${examples.useComputed ? 'createMemo, ' : ''}${examples.useLifecycle ? 'onMount, ' : ''}mergeProps } from 'solid-js';

${propType}export const ${name} = (props${isTS ? `: ${name}Props` : ''}) => {
	const merged = mergeProps({ ${props.map(p => `${p.name}: ${p.defaultValue}`).join(', ')} }, props);

${examples.useTemplateVars ? `\tconst [count, setCount] = createSignal(0);\n` : ''}${examples.useRefs ? `\tlet containerRef${isTS ? ': HTMLDivElement | undefined' : ''};\n` : ''}${examples.useComputed ? `\tconst computedValue = createMemo(() => 'computed result');\n` : ''}${examples.useLifecycle ? `\n\tonMount(() => {\n\t\tconsole.log('${name} mounted', ${examples.useRefs ? 'containerRef' : ''});\n\t});\n` : ''}
	return (
		<div ref={${examples.useRefs ? 'containerRef' : ''}} class="${name.toLowerCase()}-container">
			<h1>{merged.title || '${name}'}</h1>
${examples.useTemplateVars ? `\t\t\t<p>Count: {count()}</p>\n\t\t\t<button onClick={() => setCount(c => c + 1)}>Increment</button>\n` : ''}${emits.map(e => `\t\t\t<button onClick={() => props.${e.name}?.()}>${e.name}</button>`).join('\n')}
		</div>
	);
};`;

	return [{
		name: `${name}.${isTS ? 'tsx' : 'jsx'}`,
		language: isTS ? 'typescript' : 'javascript',
		content
	}];
};

export const generateSolidUsage = (info: ComponentInfo): string => {
	const { name, props, emits, examples } = info;
	
	const propBindings = props.map(p => `\t${p.name}={${p.name}Val()}`).join('\n');
	const eventBindings = examples.useEvents 
		? emits.map(e => `\ton${e.name.charAt(0).toUpperCase() + e.name.slice(1)}={handle${e.name}}`).join('\n')
		: '';

	return `<!-- SolidJS Usage -->
<${name} 
${propBindings}
${eventBindings}
/>

${examples.useEvents ? `
/* Logic */
const handleEvent = (e) => console.log('Solid event:', e);` : ''}`;
};
