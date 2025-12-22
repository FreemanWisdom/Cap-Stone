import React, { useState, useEffect, useRef } from 'react';

const ScrollableTimePicker = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Helpers
    const pad = (n) => n.toString().padStart(2, '0');

    // Parse time string (handles both "HH:mm" and "hh:mm AA")
    const parseTime = (val) => {
        const now = new Date();
        if (!val) {
            let h = now.getHours();
            const m = now.getMinutes();
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12;
            h = h ? h : 12; // the hour '0' should be '12'
            return { hour: h, minute: m, ampm };
        }

        // Try parsing 12h format "01:30 PM"
        if (val.includes(' ')) {
            const [time, ampm] = val.split(' ');
            const [h, m] = time.split(':').map(Number);
            return { hour: h, minute: m, ampm };
        }

        // Fallback for 24h format "13:30" (legacy data)
        const [h24, m] = val.split(':').map(Number);
        const ampm = h24 >= 12 ? 'PM' : 'AM';
        let h = h24 % 12;
        h = h ? h : 12;
        return { hour: h, minute: m, ampm };
    };

    const { hour, minute, ampm } = parseTime(value);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const hours = Array.from({ length: 12 }, (_, i) => i + 1);
    const minutes = Array.from({ length: 60 }, (_, i) => i);
    const ampms = ['AM', 'PM'];

    const updateTime = (newH, newM, newAmpm) => {
        onChange(`${pad(newH)}:${pad(newM)} ${newAmpm}`);
    };

    return (
        <div className="time-picker-container" ref={dropdownRef} style={{ position: 'relative' }}>
            {/* Trigger Input */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="time-trigger"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.05)',
                    color: value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    minWidth: '110px',
                    justifyContent: 'space-between'
                }}
            >
                <span>{`${pad(hour)}:${pad(minute)} ${ampm}`}</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>🕒</span>
            </div>

            {/* Dropdown */}
            {isOpen && (
                <div className="glass-panel time-dropdown animate-slide-up" style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    zIndex: 100,
                    display: 'flex',
                    height: '220px',
                    width: '220px',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-glass)'
                }}>
                    {/* Hours Column */}
                    <div className="time-col" style={{ flex: 1, overflowY: 'auto', borderRight: '1px solid var(--border-color)', scrollbarWidth: 'thin' }}>
                        <div style={{ padding: '0.5rem', textAlign: 'center', fontWeight: 'bold', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, background: 'var(--bg-glass)', backdropFilter: 'blur(10px)' }}>Hr</div>
                        {hours.map(h => (
                            <div
                                key={h}
                                onClick={() => updateTime(h, minute, ampm)}
                                style={{
                                    padding: '0.5rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    background: h === hour ? 'var(--primary-color)' : 'transparent',
                                    color: h === hour ? 'white' : 'var(--text-primary)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {pad(h)}
                            </div>
                        ))}
                    </div>

                    {/* Minutes Column */}
                    <div className="time-col" style={{ flex: 1, overflowY: 'auto', borderRight: '1px solid var(--border-color)', scrollbarWidth: 'thin' }}>
                        <div style={{ padding: '0.5rem', textAlign: 'center', fontWeight: 'bold', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, background: 'var(--bg-glass)', backdropFilter: 'blur(10px)' }}>Min</div>
                        {minutes.map(m => (
                            <div
                                key={m}
                                onClick={() => updateTime(hour, m, ampm)}
                                style={{
                                    padding: '0.5rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    background: m === minute ? 'var(--primary-color)' : 'transparent',
                                    color: m === minute ? 'white' : 'var(--text-primary)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {pad(m)}
                            </div>
                        ))}
                    </div>

                    {/* AM/PM Column */}
                    <div className="time-col" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '0.5rem', textAlign: 'center', fontWeight: 'bold', borderBottom: '1px solid var(--border-color)' }}>A/P</div>
                        {ampms.map(ap => (
                            <div
                                key={ap}
                                onClick={() => updateTime(hour, minute, ap)}
                                style={{
                                    padding: '1rem 0.5rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: ap === ampm ? 'var(--primary-color)' : 'transparent',
                                    color: ap === ampm ? 'white' : 'var(--text-primary)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {ap}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ScrollableTimePicker;
