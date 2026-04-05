import React, { useState, useEffect } from 'react';
import { ComponentInfo, Framework, Theme } from '../types';
import { getFrameworkCode, getFrameworkUsage, getFrameworkStyles } from '../generators';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, prism } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface Props {
	info: ComponentInfo;
	framework: Framework;
	theme: Theme;
}

export const FrameworkTab: React.FC<Props> = ({ info, framework, theme }) => {
	const styles = getFrameworkStyles(framework);
	const [activeStyle, setActiveStyle] = useState(styles[0]);

	useEffect(() => {
		setActiveStyle(styles[0]);
	}, [framework]);

	const files = getFrameworkCode(info, framework, activeStyle);
	const usage = getFrameworkUsage(info, framework);

	const syntaxTheme = theme.isDark ? vscDarkPlus : prism;

	return (
		<div className="code-container">
			<div className="sub-styles-nav">
				{styles.map(s => (
					<button 
						key={s} 
						className={`sub-style-btn ${activeStyle === s ? 'active' : ''}`}
						onClick={() => setActiveStyle(s)}
					>
						{s}
					</button>
				))}
			</div>

			{files.map((file, idx) => (
				<div className="code-block" key={file.name + idx}>
					<div className="code-header">
						<h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
							<span style={{ 
								fontSize: '10px', 
								padding: '2px 6px', 
								backgroundColor: 'var(--color-purple)', 
								color: 'white', 
								borderRadius: '4px' 
							}}>
								{file.language.toUpperCase()}
							</span>
							{file.name}
						</h3>
					</div>
					<SyntaxHighlighter 
						language={file.language} 
						style={syntaxTheme}
						customStyle={{ margin: 0, padding: '1.5rem', fontSize: '0.9rem' }}
					>
						{file.content}
					</SyntaxHighlighter>
				</div>
			))}

			<div className="code-block">
				<div className="code-header">
					<h3>EXAMPLE USAGE</h3>
				</div>
				<SyntaxHighlighter 
					language="tsx" 
					style={syntaxTheme}
					customStyle={{ margin: 0, padding: '1.5rem', fontSize: '0.9rem' }}
				>
					{usage}
				</SyntaxHighlighter>
			</div>
		</div>
	);
};
