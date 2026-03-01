import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { heroKPIs, tickerData, capitalFlowArcs } from '../data/mockData';

// Animated counter hook
function useCountUp(target, duration = 2000, decimals = 1) {
    const [value, setValue] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const start = performance.now();
                    const animate = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setValue(+(target * eased).toFixed(decimals));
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
    }, [target, duration, decimals]);

    return [value, ref];
}

function KPICard({ label, value: targetValue, suffix, change, positive, delay }) {
    const [value, ref] = useCountUp(Math.abs(targetValue), 2000, targetValue % 1 === 0 ? 0 : 1);
    return (
        <motion.div
            ref={ref}
            className="glass-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
            style={{ flex: '1 1 200px', minWidth: 200 }}
        >
            <div className="kpi-label">{label}</div>
            <div className="kpi-value" style={{ color: positive ? '#14F0C5' : '#EF4444' }}>
                {targetValue < 0 ? '-' : ''}${value}{suffix}
            </div>
            <div className={`kpi-change ${positive ? 'positive' : 'negative'}`}>
                {change}
            </div>
        </motion.div>
    );
}

function WorldMap() {
    const svgRef = useRef(null);

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;

        // Simple world map outline (simplified)
        // We'll draw arcs between capital flow points
        const width = svg.clientWidth || 800;
        const height = svg.clientHeight || 400;

        // Simple mercator-like projection
        function project([lon, lat]) {
            const x = ((lon + 180) / 360) * width;
            const y = ((90 - lat) / 180) * height;
            return [x, y];
        }

        // Clear existing
        while (svg.firstChild) svg.removeChild(svg.firstChild);

        // Defs for glow
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
        filter.setAttribute('id', 'arcGlow');
        const blur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
        blur.setAttribute('stdDeviation', '3');
        blur.setAttribute('result', 'blur');
        const merge = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
        const mn1 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
        mn1.setAttribute('in', 'blur');
        const mn2 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
        mn2.setAttribute('in', 'SourceGraphic');
        merge.appendChild(mn1);
        merge.appendChild(mn2);
        filter.appendChild(blur);
        filter.appendChild(merge);
        defs.appendChild(filter);
        svg.appendChild(defs);

        // Draw world outline dots (simplified continents)
        const continentPoints = [
            // North America
            [-120, 48], [-105, 48], [-90, 48], [-75, 45], [-70, 42], [-80, 35], [-95, 30], [-105, 32], [-115, 33], [-120, 38],
            [-85, 25], [-90, 20], [-100, 20], [-105, 23],
            // South America
            [-80, 10], [-70, 5], [-60, 0], [-50, -5], [-45, -15], [-48, -22], [-55, -30], [-65, -35], [-70, -30], [-75, -20], [-80, -5],
            // Europe
            [-10, 55], [0, 52], [10, 54], [20, 55], [25, 60], [30, 60], [15, 48], [5, 46], [10, 44], [15, 42],
            // Africa
            [0, 35], [10, 35], [15, 30], [30, 30], [35, 20], [40, 10], [35, 0], [30, -10], [25, -25], [20, -30], [15, -25], [10, -5], [0, 5], [-10, 15], [-15, 25],
            // Asia
            [40, 42], [50, 40], [60, 40], [70, 35], [80, 30], [90, 28], [100, 25], [110, 22], [120, 30], [130, 35], [140, 40], [145, 45],
            [75, 40], [80, 45], [90, 45], [100, 40], [110, 35], [120, 25], [105, 15], [100, 5],
            // Australia
            [115, -25], [120, -18], [135, -15], [145, -20], [150, -28], [145, -35], [135, -33], [125, -30], [115, -28],
        ];

        continentPoints.forEach(([lon, lat]) => {
            const [x, y] = project([lon, lat]);
            const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            dot.setAttribute('cx', x);
            dot.setAttribute('cy', y);
            dot.setAttribute('r', '1.5');
            dot.setAttribute('fill', 'rgba(255,255,255,0.12)');
            svg.appendChild(dot);
        });

        // Draw arcs
        capitalFlowArcs.forEach((arc, i) => {
            const [x1, y1] = project(arc.from);
            const [x2, y2] = project(arc.to);
            const midX = (x1 + x2) / 2;
            const midY = Math.min(y1, y2) - 40 - Math.abs(x2 - x1) * 0.15;

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const d = `M${x1},${y1} Q${midX},${midY} ${x2},${y2}`;
            path.setAttribute('d', d);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', 'url(#arcGrad' + i + ')');
            path.setAttribute('stroke-width', Math.max(1, arc.value / 50));
            path.setAttribute('filter', 'url(#arcGlow)');
            path.setAttribute('opacity', '0.7');

            // Gradient for each arc
            const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
            grad.setAttribute('id', 'arcGrad' + i);
            grad.setAttribute('gradientUnits', 'userSpaceOnUse');
            grad.setAttribute('x1', x1);
            grad.setAttribute('y1', y1);
            grad.setAttribute('x2', x2);
            grad.setAttribute('y2', y2);
            const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop1.setAttribute('offset', '0%');
            stop1.setAttribute('stop-color', '#3B82F6');
            const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop2.setAttribute('offset', '100%');
            stop2.setAttribute('stop-color', '#14F0C5');
            grad.appendChild(stop1);
            grad.appendChild(stop2);
            defs.appendChild(grad);

            // Animate dash
            const len = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2) * 1.5;
            path.setAttribute('stroke-dasharray', len);
            path.setAttribute('stroke-dashoffset', len);
            path.style.animation = `drawArc 2s ${i * 0.3}s var(--ease-premium) forwards`;
            svg.appendChild(path);

            // Endpoint dots
            [project(arc.from), project(arc.to)].forEach(([cx, cy]) => {
                const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                dot.setAttribute('cx', cx);
                dot.setAttribute('cy', cy);
                dot.setAttribute('r', '3');
                dot.setAttribute('fill', '#14F0C5');
                dot.setAttribute('opacity', '0.8');

                const anim = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
                anim.setAttribute('attributeName', 'r');
                anim.setAttribute('values', '3;5;3');
                anim.setAttribute('dur', '3s');
                anim.setAttribute('repeatCount', 'indefinite');
                dot.appendChild(anim);
                svg.appendChild(dot);
            });
        });

        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
      @keyframes drawArc {
        to { stroke-dashoffset: 0; }
      }
    `;
        document.head.appendChild(style);

        return () => {
            if (style.parentNode) style.parentNode.removeChild(style);
        };
    }, []);

    return (
        <svg
            ref={svgRef}
            viewBox="0 0 800 400"
            style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
            preserveAspectRatio="xMidYMid meet"
        />
    );
}

export default function HeroSection() {
    const tickerItems = [...tickerData, ...tickerData]; // duplicate for seamless loop

    return (
        <section style={{ position: 'relative', paddingTop: 80 }}>
            {/* Hero */}
            <div style={{
                position: 'relative',
                minHeight: '70vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                background: 'radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 60%)',
            }}>
                {/* World Map background */}
                <div style={{ position: 'absolute', inset: 0, opacity: 0.6 }}>
                    <WorldMap />
                </div>

                {/* Text */}
                <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '60px 24px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--accent-teal)',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            marginBottom: 16,
                        }}
                    >
                        GEOCAP-X Intelligence Platform
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                            fontWeight: 700,
                            letterSpacing: '-0.04em',
                            lineHeight: 1.1,
                            marginBottom: 20,
                            background: 'linear-gradient(135deg, #fff 0%, #3B82F6 50%, #14F0C5 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        Global Capital Flow<br />Intelligence Engine
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: '1.1rem',
                            color: 'var(--text-secondary)',
                            maxWidth: 600,
                            margin: '0 auto',
                            lineHeight: 1.6,
                        }}
                    >
                        Modeling Event Chains. Predicting Structural Capital Shifts.
                    </motion.p>
                </div>

                {/* KPI Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        position: 'relative',
                        zIndex: 2,
                        display: 'flex',
                        gap: 16,
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        padding: '0 24px',
                        maxWidth: 1100,
                        width: '100%',
                    }}
                >
                    {heroKPIs.map((kpi, i) => (
                        <KPICard key={kpi.label} {...kpi} delay={0.6 + i * 0.1} />
                    ))}
                </motion.div>
            </div>

            {/* Ticker */}
            <div className="ticker-bar" style={{ marginTop: 40 }}>
                <div className="ticker-track">
                    {tickerItems.map((item, i) => (
                        <span key={i} className="ticker-item">
                            <span className="label">{item.label}</span>
                            <span className="value">{item.value}</span>
                            <span className={item.positive ? 'positive' : 'negative'}>{item.change}</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
