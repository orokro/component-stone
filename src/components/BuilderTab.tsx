import React from 'react';
import { ComponentInfo, Prop, Emit } from '../types';
import { Settings, Plus, Trash2, Code, Zap, Info } from 'lucide-react';

interface Props {
	info: ComponentInfo;
	setInfo: React.Dispatch<React.SetStateAction<ComponentInfo>>;
}

export const BuilderTab: React.FC<Props> = ({ info, setInfo }) => {
	const updateGeneral = (field: keyof ComponentInfo, value: any) => {
		setInfo(prev => ({ ...prev, [field]: value }));
	};

	const updateProp = (id: string, field: keyof Prop, value: any) => {
		setInfo(prev => ({
			...prev,
			props: prev.props.map(p => p.id === id ? { ...p, [field]: value } : p)
		}));
	};

	const addProp = () => {
		const newProp: Prop = {
			id: Math.random().toString(36).substr(2, 9),
			name: `new_prop_${info.props.length + 1}`,
			type: 'string',
			defaultValue: "''",
			isRequired: false,
			description: ''
		};
		setInfo(prev => ({ ...prev, props: [...prev.props, newProp] }));
	};

	const removeProp = (id: string) => {
		setInfo(prev => ({ ...prev, props: prev.props.filter(p => p.id !== id) }));
	};

	const updateEmit = (id: string, name: string) => {
		setInfo(prev => ({
			...prev,
			emits: prev.emits.map(e => e.id === id ? { ...e, name } : e)
		}));
	};

	const addEmit = () => {
		const newEmit: Emit = {
			id: Math.random().toString(36).substr(2, 9),
			name: `onEvent${info.emits.length + 1}`
		};
		setInfo(prev => ({ ...prev, emits: [...prev.emits, newEmit] }));
	};

	const removeEmit = (id: string) => {
		setInfo(prev => ({ ...prev, emits: prev.emits.filter(e => e.id !== id) }));
	};

	const updateExample = (field: keyof ComponentInfo['examples'], value: boolean) => {
		setInfo(prev => ({
			...prev,
			examples: { ...prev.examples, [field]: value }
		}));
	};

	return (
		<div className="builder-form">
			<section className="form-section">
				<h2><Settings size={20} /> General Info</h2>
				<div className="input-group">
					<label>Component Name</label>
					<input 
						type="text" 
						className="text-input" 
						value={info.name} 
						onChange={(e) => updateGeneral('name', e.target.value)}
					/>
				</div>
				<div className="input-group">
					<label className="checkbox-group">
						<input 
							type="checkbox" 
							checked={info.useTypes} 
							onChange={(e) => updateGeneral('useTypes', e.target.checked)}
						/>
						<span>Use Typescript</span>
					</label>
				</div>
			</section>

			<section className="form-section">
				<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
					<h2><Code size={20} /> Props</h2>
					<button className="btn-icon btn-add" onClick={addProp}><Plus size={20} /></button>
				</div>
				<div className="dynamic-list">
					{info.props.map((p, i) => (
						<div key={p.id} className="dynamic-row">
							<input 
								type="text" 
								className="text-input" 
								placeholder="Name" 
								value={p.name} 
								onChange={(e) => updateProp(p.id, 'name', e.target.value)}
							/>
							<input 
								type="text" 
								className="text-input" 
								placeholder="Type" 
								value={p.type} 
								onChange={(e) => updateProp(p.id, 'type', e.target.value)}
							/>
							<input 
								type="text" 
								className="text-input" 
								placeholder="Default" 
								value={p.defaultValue} 
								onChange={(e) => updateProp(p.id, 'defaultValue', e.target.value)}
							/>
							<label className="checkbox-group" style={{ justifyContent: 'center' }}>
								<input 
									type="checkbox" 
									checked={p.isRequired} 
									onChange={(e) => updateProp(p.id, 'isRequired', e.target.checked)}
								/>
								<span style={{ fontSize: '10px' }}>Req?</span>
							</label>
							<button className="btn-icon btn-remove" onClick={() => removeProp(p.id)}><Trash2 size={16} /></button>
						</div>
					))}
				</div>
			</section>

			<section className="form-section">
				<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
					<h2><Zap size={20} /> Emits / Events</h2>
					<button className="btn-icon btn-add" onClick={addEmit}><Plus size={20} /></button>
				</div>
				<div className="dynamic-list">
					{info.emits.map((e) => (
						<div key={e.id} className="dynamic-row" style={{ gridTemplateColumns: '1fr 40px' }}>
							<input 
								type="text" 
								className="text-input" 
								placeholder="Event Name" 
								value={e.name} 
								onChange={(val) => updateEmit(e.id, val.target.value)}
							/>
							<button className="btn-icon btn-remove" onClick={() => removeEmit(e.id)}><Trash2 size={16} /></button>
						</div>
					))}
				</div>
			</section>

			<section className="form-section">
				<h2><Info size={20} /> Example Features</h2>
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
					<label className="checkbox-group">
						<input type="checkbox" checked={info.examples.useComputed} onChange={e => updateExample('useComputed', e.target.checked)} />
						<span>Show Computed / Memoized</span>
					</label>
					<label className="checkbox-group">
						<input type="checkbox" checked={info.examples.useLifecycle} onChange={e => updateExample('useLifecycle', e.target.checked)} />
						<span>Show Life Cycle Events</span>
					</label>
					<label className="checkbox-group">
						<input type="checkbox" checked={info.examples.useTemplateVars} onChange={e => updateExample('useTemplateVars', e.target.checked)} />
						<span>Show Template Vars (State)</span>
					</label>
					<label className="checkbox-group">
						<input type="checkbox" checked={info.examples.useDynamicProps} onChange={e => updateExample('useDynamicProps', e.target.checked)} />
						<span>Show Dynamic Props Usage</span>
					</label>
					<label className="checkbox-group">
						<input type="checkbox" checked={info.examples.useEvents} onChange={e => updateExample('useEvents', e.target.checked)} />
						<span>Show Event Usage</span>
					</label>
					<label className="checkbox-group">
						<input type="checkbox" checked={info.examples.useRefs} onChange={e => updateExample('useRefs', e.target.checked)} />
						<span>Show Template Refs</span>
					</label>
				</div>
			</section>
		</div>
	);
};
