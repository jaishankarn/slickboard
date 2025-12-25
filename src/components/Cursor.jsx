import React from 'react';
import { MousePointer2 } from 'lucide-react';

const Cursor = ({ name, color }) => {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
            }}
        >
            <MousePointer2 fill={color} color={color} size={24} />
            <div
                style={{
                    backgroundColor: color,
                    color: '#fff',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    marginTop: '4px',
                    fontWeight: 'bold',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.2)', // Add shadow for visibility
                    border: '1px solid rgba(255,255,255,0.2)', // Add subtle border
                    textShadow: '0 1px 1px rgba(0,0,0,0.2)', // Text shadow
                }}
            >
                {name}
            </div>
        </div>
    );
};

export default Cursor;
