import React from 'react';

const FreehandPath = ({ element }) => {
    const { points, color, strokeWidth } = element;

    // Convert points to SVG path data
    // points is array of {x, y}
    // M x0 y0 L x1 y1 L x2 y2 ...

    if (!points || points.length === 0) return null;

    const d = points.reduce((acc, point, i) => {
        return acc + (i === 0 ? 'M' : 'L') + `${point.x} ${point.y} `;
    }, '');

    return (
        <path
            d={d}
            stroke={color}
            strokeWidth={strokeWidth || 3}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    );
};

export default FreehandPath;
