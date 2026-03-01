import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { sankeyNodes, sankeyLinks } from '../data/mockData';

// Simple Sankey layout implementation (no d3-sankey to keep it cleaner)
function computeSankeyLayout(nodes, links, width, height) {
    const padding = 40;
    const nodeWidth = 18;
    const nodePadding = 12;

    // Determine depth of each node
    const nodeMap = new Map();
    nodes.forEach((n, i) => nodeMap.set(i, { ...n, index: i, depth: -1, sourceLinks: [], targetLinks: [] }));
    links.forEach(l => {
        nodeMap.get(l.source).sourceLinks.push(l);
        nodeMap.get(l.target).targetLinks.push(l);
    });

    // BFS for depth
    const sources = [];
    nodeMap.forEach(n => {
        if (n.targetLinks.length === 0) { n.depth = 0; sources.push(n); }
    });
    const queue = [...sources];
    while (queue.length) {
        const n = queue.shift();
        n.sourceLinks.forEach(l => {
            const t = nodeMap.get(l.target);
            if (t.depth < n.depth + 1) {
                t.depth = n.depth + 1;
                queue.push(t);
            }
        });
    }

    const maxDepth = Math.max(...[...nodeMap.values()].map(n => n.depth));
    const colWidth = (width - padding * 2 - nodeWidth) / Math.max(maxDepth, 1);

    // Position nodes
    const columns = {};
    nodeMap.forEach(n => {
        if (!columns[n.depth]) columns[n.depth] = [];
        columns[n.depth].push(n);
    });

    // Compute node values
    nodeMap.forEach(n => {
        const srcVal = n.sourceLinks.reduce((s, l) => s + l.value, 0);
        const tgtVal = n.targetLinks.reduce((s, l) => s + l.value, 0);
        n.value = Math.max(srcVal, tgtVal);
    });

    const totalHeight = height - padding * 2;

    Object.entries(columns).forEach(([depth, col]) => {
        const totalValue = col.reduce((s, n) => s + n.value, 0);
        const scale = (totalHeight - (col.length - 1) * nodePadding) / totalValue;
        let y = padding;
        col.forEach(n => {
            n.x = padding + n.depth * colWidth;
            n.y = y;
            n.height = Math.max(n.value * scale, 4);
            y += n.height + nodePadding;
        });
    });

    // Compute link paths
    const computedLinks = links.map(l => {
        const src = nodeMap.get(l.source);
        const tgt = nodeMap.get(l.target);
        const srcY = src.y + src.height / 2;
        const tgtY = tgt.y + tgt.height / 2;
        const thickness = Math.max((l.value / src.value) * src.height * 0.6, 2);
        return { ...l, srcX: src.x + nodeWidth, srcY, tgtX: tgt.x, tgtY, thickness };
    });

    return { nodes: [...nodeMap.values()], links: computedLinks, nodeWidth };
}

const flowColors = ['#3B82F6', '#8B5CF6', '#14F0C5', '#F5A623', '#10B981', '#EF4444', '#3B82F6', '#8B5CF6', '#14F0C5', '#F5A623', '#10B981'];

export default function SankeyDiagram() {
    const ref = useRef(null);
    const svgRef = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [hovered, setHovered] = useState(null);

    const W = 900;
    const H = 450;

    const layout = computeSankeyLayout(sankeyNodes, sankeyLinks, W, H);

    return (
        <section className="section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Capital Rotation Flow</h2>
                    <p className="section-subtitle">Sankey Diagram — Structural Capital Reallocation Flows</p>
                </motion.div>

                <motion.div
                    className="glass-card"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    style={{ marginTop: 24, padding: 16, overflow: 'hidden' }}
                >
                    <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto' }}>
                        <defs>
                            <filter id="sankey-glow">
                                <feGaussianBlur stdDeviation="4" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Links */}
                        {layout.links.map((link, i) => {
                            const midX = (link.srcX + link.tgtX) / 2;
                            const path = `M${link.srcX},${link.srcY} C${midX},${link.srcY} ${midX},${link.tgtY} ${link.tgtX},${link.tgtY}`;
                            const color = flowColors[link.source % flowColors.length];
                            const isHov = hovered === link.source || hovered === link.target;

                            return (
                                <g key={`link-${i}`}>
                                    <motion.path
                                        d={path}
                                        fill="none"
                                        stroke={color}
                                        initial={{ strokeWidth: 0, opacity: 0 }}
                                        animate={isInView ? {
                                            strokeWidth: link.thickness,
                                            opacity: isHov ? 0.6 : 0.25,
                                        } : {}}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                                        strokeLinecap="round"
                                    />
                                    {/* Moving particle */}
                                    {isInView && (
                                        <circle r="2.5" fill={color} opacity="0.7">
                                            <animateMotion
                                                dur={`${3 + i * 0.5}s`}
                                                repeatCount="indefinite"
                                                path={path}
                                            />
                                        </circle>
                                    )}
                                </g>
                            );
                        })}

                        {/* Nodes */}
                        {layout.nodes.map((node) => {
                            const color = flowColors[node.index % flowColors.length];
                            const isHov = hovered === node.index;
                            return (
                                <g
                                    key={node.index}
                                    onMouseEnter={() => setHovered(node.index)}
                                    onMouseLeave={() => setHovered(null)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <motion.rect
                                        x={node.x}
                                        y={node.y}
                                        width={layout.nodeWidth}
                                        rx={4}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={isInView ? { height: node.height, opacity: 1 } : {}}
                                        transition={{ duration: 0.8, delay: 0.3 + node.index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                                        fill={color}
                                        filter={isHov ? 'url(#sankey-glow)' : undefined}
                                        style={{ transition: 'filter 0.3s' }}
                                    />
                                    <text
                                        x={node.depth === 0 ? node.x - 5 : node.x + layout.nodeWidth + 5}
                                        y={node.y + node.height / 2}
                                        textAnchor={node.depth === 0 ? 'end' : 'start'}
                                        dominantBaseline="middle"
                                        fill={isHov ? 'white' : '#8888A0'}
                                        fontSize="10"
                                        fontFamily="var(--font-sans)"
                                        fontWeight="500"
                                        style={{ transition: 'fill 0.3s' }}
                                    >
                                        {node.name}
                                    </text>
                                    {/* Value label */}
                                    {isHov && (
                                        <text
                                            x={node.x + layout.nodeWidth / 2}
                                            y={node.y - 8}
                                            textAnchor="middle"
                                            fill={color}
                                            fontSize="10"
                                            fontFamily="var(--font-mono)"
                                            fontWeight="600"
                                        >
                                            ${node.value}B
                                        </text>
                                    )}
                                </g>
                            );
                        })}
                    </svg>
                </motion.div>
            </div>
        </section>
    );
}
