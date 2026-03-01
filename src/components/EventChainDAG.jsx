import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { dagNodes, dagEdges, dagCategoryColors } from '../data/mockData';

export default function EventChainDAG() {
    const containerRef = useRef(null);
    const svgRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: '-100px' });
    const [selectedNode, setSelectedNode] = useState(null);
    const [animationPhase, setAnimationPhase] = useState(0);

    useEffect(() => {
        if (isInView) {
            const t1 = setTimeout(() => setAnimationPhase(1), 300);
            const t2 = setTimeout(() => setAnimationPhase(2), 800);
            const t3 = setTimeout(() => setAnimationPhase(3), 1200);
            return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
        }
    }, [isInView]);

    const nodeDescriptions = {
        geo1: 'Escalation in Eastern Europe drives defense spending surge and energy supply disruption across NATO allies.',
        geo2: 'Houthi attacks on Red Sea shipping routes disrupt 12% of global trade, spiking shipping costs 300%.',
        pol1: 'Federal Reserve signals rate pivot, triggering capital reallocation from fixed income to equities.',
        pol2: 'EU Carbon Border Adjustment Mechanism Phase 2 forces $50B in green capital flow restructuring.',
        pol3: 'Beijing announces ¥2.1T stimulus targeting semiconductor self-sufficiency and tech infrastructure.',
        mkt1: 'Defense stocks rally 34% YTD. Lockheed, Rheinmetall, BAE Systems lead sector rotation.',
        mkt2: 'Brent crude spikes to $95 on supply disruption. LNG demand surge in European markets.',
        mkt3: 'Foundry capacity constraints tighten. Lead times extend to 26 weeks for advanced nodes.',
        cap1: 'Institutional capital flows into defense ETFs and direct equity. $42B net inflow detected.',
        cap2: 'Energy sector attracts $28B in new allocations. Renewables + upstream oil both benefit.',
        cap3: 'Semiconductor foundry investments reach $67B. TSMC Arizona, Samsung Taylor, Intel Ohio lead.',
    };

    const W = 780;
    const H = 500;

    return (
        <section className="section" ref={containerRef}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Event Chain Intelligence</h2>
                    <p className="section-subtitle">Directed Acyclic Graph — Causal Propagation Analysis</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    style={{ display: 'flex', gap: 20, marginTop: 32, flexWrap: 'wrap' }}
                >
                    {/* DAG SVG */}
                    <div className="glass-card" style={{ flex: '1 1 600px', padding: 0, overflow: 'hidden', minHeight: 500 }}>
                        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
                            <defs>
                                <filter id="nodeGlow">
                                    <feGaussianBlur stdDeviation="6" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                                <filter id="edgeGlow">
                                    <feGaussianBlur stdDeviation="2" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                                <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                                    <path d="M0,0 L8,3 L0,6" fill="rgba(59,130,246,0.5)" />
                                </marker>
                            </defs>

                            {/* Edges */}
                            {dagEdges.map((edge, i) => {
                                const src = dagNodes.find(n => n.id === edge.source);
                                const tgt = dagNodes.find(n => n.id === edge.target);
                                if (!src || !tgt) return null;
                                const midX = (src.x + tgt.x) / 2;
                                const midY = (src.y + tgt.y) / 2 + (Math.random() - 0.5) * 20;

                                return (
                                    <g key={`edge-${i}`}>
                                        <path
                                            d={`M${src.x},${src.y} Q${midX},${midY} ${tgt.x},${tgt.y}`}
                                            fill="none"
                                            stroke={dagCategoryColors[src.category]}
                                            strokeWidth="1.5"
                                            strokeOpacity={animationPhase >= 2 ? 0.5 : 0}
                                            markerEnd="url(#arrowhead)"
                                            filter="url(#edgeGlow)"
                                            style={{
                                                transition: 'stroke-opacity 0.8s ease',
                                                strokeDasharray: 200,
                                                strokeDashoffset: animationPhase >= 2 ? 0 : 200,
                                                transitionProperty: 'stroke-dashoffset, stroke-opacity',
                                                transitionDuration: '1.5s',
                                                transitionDelay: `${i * 0.08}s`,
                                            }}
                                        />
                                        {/* Moving particle along edge */}
                                        {animationPhase >= 3 && (
                                            <circle r="2" fill={dagCategoryColors[src.category]} opacity="0.8">
                                                <animateMotion
                                                    dur={`${2 + i * 0.3}s`}
                                                    repeatCount="indefinite"
                                                    path={`M${src.x},${src.y} Q${midX},${midY} ${tgt.x},${tgt.y}`}
                                                />
                                            </circle>
                                        )}
                                    </g>
                                );
                            })}

                            {/* Nodes */}
                            {dagNodes.map((node, i) => {
                                const color = dagCategoryColors[node.category];
                                const isSelected = selectedNode === node.id;
                                return (
                                    <g
                                        key={node.id}
                                        style={{
                                            cursor: 'pointer',
                                            opacity: animationPhase >= 1 ? 1 : 0,
                                            transform: animationPhase >= 1 ? 'scale(1)' : 'scale(0.5)',
                                            transformOrigin: `${node.x}px ${node.y}px`,
                                            transition: `all 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s`,
                                        }}
                                        onClick={() => setSelectedNode(isSelected ? null : node.id)}
                                    >
                                        {/* Glow ring */}
                                        <circle
                                            cx={node.x} cy={node.y} r={isSelected ? 38 : 32}
                                            fill="none"
                                            stroke={color}
                                            strokeWidth="1"
                                            opacity={isSelected ? 0.6 : 0.2}
                                            filter="url(#nodeGlow)"
                                            style={{ transition: 'all 0.3s ease' }}
                                        />
                                        {/* Node bg */}
                                        <circle
                                            cx={node.x} cy={node.y} r="28"
                                            fill="rgba(16,16,26,0.85)"
                                            stroke={color}
                                            strokeWidth={isSelected ? 2 : 1}
                                            opacity="0.9"
                                            style={{ transition: 'all 0.3s ease' }}
                                        />
                                        {/* Label */}
                                        {node.label.split('\n').map((line, li) => (
                                            <text
                                                key={li}
                                                x={node.x} y={node.y + (li - 0.5) * 12 + 2}
                                                textAnchor="middle"
                                                fill="white"
                                                fontSize="8"
                                                fontFamily="var(--font-sans)"
                                                fontWeight="500"
                                            >
                                                {line}
                                            </text>
                                        ))}
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Category Legend */}
                        <div style={{
                            position: 'absolute', bottom: 16, left: 16,
                            display: 'flex', gap: 16, fontSize: '0.7rem', color: 'var(--text-secondary)',
                        }}>
                            {Object.entries(dagCategoryColors).map(([cat, color]) => (
                                <span key={cat} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Detail Panel */}
                    <div className="glass-card" style={{ flex: '0 0 280px', minWidth: 260 }}>
                        <div style={{
                            fontSize: '0.75rem', color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)',
                            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16,
                        }}>
                            Event Detail
                        </div>

                        {selectedNode ? (
                            <motion.div
                                key={selectedNode}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div style={{
                                    fontSize: '1rem', fontWeight: 600, marginBottom: 8,
                                    color: dagCategoryColors[dagNodes.find(n => n.id === selectedNode)?.category],
                                }}>
                                    {dagNodes.find(n => n.id === selectedNode)?.label.replace('\n', ' ')}
                                </div>
                                <div style={{
                                    fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6,
                                }}>
                                    {nodeDescriptions[selectedNode]}
                                </div>
                                <div style={{
                                    marginTop: 16, padding: '8px 12px', borderRadius: 8,
                                    background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)',
                                    fontSize: '0.75rem', color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)',
                                }}>
                                    Category: {dagNodes.find(n => n.id === selectedNode)?.category}
                                </div>
                            </motion.div>
                        ) : (
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                Click on any node in the graph to view event analysis and causal chain details.
                            </div>
                        )}

                        <div style={{
                            marginTop: 24, paddingTop: 16,
                            borderTop: '1px solid var(--border-subtle)',
                            fontSize: '0.75rem', color: 'var(--text-muted)',
                        }}>
                            <div style={{ marginBottom: 8, fontWeight: 600, color: 'var(--text-secondary)' }}>
                                Propagation Chain
                            </div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', lineHeight: 2 }}>
                                Geopolitical Event → Policy Response → Market Impact → Capital Reallocation
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
