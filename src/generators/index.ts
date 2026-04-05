import { ComponentInfo, Framework, GeneratedFile } from '../types';
import { generateReact, generateReactUsage } from './react';
import { generateVue, generateVueUsage } from './vue';
import { generateAngular, generateAngularUsage } from './angular';
import { generateSvelte, generateSvelteUsage } from './svelte';
import { generateSolid, generateSolidUsage } from './solid';
import { generateWebComponents, generateWebUsage } from './webcomponents';

export const getFrameworkCode = (info: ComponentInfo, framework: Framework, subStyle: string): GeneratedFile[] => {
	switch (framework) {
		case 'react':
			return generateReact(info, subStyle as any);
		case 'vue':
			return generateVue(info, subStyle as any);
		case 'angular':
			return generateAngular(info, subStyle);
		case 'svelte':
			return generateSvelte(info, subStyle);
		case 'solid':
			return generateSolid(info);
		case 'web':
			return generateWebComponents(info, subStyle);
		default:
			return [{
				name: `${info.name}.txt`,
				language: 'text',
				content: `// Generator for ${framework} (${subStyle}) coming soon!\n\nexport const ${info.name} = () => {};`
			}];
	}
};

export const getFrameworkUsage = (info: ComponentInfo, framework: Framework): string => {
	switch (framework) {
		case 'react':
			return generateReactUsage(info);
		case 'vue':
			return generateVueUsage(info);
		case 'angular':
			return generateAngularUsage(info);
		case 'svelte':
			return generateSvelteUsage(info);
		case 'solid':
			return generateSolidUsage(info);
		case 'web':
			return generateWebUsage(info);
		default:
			return `<!-- Usage for ${framework} coming soon! -->`;
	}
};

export const getFrameworkStyles = (framework: Framework): string[] => {
	switch (framework) {
		case 'react': return ['function', 'class'];
		case 'vue': return ['composition', 'options'];
		case 'angular': return ['v17+', 'v16-', 'AngularJS'];
		case 'svelte': return ['Svelte 5', 'Svelte 4'];
		case 'solid': return ['Functional'];
		case 'web': return ['Standard', 'Lit'];
		default: return [];
	}
};
