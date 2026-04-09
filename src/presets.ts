import { ComponentInfo } from './types';

export const PRESETS: Record<string, ComponentInfo> = {
	'RoboKitten': {
		name: 'RoboKitten',
		useTypes: true,
		props: [
			{ id: '1', name: 'purrLevel', type: 'number', defaultValue: '5', isRequired: false, description: 'The intensity of the kitten purring' },
			{ id: '2', name: 'isHungry', type: 'boolean', defaultValue: 'false', isRequired: true, description: 'Whether the kitten needs batteries' }
		],
		emits: [
			{ id: '1', name: 'meow' },
			{ id: '2', name: 'lowBattery' }
		],
		examples: {
			useComputed: true,
			useLifecycle: true,
			useTemplateVars: true,
			useDynamicProps: true,
			useEvents: true,
			useRefs: true
		}
	},
	'ChatBox': {
		name: 'ChatBox',
		useTypes: true,
		props: [
			{ id: '1', name: 'messages', type: 'Message[]', defaultValue: '[]', isRequired: true, description: 'List of messages to display' },
			{ id: '2', name: 'username', type: 'string', defaultValue: "'Anonymous'", isRequired: false, description: 'Current user name' }
		],
		emits: [
			{ id: '1', name: 'sendMessage' },
			{ id: '2', name: 'typing' }
		],
		examples: {
			useComputed: true,
			useLifecycle: true,
			useTemplateVars: true,
			useDynamicProps: true,
			useEvents: true,
			useRefs: true
		}
	},
	'DataCard': {
		name: 'DataCard',
		useTypes: false,
		props: [
			{ id: '1', name: 'title', type: 'string', defaultValue: "''", isRequired: true, description: 'Card title' },
			{ id: '2', name: 'elevation', type: 'number', defaultValue: '1', isRequired: false, description: 'Shadow depth' }
		],
		emits: [
			{ id: '1', name: 'click' }
		],
		examples: {
			useComputed: false,
			useLifecycle: true,
			useTemplateVars: true,
			useDynamicProps: false,
			useEvents: true,
			useRefs: false
		}
	}
};
