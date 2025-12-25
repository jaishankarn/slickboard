import { create } from 'zustand';

const useStore = create((set) => ({
    // Canvas State
    elements: [],
    yElements: null, // Reference to Yjs map
    awareness: null, // Reference to Yjs awareness

    setElements: (elements) => set({ elements }),

    addElement: (element) => set((state) => {
        if (state.yElements) {
            state.yElements.set(element.id, element);
        }
        return { elements: [...state.elements, element] };
    }),

    updateElement: (id, updates) => set((state) => {
        const el = state.elements.find((e) => e.id === id);
        if (!el) return {};
        const updatedEl = { ...el, ...updates };

        if (state.yElements) {
            state.yElements.set(id, updatedEl);
        }

        return {
            elements: state.elements.map((e) => (e.id === id ? updatedEl : e)),
        };
    }),

    removeElement: (id) => set((state) => {
        if (state.yElements) {
            state.yElements.delete(id);
        }
        return {
            elements: state.elements.filter((el) => el.id !== id),
        };
    }),

    // Meta State (Countdown, etc)
    meta: { countdown: null }, // { endTime: number }
    yMeta: null,
    setMeta: (updates) => set((state) => {
        const newMeta = { ...state.meta, ...updates };
        if (state.yMeta) {
            Object.entries(updates).forEach(([key, value]) => {
                state.yMeta.set(key, value);
            });
        }
        return { meta: newMeta };
    }),

    // User State
    userName: `User ${Math.floor(Math.random() * 1000)}`,
    setUserName: (name) => set({ userName: name }),

    // Drawing State
    currentPath: null, // { id, type: 'path', points: [], color }
    startPath: (path) => set({ currentPath: path }),
    updatePath: (point) => set((state) => ({
        currentPath: state.currentPath
            ? { ...state.currentPath, points: [...state.currentPath.points, point] }
            : null,
    })),
    endPath: () => set((state) => {
        if (!state.currentPath) return {};
        return {
            elements: [...state.elements, state.currentPath],
            currentPath: null,
        };
    }),

    // Tool State
    tool: 'select', // select, pen, note, shape
    setTool: (tool) => set({ tool }),

    // Properties State
    color: '#ffffff', // Default color for new elements
    setColor: (color) => set({ color }),

    // Selection State
    selectedId: null,
    selectElement: (id) => set({ selectedId: id }),

    // View State (Pan/Zoom)
    view: { x: 0, y: 0, zoom: 1 },
    setView: (view) => set({ view }),
    updateView: (updates) => set((state) => ({ view: { ...state.view, ...updates } })),
}));

export default useStore;
