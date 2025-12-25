import React from 'react';
import { MousePointer2, Pen, StickyNote, Square, Circle } from 'lucide-react';
import useStore from '../store/useStore';

const Toolbar = () => {
    const { tool, setTool } = useStore();

    const tools = [
        { id: 'select', icon: MousePointer2, label: 'Select' },
        { id: 'pen', icon: Pen, label: 'Pen' },
        { id: 'note', icon: StickyNote, label: 'Note' },
        { id: 'shape-rect', icon: Square, label: 'Rectangle' },
        { id: 'shape-circle', icon: Circle, label: 'Circle' },
    ];

    return (
        <div style={{
            position: 'absolute',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
            padding: '8px',
            backgroundColor: 'var(--surface-color)',
            borderRadius: 'var(--radius-full)',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-color)',
            zIndex: 100,
        }}>
            {tools.map((t) => (
                <button
                    key={t.id}
                    onClick={() => setTool(t.id)}
                    title={t.label}
                    style={{
                        padding: '10px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: tool === t.id ? 'var(--accent-color)' : 'transparent',
                        color: tool === t.id ? '#fff' : 'var(--text-secondary)',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <t.icon size={20} />
                </button>
            ))}
        </div>
    );
};

export default Toolbar;
