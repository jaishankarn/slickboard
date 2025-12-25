import React, { useEffect, useState } from 'react';
import useStore from '../store/useStore';
import Cursor from './Cursor';

const Collaborators = () => {
    const { awareness } = useStore();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        if (!awareness) return;

        const updateUsers = () => {
            const states = awareness.getStates();
            const activeUsers = Array.from(states.entries())
                .filter(([clientId, state]) => clientId !== awareness.clientID && state.user)
                .map(([clientId, state]) => ({
                    clientId,
                    ...state.user,
                }));
            setUsers(activeUsers);
        };

        updateUsers();
        awareness.on('change', updateUsers);

        return () => {
            awareness.off('change', updateUsers);
        };
    }, [awareness]);

    return (
        <>
            {users.map((user) => (
                <div
                    key={user.clientId}
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        transform: `translate(${user.point.x}px, ${user.point.y}px)`,
                        transition: 'transform 0.1s linear',
                        pointerEvents: 'none',
                        zIndex: 50,
                    }}
                >
                    <Cursor name={user.name} color={user.color} />
                </div>
            ))}
        </>
    );
};

export default Collaborators;
