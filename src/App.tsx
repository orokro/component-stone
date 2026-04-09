import React, { useState, useEffect } from 'react';
import { ComponentInfo, Framework, THEMES, Theme, Prop, Emit } from './types';
import { PRESETS } from './presets';
import { Layout, Palette, Settings, Code, Sparkles, Plus, Trash2, Check, ExternalLink } from 'lucide-react';
import './App.css';
import { BuilderTab } from './components/BuilderTab';
import { FrameworkTab } from './components/FrameworkTab';

const DEFAULT_COMPONENT: ComponentInfo = {
	name: 'MyComponent',
	useTypes: true,
	props: [{ id: '1', name: 'title', type: 'string', defaultValue: "''", isRequired: true, description: '' }],
	emits: [{ id: '1', name: 'click' }],
	examples: {
		useComputed: true,
		useLifecycle: true,
		useTemplateVars: true,
		useDynamicProps: true,
		useEvents: true,
		useRefs: true
	}
};

const App: React.FC = () => {
	const [info, setInfo] = useState<ComponentInfo>(DEFAULT_COMPONENT);
	const [activeTab, setActiveTab] = useState<Framework>('builder');
	const [activeTheme, setActiveTheme] = useState<Theme>(THEMES[0]);
	const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', activeTheme.isDark ? 'dark' : 'light');
		// Apply custom colors if needed
	}, [activeTheme]);

	const loadPreset = (name: string) => {
		setInfo(PRESETS[name]);
		setSelectedPreset(name);
	};

	return (
		<div className="app-container">
			<header className="header">
				<div className="logo">
					<Sparkles size={24} fill="var(--color-teal)" />
					ROSETTA STONE
				</div>
				<nav className="tabs-nav">
					{(['builder', 'react', 'vue', 'angular', 'svelte', 'solid', 'web'] as Framework[]).map(tab => (
						<button
							key={tab}
							className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
							onClick={() => setActiveTab(tab)}
						>
							{tab === 'builder' ? <Settings size={18} /> : <Code size={18} />}
							{tab.charAt(0).toUpperCase() + tab.slice(1)}
						</button>
					))}
				</nav>
			</header>

			<aside className="sidebar snazzy-scrollbar">
				<div className="sidebar-section">
					<h3>Presets</h3>
					<div className="preset-list">
						{Object.keys(PRESETS).map(name => (
							<button
								key={name}
								className={`preset-item ${selectedPreset === name ? 'active' : ''}`}
								onClick={() => loadPreset(name)}
							>
								{name}
							</button>
						))}
					</div>
				</div>
				<div className="sidebar-section">
					<h3>Themes</h3>
					<div className="theme-list">
						{THEMES.map(theme => (
							<button
								key={theme.id}
								className={`theme-item ${activeTheme.id === theme.id ? 'active' : ''}`}
								onClick={() => setActiveTheme(theme)}
							>
								<div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
									<div style={{ 
										width: 12, height: 12, borderRadius: '50%', 
										backgroundColor: theme.primary,
										border: '1px solid var(--color-border)'
									}} />
									{theme.name}
								</div>
							</button>
						))}
					</div>
				</div>
			</aside>

			<main className="main-content snazzy-scrollbar">
				{activeTab === 'builder' ? (
					<BuilderTab info={info} setInfo={setInfo} />
				) : (
					<FrameworkTab info={info} framework={activeTab} theme={activeTheme} />
				)}
			</main>
		</div>
	);
};

export default App;
