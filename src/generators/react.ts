import { ComponentInfo, GeneratedFile } from '../types';

export const generateReact = (info: ComponentInfo, style: 'function' | 'class'): GeneratedFile[] => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;

	let content = '';
	if (style === 'function') {
		const propType = isTS ? `interface ${name}Props {\n${props.map(p => `\t${p.name}${p.isRequired ? '' : '?'}: ${p.type};`).join('\n')}\n}\n\n` : '';
		
		const emitsHandlers = emits.map(e => `\tconst on${e.name.charAt(0).toUpperCase() + e.name.slice(1)} = () => {\n\t\t// handle ${e.name}\n\t};`).join('\n\n');

		let hooks = '';
		if (examples.useLifecycle) {
			hooks += `\tuseEffect(() => {\n\t\tconsole.log('${name} mounted');\n\t\treturn () => console.log('${name} unmounted');\n\t}, []);\n\n`;
		}
		if (examples.useComputed) {
			hooks += `\tconst computedValue = useMemo(() => {\n\t\treturn 'computed result';\n\t}, []);\n\n`;
		}
		if (examples.useRefs) {
			hooks += `\tconst containerRef = useRef${isTS ? '<HTMLDivElement>(null)' : '(null)'};\n\n`;
		}

		content = `import React, { ${examples.useLifecycle ? 'useEffect, ' : ''}${examples.useComputed ? 'useMemo, ' : ''}${examples.useRefs ? 'useRef, ' : ''}useState } from 'react';

${propType}export const ${name}${isTS ? `: React.FC<${name}Props>` : ''} = ({ ${props.map(p => p.name).join(', ')} }) => {
${examples.useTemplateVars ? `\tconst [count, setCount] = useState(0);\n\n` : ''}${hooks}${emitsHandlers}

	return (
		<div ref={${examples.useRefs ? 'containerRef' : ''}} className="${name.toLowerCase()}-container">
			<h1>{title || '${name}'}</h1>
${examples.useTemplateVars ? `\t\t\t<p>Count: {count}</p>\n\t\t\t<button onClick={() => setCount(c => c + 1)}>Increment</button>\n` : ''}${emits.map(e => `\t\t\t<button onClick={on${e.name.charAt(0).toUpperCase() + e.name.slice(1)}}>${e.name}</button>`).join('\n')}
		</div>
	);
};`;
	} else {
		// Class style
		const propType = isTS ? `interface ${name}Props {\n${props.map(p => `\t${p.name}${p.isRequired ? '' : '?'}: ${p.type};`).join('\n')}\n}\n\n` : '';
		const stateType = isTS ? `interface ${name}State {\n\tcount: number;\n}\n\n` : '';

		content = `import React, { Component } from 'react';

${propType}${stateType}export class ${name} extends Component${isTS ? `<${name}Props, ${name}State>` : ''} {
	constructor(props${isTS ? `: ${name}Props` : ''}) {
		super(props);
		this.state = {
			count: 0
		};
		${examples.useRefs ? 'this.containerRef = React.createRef();' : ''}
	}

${examples.useLifecycle ? `\tcomponentDidMount() {\n\t\tconsole.log('${name} mounted');\n\t}\n\n\tcomponentWillUnmount() {\n\t\tconsole.log('${name} unmounted');\n\t}\n\n` : ''}${emits.map(e => `\t${e.name}Handler = () => {\n\t\t// emit ${e.name}\n\t};`).join('\n\n')}

	render() {
		const { ${props.map(p => p.name).join(', ')} } = this.props;
		const { count } = this.state;

		return (
			<div ref={${examples.useRefs ? 'this.containerRef' : ''}} className="${name.toLowerCase()}-container">
				<h1>{title || '${name}'}</h1>
${examples.useTemplateVars ? `\t\t\t\t<p>Count: {count}</p>\n\t\t\t\t<button onClick={() => this.setState({ count: count + 1 })}>Increment</button>\n` : ''}${emits.map(e => `\t\t\t\t<button onClick={this.${e.name}Handler}>${e.name}</button>`).join('\n')}
			</div>
		);
	}
}`;
	}

	return [{
		name: `${name}.${isTS ? 'tsx' : 'jsx'}`,
		language: isTS ? 'typescript' : 'javascript',
		content
	}];
};

export const generateReactUsage = (info: ComponentInfo): string => {
	const { name, props, emits, examples } = info;
	
	const staticProps = props.map(p => `${p.name}=${p.defaultValue}`).join(' ');
	const dynamicProps = props.map(p => `${p.name}={${p.name}Val}`).join(' ');
	const eventProps = examples.useEvents 
		? emits.map(e => `on${e.name.charAt(0).toUpperCase() + e.name.slice(1)}={handle${e.name.charAt(0).toUpperCase() + e.name.slice(1)}}`).join(' ')
		: '';

	return `// Static Usage
<${name} ${staticProps} />

${examples.useDynamicProps ? `// Dynamic Usage\n<${name} ${dynamicProps} ${eventProps} />` : ''}

${examples.useEvents ? `// Event Subscription Example
const handleEvent = (data) => console.log('Received:', data);
<${name} ${eventProps} />` : ''}`;
};
