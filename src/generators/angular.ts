import { ComponentInfo } from '../types';

export const generateAngular = (info: ComponentInfo, style: string): string => {
	const { name, useTypes, props, emits, examples } = info;
	const isTS = useTypes;

	if (style === 'v17+') {
		// Modern Angular with Signals
		return `@Component({
	selector: 'app-${name.toLowerCase()}',
	standalone: true,
	template: \`
		<div class="${name.toLowerCase()}-container">
			<h1>{{ title() }}</h1>
${examples.useTemplateVars ? `\t\t\t<p>Count: {{ count() }}</p>\n\t\t\t<button (click)="increment()">Increment</button>\n` : ''}${emits.map(e => `\t\t\t<button (click)="${e.name}.emit()">${e.name}</button>`).join('\n')}
		</div>
	\`
})
export class ${name}Component {
${props.map(p => `\t${p.name} = input${isTS ? `<${p.type}>` : ''}(${p.defaultValue});`).join('\n')}
${emits.map(e => `\t${e.name} = output();`).join('\n')}

${examples.useTemplateVars ? `\tcount = signal(0);\n` : ''}${examples.useComputed ? `\tcomputedValue = computed(() => 'computed result');\n` : ''}
${examples.useLifecycle ? `\tconstructor() {\n\t\tafterNextRender(() => console.log('${name} rendered'));\n\t}\n` : ''}
	increment() {
		this.count.update(c => c + 1);
	}
}`;
	} else if (style === 'v16-') {
		// Classic Angular
		return `@Component({
	selector: 'app-${name.toLowerCase()}',
	template: \`
		<div class="${name.toLowerCase()}-container">
			<h1>{{ title }}</h1>
${examples.useTemplateVars ? `\t\t\t<p>Count: {{ count }}</p>\n\t\t\t<button (click)="increment()">Increment</button>\n` : ''}${emits.map(e => `\t\t\t<button (click)="${e.name}.emit()">${e.name}</button>`).join('\n')}
		</div>
	\`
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
}`;
	} else {
		// AngularJS
		return `angular.module('app').component('${name.toLowerCase()}', {
	template: \`
		<div class="${name.toLowerCase()}-container">
			<h1>{{ $ctrl.title }}</h1>
${examples.useTemplateVars ? `\t\t\t<p>Count: {{ $ctrl.count }}</p>\n\t\t\t<button ng-click="$ctrl.increment()">Increment</button>\n` : ''}${emits.map(e => `\t\t\t<button ng-click="$ctrl.${e.name}()">${e.name}</button>`).join('\n')}
		</div>
	\`,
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
});`;
	}
};

export const generateAngularUsage = (info: ComponentInfo): string => {
	const { name, props } = info;
	return `<app-${name.toLowerCase()} 
${props.map(p => `\t[${p.name}]="${p.name}Val"`).join('\n')}
></app-${name.toLowerCase()}>`;
};
