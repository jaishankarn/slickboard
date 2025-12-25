import { useEffect, useState } from 'react';
import * as Y from 'yjs';
import { WebrtcProvider } from 'y-webrtc';
import useStore from './useStore';
import randomColor from 'randomcolor';

const useYjs = () => {
    const { elements, addElement, updateElement, removeElement, setElements } = useStore();
    const [provider, setProvider] = useState(null);
    const [awareness, setAwareness] = useState(null);

    useEffect(() => {
        // Get room name from hash or generate one
        const hash = window.location.hash.replace('#', '');
        const roomName = hash || 'slickboard-demo';
        if (!hash) {
            window.location.hash = roomName;
        }

        const ydoc = new Y.Doc();
        const webrtcProvider = new WebrtcProvider(roomName, ydoc, {
            signaling: [
                'wss://signaling.yjs.dev',
                'wss://y-webrtc-signaling-eu.herokuapp.com',
                'wss://y-webrtc-signaling-us.herokuapp.com'
            ],
        });

        setProvider(webrtcProvider);
        setAwareness(webrtcProvider.awareness);

        const yElements = ydoc.getMap('elements');
        const yMeta = ydoc.getMap('meta');

        // Sync initial state from Yjs to Store
        setElements(Array.from(yElements.values()));
        useStore.setState({
            meta: yMeta.toJSON(),
            yElements,
            yMeta,
            awareness: webrtcProvider.awareness
        });

        // Listen for Yjs changes and update Store
        yElements.observe((event) => {
            setElements(Array.from(yElements.values()));
        });

        yMeta.observe((event) => {
            useStore.setState({ meta: yMeta.toJSON() });
        });

        // Store -> Yjs sync is tricky with Zustand if we don't want loops.
        // For now, we'll update Yjs directly in the store actions (refactoring needed)
        // OR we can expose a way to update Yjs from the hook.
        // Better approach: Refactor useStore to wrap Yjs updates.
        // But to keep it simple, I'll attach yElements to the window or store for access.
        // Awareness (Cursors)
        const myColor = randomColor();

        const updateAwareness = () => {
            const { userName } = useStore.getState();
            webrtcProvider.awareness.setLocalStateField('user', {
                name: userName,
                color: myColor,
                point: { x: 0, y: 0 },
            });
        };

        updateAwareness();

        // Subscribe to store changes to update awareness name
        const unsub = useStore.subscribe((state, prevState) => {
            if (state.userName !== prevState.userName) {
                webrtcProvider.awareness.setLocalStateField('user', {
                    ...webrtcProvider.awareness.getLocalState().user,
                    name: state.userName,
                });
            }
        });

        return () => {
            unsub();
            webrtcProvider.destroy();
            ydoc.destroy();
        };
    }, []);

    return { provider, awareness };
};

export default useYjs;
