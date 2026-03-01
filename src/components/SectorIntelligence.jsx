import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { sectorCards } from '../data/mockData';

function Sparkline({ data, color, width = 120, height = 36 }) {
    const canvasRef = useRef(null);
    const [drawn, setDrawn] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || drawn) return;
        const ctx = canvas.getContext('2d');
        canvas.width = width * 2;
        canvas.height = height * 2;
        ctx.scale(2, 2);

        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        const step = width / (data.length - 1);

        // Gradient fill
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, color + '40');
        grad.addColorStop(1, color + '00');

        ctx.beginPath();
        ctx.moveTo(0, height);
        data.forEach((v, i) => {
            const x = i * step;
            const y = height - ((v - min) / range) * (height * 0.8) - height * 0.1;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.fillStyle = grad;
        ctx.fill();

        // Line
        ctx.beginPath();
        data.forEach((v, i) => {
            const x = i * step;
            const y = height - ((v - min) / range) * (height * 0.8) - height * 0.1;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        setDrawn(true);
    }, [data, color, width, height, drawn]);

    return <canvas ref={canvasRef} style={{ width, height }} />;
}

function RiskMeter({ value, color }) {
    const [animValue, setAnimValue] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setAnimValue(value), 300);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div ref={ref} style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
                width: `${animValue}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${color}, ${value > 60 ? '#EF4444' : '#F5A623'})`,
                borderRadius: 2,
                transition: 'width 1.2s cubic-bezier(0.16,1,0.3,1)',
                boxShadow: `0 0 8px ${color}40`,
            }} />
        </div>
    );
}

function AnimatedCounter({ target, suffix = '' }) {
    const [value, setValue] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const start = performance.now();
                    const animate = (now) => {
                        const progress = Math.min((now - start) / 1500, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setValue(Math.round(target * eased));
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);

    return <span ref={ref} className="mono">{value}{suffix}</span>;
}

function SectorCard({ card, index }) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            className="gradient-border-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                flex: '1 1 320px',
                minWidth: 280,
                cursor: 'pointer',
                transform: hovered ? 'translateY(-4px) scale(1.01)' : 'translateY(0) scale(1)',
                transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)',
                boxShadow: hovered ? `0 12px 40px ${card.color}20` : 'none',
            }}
        >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 4 }}>{card.name}</div>
                    <div className={`kpi-change ${card.positive ? 'positive' : 'negative'}`} style={{ fontSize: '0.8rem' }}>
                        {card.change}
                    </div>
                </div>
                <div style={{
                    padding: '4px 10px', borderRadius: 6,
                    background: `${card.color}15`, border: `1px solid ${card.color}30`,
                    fontSize: '0.7rem', fontWeight: 600, color: card.color,
                    fontFamily: 'var(--font-mono)',
                }}>
                    {card.momentum}
                </div>
            </div>

            {/* Sparkline */}
            <div style={{ marginBottom: 16 }}>
                <Sparkline data={card.sparkline} color={card.color} width={280} height={40} />
            </div>

            {/* Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <div>
                    <div className="kpi-label" style={{ marginBottom: 4 }}>Capital Score</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: card.color }}>
                        <AnimatedCounter target={card.score} />
                    </div>
                </div>
                <div>
                    <div className="kpi-label" style={{ marginBottom: 4 }}>Confidence</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-blue)' }}>
                        <AnimatedCounter target={card.confidence} suffix="%" />
                    </div>
                </div>
                <div>
                    <div className="kpi-label" style={{ marginBottom: 4 }}>Risk</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: card.risk > 60 ? '#EF4444' : '#F5A623' }}>
                        <AnimatedCounter target={card.risk} />
                    </div>
                </div>
            </div>

            {/* Risk Meter */}
            <div style={{ marginTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Risk Exposure</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{card.risk}/100</span>
                </div>
                <RiskMeter value={card.risk} color={card.color} />
            </div>
        </motion.div>
    );
}

export default function SectorIntelligence() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Sector Intelligence</h2>
                    <p className="section-subtitle">Real-Time Capital Attraction Scoring & Momentum Analysis</p>
                </motion.div>

                <div style={{
                    display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 32,
                }}>
                    {sectorCards.map((card, i) => (
                        <SectorCard key={card.name} card={card} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
