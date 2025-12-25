import React from 'react';
import useStore from '../../store/useStore';

const StickyNote = ({ element }) => {
    const { x, y, width, height, color, text, id } = element;
    const { updateElement } = useStore();

    return (
        <g transform={`translate(${x}, ${y})`}>
            {/* Shadow/Background */}
            <rect
                width={width}
                height={height}
                fill={color}
                rx={4}
                ry={4}
                stroke="rgba(0,0,0,0.1)"
                strokeWidth={1}
                style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.2))' }}
            />

            {/* Text Content */}
            <foreignObject width={width} height={height} x={0} y={0}>
                <textarea
                    value={text || ''}
                    onChange={(e) => updateElement(id, { text: e.target.value })}
                    style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        background: 'transparent',
                        resize: 'none',
                        outline: 'none',
                        padding: '12px',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '16px',
                        color: '#333', // Sticky notes usually have dark text on light bg
                        lineHeight: '1.5',
                        overflow: 'hidden',
                    }}
                    placeholder="Type here..."
                />
            </foreignObject>
        </g>
    );
};

export default StickyNote;
