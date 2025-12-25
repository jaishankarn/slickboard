import React, { useRef, useEffect } from 'react';
import useStore from '../store/useStore';
import FreehandPath from './WhiteboardElements/FreehandPath';
import StickyNote from './WhiteboardElements/StickyNote';
import Shape from './WhiteboardElements/Shape';
import Collaborators from './Collaborators';
import SelectionOverlay from './SelectionOverlay';

const Canvas = () => {
    const { view, updateView, tool, startPath, updatePath, endPath, currentPath, elements, addElement, color, selectElement, selectedId, awareness } = useStore();
    const canvasRef = useRef(null);

    // Helper to get canvas coordinates
    const getCanvasPoint = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left - view.x) / view.zoom,
            y: (e.clientY - rect.top - view.y) / view.zoom,
        };
    };

    const handlePointerDown = (e) => {
        const point = getCanvasPoint(e);

        if (tool === 'select') {
            // Simple hit testing (reverse order to select top-most)
            const clickedElement = [...elements].reverse().find((el) => {
                if (el.type === 'path') return false; // Skip paths for now
                return (
                    point.x >= el.x &&
                    point.x <= el.x + el.width &&
                    point.y >= el.y &&
                    point.y <= el.y + el.height
                );
            });

            if (clickedElement) {
                selectElement(clickedElement.id);
            } else {
                selectElement(null);
            }
        } else if (tool === 'pen') {
            startPath({
                id: Date.now().toString(),
                type: 'path',
                points: [point],
                color: color,
                strokeWidth: 3,
            });
        } else if (tool === 'note') {
            addElement({
                id: Date.now().toString(),
                type: 'note',
                x: point.x - 100, // Center on click
                y: point.y - 100,
                width: 200,
                height: 200,
                color: '#fef3c7', // Default yellow
                text: '',
            });
        } else if (tool === 'shape-rect') {
            addElement({
                id: Date.now().toString(),
                type: 'shape',
                shapeType: 'rect',
                x: point.x - 75,
                y: point.y - 50,
                width: 150,
                height: 100,
                color: color, // Use selected color
            });
        } else if (tool === 'shape-circle') {
            addElement({
                id: Date.now().toString(),
                type: 'shape',
                shapeType: 'circle',
                x: point.x - 50,
                y: point.y - 50,
                width: 100,
                height: 100,
                color: color, // Use selected color
            });
        }
    };

    const handlePointerMove = (e) => {
        const point = getCanvasPoint(e);

        // Update local cursor awareness
        if (awareness) {
            awareness.setLocalStateField('user', {
                ...awareness.getLocalState().user,
                point: { x: e.clientX, y: e.clientY }, // Screen coords for cursor
            });
        }

        if (currentPath) {
            updatePath(point);
        }
    };

    const handlePointerUp = () => {
        if (currentPath) {
            endPath();
        }
    };

    // Handle Wheel for Pan (and Zoom later)
    useEffect(() => {
        const handleWheel = (e) => {
            e.preventDefault();
            // If ctrlKey is pressed, zoom. Otherwise, pan.
            if (e.ctrlKey || e.metaKey) {
                const zoomSensitivity = 0.001;
                const newZoom = Math.max(0.1, Math.min(5, view.zoom - e.deltaY * zoomSensitivity));
                // Zoom towards pointer could be implemented here, but centering for now
                updateView({ zoom: newZoom });
            } else {
                updateView({
                    x: view.x - e.deltaX,
                    y: view.y - e.deltaY,
                });
            }
        };

        const canvas = canvasRef.current;
        if (canvas) {
            canvas.addEventListener('wheel', handleWheel, { passive: false });
        }
        return () => {
            if (canvas) {
                canvas.removeEventListener('wheel', handleWheel);
            }
        };
    }, [view, updateView]);

    return (
        <div
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                cursor: tool === 'select' ? 'default' : 'crosshair',
                backgroundColor: 'var(--bg-color)',
                backgroundImage: 'radial-gradient(var(--border-color) 1px, transparent 1px)',
                backgroundSize: '20px 20px', // Grid dots
                backgroundPosition: `${view.x}px ${view.y} px`, // Move grid with pan
                touchAction: 'none', // Prevent browser handling of gestures
            }}
        >
            <svg
                style={{
                    transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
                    transformOrigin: '0 0',
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none', // Allow events to pass through to container
                    overflow: 'visible',
                }}
            >
                {elements.map((el) => {
                    if (el.type === 'path') return <FreehandPath key={el.id} element={el} />;
                    if (el.type === 'note') return <StickyNote key={el.id} element={el} />;
                    if (el.type === 'shape') return <Shape key={el.id} element={el} />;
                    return null;
                })}
                {currentPath && <FreehandPath element={currentPath} />}

                {/* Selection Overlay */}
                <SelectionOverlay />

                {/* Real Collaborators */}
                <Collaborators />
            </svg>
        </div>
    );
};

export default Canvas;
