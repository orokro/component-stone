import { ComponentInfo, GeneratedFile } from '../types';

export const generateWebComponents = (info: ComponentInfo, style: string): GeneratedFile[] => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;
	const compName = name.toLowerCase();

	if (style === 'Lit') {
		return [
			{
				name: `${compName}.component.${isTS ? 'ts' : 'js'}`,
				language: isTS ? 'typescript' : 'javascript',
				content: `import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('${compName}-component')
export class ${name} extends LitElement {
	static styles = css\`
		.container { padding: 1rem; }
	\`;

${props.map(p => `\t@property({ type: ${p.type === 'number' ? 'Number' : p.type === 'boolean' ? 'Boolean' : 'String'} }) ${p.name} = ${p.defaultValue};`).join('\n')}

\t@state() count = 0;
${examples.useRefs ? `\t@query('.container') containerRef!: HTMLDivElement;\n` : ''}
\trender() {
\t\treturn html\`
\t\t\t<div class="container">
\t\t\t\t<h1>\${this.title || '${name}'}</h1>
${examples.useTemplateVars ? `\t\t\t\t<p>Count: \${this.count}</p>\n\t\t\t\t<button @click="\${() => this.count++}">Increment</button>\n` : ''}${emits.map(e => `\t\t\t\t<button @click="\${() => this.dispatchEvent(new CustomEvent('${e.name}'))}">${e.name}</button>`).join('\n')}
\t\t\t</div>
\t\t\`;
\t}
}`
			}
		];
	} else {
		return [
			{
				name: `${compName}.js`,
				language: 'javascript',
				content: `class ${name} extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this._count = 0;
	}

	static get observedAttributes() {
		return [${props.map(p => `'${p.name}'`).join(', ')}];
	}

	attributeChangedCallback(name, oldVal, newVal) {
		this.render();
	}

	connectedCallback() {
		console.log('${name} connected');
		this.render();
	}

	render() {
		this.shadowRoot.innerHTML = \`
			<style>
				.container { padding: 1rem; }
			</style>
			<div class="container">
				<h1>\${this.getAttribute('title') || '${name}'}</h1>
				<p>Count: \${this._count}</p>
				<button id="inc">Increment</button>
${emits.map(e => `\t\t\t\t<button id="${e.name}">${e.name}</button>`).join('\n')}
			</div>
		\`;
		this.shadowRoot.getElementById('inc')?.addEventListener('click', () => {
			this._count++;
			this.render();
		});
	}
}

customElements.define('${compName}-component', ${name});`
			}
		];
	}
};

export const generateWebUsage = (info: ComponentInfo): string => {
	const { name, props, emits, examples } = info;
	const tag = `${name.toLowerCase()}-component`;

	const propBindings = props.map(p => `\t${p.name}='${p.defaultValue}'`).join('\n');

	return `<!-- HTML Usage -->
<${tag} 
${propBindings}
></${tag}>

${examples.useEvents ? `
<script>
\tconst el = document.querySelector('${tag}');
${emits.map(e => `\tel.addEventListener('${e.name}', (e) => console.log('${e.name} fired!', e.detail));`).join('\n')}
</script>` : ''}`;
};
