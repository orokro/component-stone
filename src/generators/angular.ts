import { ComponentInfo, GeneratedFile } from '../types';

export const generateAngular = (info: ComponentInfo, style: string): GeneratedFile[] => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;
	const ext = isTS ? 'ts' : 'js';
	const compName = name.toLowerCase();

	if (style === 'v17+') {
		return [
			{
				name: `${compName}.component.${ext}`,
				language: isTS ? 'typescript' : 'javascript',
				content: `import { Component, input, output, signal, computed, afterNextRender${examples.useRefs ? ', ViewChild, ElementRef' : ''} } from '@angular/core';

@Component({
	selector: 'app-${compName}',
	standalone: true,
	templateUrl: './${compName}.component.html',
	styleUrl: './${compName}.component.css'
})
export class ${name}Component {
${props.map(p => `\t${p.name} = input${isTS ? `<${p.type}>` : ''}(${p.defaultValue});`).join('\n')}
${emits.map(e => `\t${e.name} = output();`).join('\n')}
${examples.useRefs ? `\t@ViewChild('container') containerRef!: ElementRef<HTMLDivElement>;\n` : ''}
${examples.useTemplateVars ? `\tcount = signal(0);\n` : ''}${examples.useComputed ? `\tcomputedValue = computed(() => 'computed result');\n` : ''}
${examples.useLifecycle ? `\tconstructor() {\n\t\tafterNextRender(() => {\n\t\t\tconsole.log('${name} rendered'${examples.useRefs ? ', this.containerRef.nativeElement' : ''});\n\t\t});\n\t}\n` : ''}
	increment() {
		this.count.update(c => c + 1);
	}
}`
			},
			{
				name: `${compName}.component.html`,
				language: 'html',
				content: `<div ${examples.useRefs ? '#container ' : ''}class="${compName}-container">
	<h1>{{ title() }}</h1>
${examples.useTemplateVars ? `\t<p>Count: {{ count() }}</p>\n\t<button (click)="increment()">Increment</button>\n` : ''}${emits.map(e => `\t<button (click)="${e.name}.emit()">${e.name}</button>`).join('\n')}
</div>`
			},
			{
				name: `${compName}.component.css`,
				language: 'css',
				content: `.${compName}-container {\n\tpadding: 1rem;\n}`
			}
		];
	} else if (style === 'v16-') {
		return [
			{
				name: `${compName}.component.${ext}`,
				language: isTS ? 'typescript' : 'javascript',
				content: `import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
	selector: 'app-${compName}',
	templateUrl: './${compName}.component.html',
	styleUrls: ['./${compName}.component.css']
})
export class ${name}Component implements OnInit {
${props.map(p => `\t@Input() ${p.name}${isTS ? `: ${p.type}` : ''} = ${p.defaultValue};`).join('\n')}
${emits.map(e => `\t@Output() ${e.name} = new EventEmitter<void>();`).join('\n')}

\tcount = 0;

\tngOnInit() {
\t\tconsole.log('${name} initialized');
\t}

\tincrement() {
\t\tthis.count++;
\t}
}`
			},
			{
				name: `${compName}.component.html`,
				language: 'html',
				content: `<div class="${compName}-container">
	<h1>{{ title }}</h1>
${examples.useTemplateVars ? `\t<p>Count: {{ count }}</p>\n\t<button (click)="increment()">Increment</button>\n` : ''}${emits.map(e => `\t<button (click)="${e.name}.emit()">${e.name}</button>`).join('\n')}
</div>`
			},
			{
				name: `${compName}.component.css`,
				language: 'css',
				content: `.${compName}-container {\n\tpadding: 1rem;\n}`
			}
		];
	} else {
		return [
			{
				name: `${compName}.js`,
				language: 'javascript',
				content: `angular.module('app').component('${compName}', {
	templateUrl: '${compName}.html',
	bindings: {
${props.map(p => `\t\t${p.name}: '<'`).join(',\n')}${emits.length ? ',\n' : ''}${emits.map(e => `\t\t${e.name}: '&'`).join(',\n')}
	},
	controller: function() {
		this.count = 0;
		this.increment = function() {
			this.count++;
		};
		this.$onInit = function() {
			console.log('${name} started');
		};
	}
});`
			},
			{
				name: `${compName}.html`,
				language: 'html',
				content: `<div class="${compName}-container">
	<h1>{{ $ctrl.title }}</h1>
${examples.useTemplateVars ? `\t<p>Count: {{ $ctrl.count }}</p>\n\t<button ng-click="$ctrl.increment()">Increment</button>\n` : ''}${emits.map(e => `\t<button ng-click="$ctrl.${e.name}()">${e.name}</button>`).join('\n')}
</div>`
			}
		];
	}
};

export const generateAngularUsage = (info: ComponentInfo): string => {
	const { name, props, emits, examples } = info;
	const compName = name.toLowerCase();

	const propBindings = props.map(p => `\t[${p.name}]="${p.name}Val"`).join('\n');
	const eventBindings = examples.useEvents 
		? emits.map(e => `\t(${e.name})="on${e.name.charAt(0).toUpperCase() + e.name.slice(1)}($event)"`).join('\n')
		: '';

	return `<!-- Template Usage -->
<app-${compName} 
${propBindings}
${eventBindings}
></app-${compName}>

${examples.useEvents ? `
/* Component Logic */
onEventHandler(event: any) {
\tconsole.log('Angular event captured:', event);
}` : ''}`;
};
