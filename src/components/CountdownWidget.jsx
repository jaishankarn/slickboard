import React, { useEffect, useState } from 'react';
import { Timer, Play, RotateCcw } from 'lucide-react';
import useStore from '../store/useStore';

const CountdownWidget = () => {
    const { meta, setMeta } = useStore();
    const [timeLeft, setTimeLeft] = useState(null);
    const [isExpired, setIsExpired] = useState(false);

    useEffect(() => {
        if (!meta.countdown || !meta.countdown.endTime) {
            setTimeLeft(null);
            setIsExpired(false);
            return;
        }

        const interval = setInterval(() => {
            const now = Date.now();
            const remaining = Math.max(0, Math.ceil((meta.countdown.endTime - now) / 1000));

            setTimeLeft(remaining);

            if (remaining === 0) {
                setIsExpired(true);
            } else {
                setIsExpired(false);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [meta.countdown]);

    const startTimer = (minutes) => {
        const endTime = Date.now() + minutes * 60 * 1000;
        setMeta({ countdown: { endTime } });
    };

    const resetTimer = () => {
        setMeta({ countdown: null });
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            padding: '16px',
            backgroundColor: 'var(--surface-color)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            zIndex: 100,
            minWidth: '160px',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                <Timer size={16} />
                <span style={{ fontSize: '12px', fontWeight: 600 }}>TIMER</span>
            </div>

            {timeLeft !== null ? (
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: '32px',
                        fontWeight: 'bold',
                        fontVariantNumeric: 'tabular-nums',
                        color: isExpired ? 'var(--danger-color)' : 'var(--text-primary)'
                    }}>
                        {formatTime(timeLeft)}
                    </div>
                    {isExpired && (
                        <div style={{ color: 'var(--danger-color)', fontWeight: 'bold', fontSize: '14px', marginTop: '4px' }}>
                            PENCIL'S DOWN!
                        </div>
                    )}
                    <button
                        onClick={resetTimer}
                        style={{
                            marginTop: '12px',
                            padding: '6px 12px',
                            backgroundColor: 'var(--surface-hover)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                    >
                        <RotateCcw size={12} /> Reset
                    </button>
                </div>
            ) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 5, 10].map((min) => (
                        <button
                            key={min}
                            onClick={() => startTimer(min)}
                            style={{
                                padding: '8px 12px',
                                backgroundColor: 'var(--surface-hover)',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '14px',
                                fontWeight: 500,
                            }}
                        >
                            {min}m
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CountdownWidget;
