import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';

const HANDLE_SIZE = 12; // Increased size
const HANDLE_OFFSET = HANDLE_SIZE / 2;

const SelectionOverlay = () => {
    const { selectedId, elements, updateElement, view } = useStore();
    const selectedElement = elements.find((el) => el.id === selectedId);

    if (!selectedElement || selectedElement.type === 'path') return null;

    const { x, y, width, height, id } = selectedElement;

    // Handles: nw, ne, sw, se
    const handleResize = (e, direction) => {
        e.stopPropagation();
        e.preventDefault(); // Prevent default drag behavior
        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = width;
        const startHeight = height;
        const startElementX = x;
        const startElementY = y;

        const onMove = (moveEvent) => {
            moveEvent.preventDefault();
            const deltaX = (moveEvent.clientX - startX) / view.zoom;
            const deltaY = (moveEvent.clientY - startY) / view.zoom;

            let newWidth = startWidth;
            let newHeight = startHeight;
            let newX = startElementX;
            let newY = startElementY;

            if (direction.includes('e')) newWidth = Math.max(10, startWidth + deltaX);
            if (direction.includes('s')) newHeight = Math.max(10, startHeight + deltaY);
            if (direction.includes('w')) {
                newWidth = Math.max(10, startWidth - deltaX);
                newX = startElementX + deltaX;
            }
            if (direction.includes('n')) {
                newHeight = Math.max(10, startHeight - deltaY);
                newY = startElementY + deltaY;
            }

            updateElement(id, { x: newX, y: newY, width: newWidth, height: newHeight });
        };

        const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
    };

    return (
        <>
            {/* Bounding Box */}
            <rect
                x={x}
                y={y}
                width={width}
                height={height}
                fill="none"
                stroke="var(--accent-color)"
                strokeWidth={1}
                pointerEvents="none"
            />

            {/* Resize Handles - pointerEvents="auto" is critical here because SVG container has none */}
            {/* NW */}
            <rect
                x={x - HANDLE_OFFSET}
                y={y - HANDLE_OFFSET}
                width={HANDLE_SIZE}
                height={HANDLE_SIZE}
                fill="white"
                stroke="var(--accent-color)"
                strokeWidth={1}
                style={{ cursor: 'nwse-resize' }}
                pointerEvents="auto"
                onPointerDown={(e) => handleResize(e, 'nw')}
            />
            {/* NE */}
            <rect
                x={x + width - HANDLE_OFFSET}
                y={y - HANDLE_OFFSET}
                width={HANDLE_SIZE}
                height={HANDLE_SIZE}
                fill="white"
                stroke="var(--accent-color)"
                strokeWidth={1}
                style={{ cursor: 'nesw-resize' }}
                pointerEvents="auto"
                onPointerDown={(e) => handleResize(e, 'ne')}
            />
            {/* SW */}
            <rect
                x={x - HANDLE_OFFSET}
                y={y + height - HANDLE_OFFSET}
                width={HANDLE_SIZE}
                height={HANDLE_SIZE}
                fill="white"
                stroke="var(--accent-color)"
                strokeWidth={1}
                style={{ cursor: 'nesw-resize' }}
                pointerEvents="auto"
                onPointerDown={(e) => handleResize(e, 'sw')}
            />
            {/* SE */}
            <rect
                x={x + width - HANDLE_OFFSET}
                y={y + height - HANDLE_OFFSET}
                width={HANDLE_SIZE}
                height={HANDLE_SIZE}
                fill="white"
                stroke="var(--accent-color)"
                strokeWidth={1}
                style={{ cursor: 'nwse-resize' }}
                pointerEvents="auto"
                onPointerDown={(e) => handleResize(e, 'se')}
            />
        </>
    );
};

export default SelectionOverlay;
