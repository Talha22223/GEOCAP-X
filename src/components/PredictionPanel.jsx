import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { predictionNarrative } from '../data/mockData';

function TypewriterText({ text, keywords, speed = 20, delay = 0 }) {
    const [displayed, setDisplayed] = useState('');
    const [started, setStarted] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        // Strip markdown bold markers for display
        const cleanText = text.replace(/\*\*/g, '');
        let i = 0;
        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                i++;
                setDisplayed(cleanText.slice(0, i));
                if (i >= cleanText.length) clearInterval(interval);
            }, speed);
            return () => clearInterval(interval);
        }, delay);
        return () => clearTimeout(timer);
    }, [started, text, speed, delay]);

    // Highlight keywords
    const highlightKeywords = (str) => {
        if (!str) return str;
        let result = str;
        const parts = [];
        let remaining = result;

        // Sort keywords by length DESC so longer phrases match first
        const sortedKeywords = [...keywords].sort((a, b) => b.length - a.length);

        // Simple approach: split and mark
        const regex = new RegExp(`(${sortedKeywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
        const matches = remaining.split(regex);

        return matches.map((part, i) => {
            const isKeyword = sortedKeywords.some(k => k.toLowerCase() === part.toLowerCase());
            if (isKeyword) {
                // Determine color by content type
                let color = 'var(--accent-teal)';
                if (part.includes('$') || part.includes('%') || part.includes('/')) color = 'var(--accent-gold)';
                if (part.toLowerCase().includes('risk') || part.includes('-$') || part.includes('-3')) color = '#EF4444';
                if (part.toLowerCase().includes('defense') || part.toLowerCase().includes('ai') || part.toLowerCase().includes('semiconductor')) color = 'var(--accent-blue)';
                return (
                    <span key={i} style={{
                        color,
                        fontWeight: 600,
                        textShadow: `0 0 20px ${color}30`,
                    }}>
                        {part}
                    </span>
                );
            }
            return part;
        });
    };

    return (
        <span ref={ref}>
            {highlightKeywords(displayed)}
            {started && displayed.length < text.replace(/\*\*/g, '').length && (
                <span style={{
                    display: 'inline-block',
                    width: 2,
                    height: '1em',
                    background: 'var(--accent-teal)',
                    marginLeft: 2,
                    verticalAlign: 'text-bottom',
                    animation: 'blink 0.8s step-end infinite',
                }} />
            )}
        </span>
    );
}

function ConfidenceMeter({ value }) {
    const [animValue, setAnimValue] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimValue(value), 500);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div ref={ref} style={{ marginTop: 24 }}>
            <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8,
            }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Prediction Confidence
                </span>
                <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 700,
                    color: value > 80 ? '#14F0C5' : value > 60 ? '#F5A623' : '#EF4444',
                }}>
                    {animValue}%
                </span>
            </div>
            <div style={{
                width: '100%', height: 6, background: 'rgba(255,255,255,0.06)',
                borderRadius: 3, overflow: 'hidden',
            }}>
                <div style={{
                    width: `${animValue}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #3B82F6, #14F0C5)',
                    borderRadius: 3,
                    transition: 'width 1.5s cubic-bezier(0.16,1,0.3,1)',
                    boxShadow: '0 0 12px rgba(20,240,197,0.3)',
                }} />
            </div>
        </div>
    );
}

export default function PredictionPanel() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="section" ref={ref}>
            <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Predictive Intelligence</h2>
                    <p className="section-subtitle">AI-Generated Strategic Narrative & Confidence Assessment</p>
                </motion.div>

                <motion.div
                    className="glass-card"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        marginTop: 24,
                        maxWidth: 900,
                        position: 'relative',
                        overflow: 'hidden',
                        padding: 32,
                    }}
                >
                    {/* Subtle gradient bg */}
                    <div style={{
                        position: 'absolute', inset: 0, opacity: 0.4,
                        background: 'radial-gradient(ellipse at 30% 20%, rgba(59,130,246,0.1) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(20,240,197,0.06) 0%, transparent 50%)',
                        pointerEvents: 'none',
                    }} />

                    {/* Header */}
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24,
                        }}>
                            <div style={{
                                width: 8, height: 8, borderRadius: '50%',
                                background: '#14F0C5',
                                boxShadow: '0 0 10px rgba(20,240,197,0.5)',
                                animation: 'pulse-dot 2s ease-in-out infinite',
                            }} />
                            <span style={{
                                fontSize: '0.75rem', fontFamily: 'var(--font-mono)',
                                color: 'var(--accent-teal)', letterSpacing: '0.12em', textTransform: 'uppercase',
                            }}>
                                {predictionNarrative.title}
                            </span>
                        </div>

                        {/* Narrative paragraphs */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                            {predictionNarrative.paragraphs.map((p, i) => (
                                <div key={i} style={{
                                    fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8,
                                    position: 'relative', paddingLeft: 16,
                                    borderLeft: '2px solid rgba(59,130,246,0.15)',
                                }}>
                                    <TypewriterText
                                        text={p}
                                        keywords={predictionNarrative.keywords}
                                        speed={15}
                                        delay={i * 3000}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Confidence Meter */}
                        <ConfidenceMeter value={predictionNarrative.confidence} />

                        {/* Footer */}
                        <div style={{
                            marginTop: 24, paddingTop: 16,
                            borderTop: '1px solid var(--border-subtle)',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            flexWrap: 'wrap', gap: 12,
                        }}>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                                Model: GEOCAP-X Predictive Engine v4.2
                            </span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                                Generated: {new Date().toISOString().split('T')[0]}
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
