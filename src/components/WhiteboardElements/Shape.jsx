import React from 'react';

const Shape = ({ element }) => {
    const { x, y, width, height, color, shapeType } = element;

    if (shapeType === 'circle') {
        return (
            <ellipse
                cx={x + width / 2}
                cy={y + height / 2}
                rx={width / 2}
                ry={height / 2}
                fill={color}
                stroke="var(--border-color)"
                strokeWidth={2}
            />
        );
    }

    // Default to rectangle
    return (
        <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill={color}
            stroke="var(--border-color)"
            strokeWidth={2}
            rx={8}
            ry={8}
        />
    );
};

export default Shape;
