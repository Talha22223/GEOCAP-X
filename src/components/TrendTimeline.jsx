import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { timelineEvents } from '../data/mockData';

const categoryStyles = {
    war: { color: '#EF4444', icon: '⚔' },
    policy: { color: '#8B5CF6', icon: '📋' },
    tech: { color: '#3B82F6', icon: '🔬' },
    crisis: { color: '#F5A623', icon: '⚠' },
};

export default function TrendTimeline() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [selectedIdx, setSelectedIdx] = useState(null);

    return (
        <section className="section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Structural Trend Timeline</h2>
                    <p className="section-subtitle">Macro Event Sequence Analysis — 2020–2025</p>
                </motion.div>

                <div style={{
                    overflowX: 'auto',
                    marginTop: 40,
                    paddingBottom: 20,
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        position: 'relative',
                        minWidth: timelineEvents.length * 200,
                        padding: '60px 40px 0',
                    }}>
                        {/* Main horizontal line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={isInView ? { scaleX: 1 } : {}}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                position: 'absolute',
                                top: 100,
                                left: 40,
                                right: 40,
                                height: 2,
                                background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-purple), var(--accent-teal))',
                                transformOrigin: 'left',
                                boxShadow: '0 0 15px var(--accent-blue-glow)',
                            }}
                        />

                        {timelineEvents.map((event, i) => {
                            const style = categoryStyles[event.category];
                            const isSelected = selectedIdx === i;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    style={{
                                        flex: '0 0 200px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        cursor: 'pointer',
                                        position: 'relative',
                                    }}
                                    onClick={() => setSelectedIdx(isSelected ? null : i)}
                                >
                                    {/* Year */}
                                    <div style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.8rem',
                                        color: style.color,
                                        fontWeight: 600,
                                        marginBottom: 8,
                                    }}>
                                        {event.year}
                                    </div>

                                    {/* Title */}
                                    <div style={{
                                        fontSize: '0.8rem',
                                        fontWeight: 600,
                                        textAlign: 'center',
                                        marginBottom: 12,
                                        color: isSelected ? 'white' : 'var(--text-secondary)',
                                        transition: 'color 0.3s',
                                        lineHeight: 1.3,
                                    }}>
                                        {event.title}
                                    </div>

                                    {/* Node */}
                                    <div style={{
                                        width: isSelected ? 20 : 14,
                                        height: isSelected ? 20 : 14,
                                        borderRadius: '50%',
                                        background: style.color,
                                        border: `2px solid ${style.color}`,
                                        boxShadow: isSelected ? `0 0 20px ${style.color}80` : `0 0 8px ${style.color}30`,
                                        transition: 'all 0.3s ease',
                                        zIndex: 2,
                                        marginBottom: 16,
                                    }} />

                                    {/* Expanded detail */}
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            height: isSelected ? 'auto' : 0,
                                            opacity: isSelected ? 1 : 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        style={{
                                            overflow: 'hidden',
                                            maxWidth: 180,
                                        }}
                                    >
                                        <div className="glass-card" style={{
                                            padding: 12,
                                            fontSize: '0.75rem',
                                            color: 'var(--text-secondary)',
                                            lineHeight: 1.5,
                                            borderColor: style.color + '30',
                                        }}>
                                            <span style={{ marginRight: 4 }}>{style.icon}</span>
                                            {event.description}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Category Legend */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1 }}
                    style={{
                        display: 'flex', gap: 20, justifyContent: 'center', marginTop: 24,
                        fontSize: '0.75rem', color: 'var(--text-muted)',
                    }}
                >
                    {Object.entries(categoryStyles).map(([cat, s]) => (
                        <span key={cat} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
