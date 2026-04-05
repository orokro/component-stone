import { ComponentInfo } from '../types';

export const generateWebComponents = (info: ComponentInfo, style: string): string => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;

	if (style === 'Lit') {
		return `import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('${name.toLowerCase()}-component')
export class ${name} extends LitElement {
${props.map(p => `\t@property({ type: ${p.type === 'number' ? 'Number' : p.type === 'boolean' ? 'Boolean' : 'String'} }) ${p.name} = ${p.defaultValue};`).join('\n')}

\t@state() count = 0;

\trender() {
\t\treturn html\`
\t\t\t<div class="container">
\t\t\t\t<h1>\${this.title || '${name}'}</h1>
${examples.useTemplateVars ? `\t\t\t\t<p>Count: \${this.count}</p>\n\t\t\t\t<button @click="\${() => this.count++}">Increment</button>\n` : ''}${emits.map(e => `\t\t\t\t<button @click="\${() => this.dispatchEvent(new CustomEvent('${e.name}'))}">${e.name}</button>`).join('\n')}
\t\t\t</div>
\t\t\`;
\t}
}`;
	} else {
		return `class ${name} extends HTMLElement {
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

customElements.define('${name.toLowerCase()}-component', ${name});`;
	}
};

export const generateWebUsage = (info: ComponentInfo): string => {
	const { name, props } = info;
	return `<${name.toLowerCase()}-component 
${props.map(p => `\t${p.name}='${p.defaultValue}'`).join('\n')}
></${name.toLowerCase()}-component>`;
};
