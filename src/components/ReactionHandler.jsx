import React, { useEffect, useState, useCallback } from 'react';
import useStore from '../store/useStore';

const EMOJIS = ['🔥', '👍', '🎉', '🚀', '❤️', '😂'];

const ReactionHandler = () => {
    const { awareness } = useStore();
    const [reactions, setReactions] = useState([]);

    // Add a local reaction and broadcast it
    const triggerReaction = useCallback(() => {
        if (!awareness) return;

        const { user } = awareness.getLocalState();
        if (!user || !user.point) return;

        const reaction = {
            id: Date.now() + Math.random(),
            emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
            x: user.point.x,
            y: user.point.y,
            timestamp: Date.now(),
        };

        // Broadcast via awareness (using a transient field)
        awareness.setLocalStateField('reaction', reaction);

        // Add to local state immediately
        addReaction(reaction);

        // Clear the reaction field after a bit so it doesn't stick
        setTimeout(() => {
            awareness.setLocalStateField('reaction', null);
        }, 100);
    }, [awareness]);

    const addReaction = (reaction) => {
        setReactions((prev) => [...prev, reaction]);
        // Remove after animation
        setTimeout(() => {
            setReactions((prev) => prev.filter((r) => r.id !== reaction.id));
        }, 2000);
    };

    // Listen for remote reactions
    useEffect(() => {
        if (!awareness) return;

        const onChange = ({ added, updated, removed }) => {
            const states = awareness.getStates();

            // Check for new reactions in updated states
            updated.forEach((clientId) => {
                if (clientId === awareness.clientID) return; // Skip self (handled locally)

                const state = states.get(clientId);
                if (state && state.reaction) {
                    // Check if this reaction is new (timestamp check or just trust the event)
                    // Since we clear the reaction field quickly, we can assume any non-null reaction is new
                    addReaction(state.reaction);
                }
            });
        };

        awareness.on('change', onChange);
        return () => awareness.off('change', onChange);
    }, [awareness]);

    // Listen for '/' key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === '/' && !e.repeat && document.activeElement.tagName !== 'TEXTAREA') {
                e.preventDefault();
                triggerReaction();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [triggerReaction]);

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden', zIndex: 200 }}>
            {reactions.map((r) => (
                <div
                    key={r.id}
                    style={{
                        position: 'absolute',
                        left: r.x,
                        top: r.y,
                        fontSize: '32px',
                        animation: 'floatUp 2s ease-out forwards',
                        userSelect: 'none',
                    }}
                >
                    {r.emoji}
                </div>
            ))}
            <style>{`
        @keyframes floatUp {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
          20% { transform: translate(-50%, -150%) scale(1.2); opacity: 1; }
          100% { transform: translate(-50%, -400%) scale(1); opacity: 0; }
        }
      `}</style>
        </div>
    );
};

export default ReactionHandler;
