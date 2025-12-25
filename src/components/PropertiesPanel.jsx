import React from 'react';
import useStore from '../store/useStore';

const colors = [
    '#ffffff', // White
    '#fef3c7', // Yellow (Note default)
    '#bfdbfe', // Blue
    '#bbf7d0', // Green
    '#fecaca', // Red
    '#e9d5ff', // Purple
    '#1e1e1e', // Dark
];

const PropertiesPanel = () => {
    const { color, setColor } = useStore();

    return (
        <div style={{
            position: 'absolute',
            top: '24px',
            left: '24px',
            padding: '12px',
            backgroundColor: 'var(--surface-color)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            zIndex: 100,
        }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>Color</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {colors.map((c) => (
                    <button
                        key={c}
                        onClick={() => setColor(c)}
                        style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            backgroundColor: c,
                            border: color === c ? '2px solid var(--accent-color)' : '1px solid var(--border-color)',
                            cursor: 'pointer',
                            transition: 'transform 0.1s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                ))}
            </div>

            <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '4px 0' }} />

            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>Your Name</span>
            <input
                type="text"
                value={useStore((state) => state.userName)}
                onChange={(e) => useStore.getState().setUserName(e.target.value)}
                style={{
                    width: '100%',
                    padding: '6px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                    outline: 'none',
                }}
                placeholder="Enter name"
            />
        </div>
    );
};

export default PropertiesPanel;
