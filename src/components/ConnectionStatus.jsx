import React, { useEffect, useState } from 'react';
import useStore from '../store/useStore';

const ConnectionStatus = () => {
    const { awareness } = useStore();
    const [peerCount, setPeerCount] = useState(0);

    useEffect(() => {
        if (!awareness) return;

        const updatePeers = () => {
            // Subtract 1 for self
            setPeerCount(Math.max(0, awareness.getStates().size - 1));
        };

        updatePeers();
        awareness.on('change', updatePeers);

        return () => {
            awareness.off('change', updatePeers);
        };
    }, [awareness]);

    return (
        <div style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            padding: '8px 12px',
            backgroundColor: 'var(--surface-color)',
            borderRadius: 'var(--radius-full)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            zIndex: 100,
        }}>
            <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: peerCount > 0 ? 'var(--accent-color)' : '#ef4444', // Green (Blue) if peers, Red if alone
                boxShadow: peerCount > 0 ? '0 0 8px var(--accent-color)' : 'none',
            }} />
            <span>{peerCount > 0 ? `${peerCount} Peer${peerCount === 1 ? '' : 's'}` : 'Offline / Alone'}</span>
        </div>
    );
};

export default ConnectionStatus;
