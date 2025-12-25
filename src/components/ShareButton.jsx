import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';

const ShareButton = () => {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <button
            onClick={handleShare}
            style={{
                position: 'absolute',
                top: '24px',
                right: '200px', // Left of CountdownWidget
                padding: '10px 16px',
                backgroundColor: 'var(--accent-color)',
                color: '#fff',
                borderRadius: 'var(--radius-full)',
                boxShadow: 'var(--shadow-md)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                zIndex: 100,
                fontWeight: 600,
                fontSize: '14px',
                transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            {copied ? <Check size={16} /> : <Share2 size={16} />}
            {copied ? 'Copied!' : 'Share'}
        </button>
    );
};

export default ShareButton;
