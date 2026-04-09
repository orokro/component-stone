export interface Prop {
	id: string;
	name: string;
	type: string;
	defaultValue: string;
	isRequired: boolean;
	description: string;
}

export interface Emit {
	id: string;
	name: string;
}

export interface ExampleData {
	useComputed: boolean;
	useLifecycle: boolean;
	useTemplateVars: boolean;
	useDynamicProps: boolean;
	useEvents: boolean;
	useRefs: boolean;
}

export interface ComponentInfo {
	name: string;
	useTypes: boolean;
	props: Prop[];
	emits: Emit[];
	examples: ExampleData;
}

export type Framework = 'builder' | 'react' | 'vue' | 'angular' | 'svelte' | 'solid' | 'web';

export interface Theme {
	id: string;
	name: string;
	isDark: boolean;
	primary: string;
	secondary: string;
}

export interface GeneratedFile {
	name: string;
	language: string;
	content: string;
}

export const THEMES: Theme[] = [
	{ id: 'light-clean', name: 'Clean Light', isDark: false, primary: '#00ABAE', secondary: '#8963CF' },
	{ id: 'dark-neon', name: 'Neon Night', isDark: true, primary: '#00ABAE', secondary: '#A5E63F' },
	{ id: 'lime-punch', name: 'Lime Punch', isDark: false, primary: '#A5E63F', secondary: '#8963CF' },
	{ id: 'purple-rain', name: 'Purple Rain', isDark: true, primary: '#8963CF', secondary: '#00ABAE' }
];
