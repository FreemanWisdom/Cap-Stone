import React, { useState, useRef, useEffect } from 'react';

const CategorySelect = ({ value, onChange, categories }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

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

    const handleSelect = (cat) => {
        onChange(cat);
        setIsOpen(false);
    };

    return (
        <div className="category-select-container" ref={dropdownRef} style={{ position: 'relative' }}>
            {/* Trigger Button */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.05)',
                    color: value ? 'var(--primary-color)' : 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    minWidth: '120px',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                }}
                className="hover-scale"
            >
                <span style={{ fontWeight: value ? 600 : 400 }}>{value || 'Category'}</span>
                <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>▼</span>
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="glass-panel animate-slide-up" style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    zIndex: 100,
                    minWidth: '160px',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-glass)',
                    padding: '0.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem'
                }}>
                    <div
                        onClick={() => handleSelect("")}
                        style={{
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            color: 'var(--text-secondary)',
                            fontSize: '0.85rem'
                        }}
                        className="dropdown-item"
                    >
                        None
                    </div>
                    {categories.map((cat) => (
                        <div
                            key={cat}
                            onClick={() => handleSelect(cat)}
                            style={{
                                padding: '0.5rem',
                                borderRadius: 'var(--radius-sm)',
                                cursor: 'pointer',
                                background: value === cat ? 'var(--bg-input)' : 'transparent',
                                color: value === cat ? 'var(--primary-color)' : 'var(--text-primary)',
                                fontWeight: value === cat ? 600 : 400,
                                fontSize: '0.9rem',
                                transition: 'all 0.2s'
                            }}
                            className="dropdown-item hover-scale-sm"
                        >
                            {cat}
                        </div>
                    ))}
                    {categories.length === 0 && (
                        <div style={{ padding: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem', fontStyle: 'italic' }}>
                            No categories found. Add one in Settings.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CategorySelect;
