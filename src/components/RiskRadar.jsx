import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import { riskRadarData } from '../data/mockData';

export default function RiskRadar() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    const option = {
        backgroundColor: 'transparent',
        animation: true,
        animationDuration: 1500,
        animationEasing: 'cubicOut',
        tooltip: {
            backgroundColor: 'rgba(16,16,26,0.95)',
            borderColor: 'rgba(255,255,255,0.08)',
            textStyle: { color: '#E8E8F0', fontFamily: 'Inter', fontSize: 12 },
        },
        legend: {
            bottom: 10,
            textStyle: { color: '#8888A0', fontFamily: 'Inter', fontSize: 11 },
            itemWidth: 12,
            itemHeight: 8,
            itemGap: 24,
        },
        radar: {
            shape: 'polygon',
            radius: '65%',
            center: ['50%', '48%'],
            indicator: riskRadarData.labels.map(name => ({
                name,
                max: 100,
            })),
            axisName: {
                color: '#8888A0',
                fontSize: 11,
                fontFamily: 'Inter',
            },
            splitArea: {
                areaStyle: {
                    color: [
                        'rgba(59,130,246,0.02)',
                        'rgba(59,130,246,0.04)',
                        'rgba(59,130,246,0.06)',
                        'rgba(59,130,246,0.08)',
                        'rgba(59,130,246,0.10)',
                    ],
                },
            },
            splitLine: {
                lineStyle: { color: 'rgba(255,255,255,0.06)' },
            },
            axisLine: {
                lineStyle: { color: 'rgba(255,255,255,0.08)' },
            },
        },
        series: [{
            type: 'radar',
            data: [
                {
                    value: riskRadarData.current,
                    name: 'Current Risk',
                    lineStyle: { color: '#EF4444', width: 2 },
                    areaStyle: { color: 'rgba(239,68,68,0.15)' },
                    itemStyle: { color: '#EF4444' },
                    symbol: 'circle',
                    symbolSize: 6,
                },
                {
                    value: riskRadarData.previous,
                    name: 'Previous Quarter',
                    lineStyle: { color: '#3B82F6', width: 1.5, type: 'dashed' },
                    areaStyle: { color: 'rgba(59,130,246,0.08)' },
                    itemStyle: { color: '#3B82F6' },
                    symbol: 'circle',
                    symbolSize: 4,
                },
            ],
        }],
    };

    // Risk summary stats
    const avgRisk = Math.round(riskRadarData.current.reduce((s, v) => s + v, 0) / riskRadarData.current.length);
    const maxRisk = Math.max(...riskRadarData.current);
    const maxRiskLabel = riskRadarData.labels[riskRadarData.current.indexOf(maxRisk)];

    return (
        <section className="section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Risk Radar</h2>
                    <p className="section-subtitle">Multi-Dimensional Systemic Risk Assessment</p>
                </motion.div>

                <div style={{ display: 'flex', gap: 20, marginTop: 24, flexWrap: 'wrap' }}>
                    <motion.div
                        className="glass-card"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{ flex: '1 1 500px', padding: '16px 8px' }}
                    >
                        {isInView && (
                            <ReactECharts
                                option={option}
                                style={{ height: 400, width: '100%' }}
                                opts={{ renderer: 'canvas' }}
                            />
                        )}
                    </motion.div>

                    {/* Risk Summary Sidebar */}
                    <motion.div
                        className="glass-card"
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        style={{ flex: '0 0 280px', minWidth: 260 }}
                    >
                        <div style={{
                            fontSize: '0.75rem', color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)',
                            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20,
                        }}>
                            Risk Summary
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <div className="kpi-label">Composite Risk Score</div>
                            <div className="kpi-value" style={{ color: avgRisk > 60 ? '#EF4444' : '#F5A623', fontSize: '2.5rem' }}>
                                {avgRisk}
                            </div>
                            <div style={{
                                fontSize: '0.75rem', color: 'var(--text-muted)',
                                marginTop: 4, fontFamily: 'var(--font-mono)',
                            }}>
                                / 100
                            </div>
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <div className="kpi-label">Highest Risk Dimension</div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#EF4444', marginTop: 4 }}>
                                {maxRiskLabel}
                            </div>
                            <div style={{
                                fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700,
                                color: '#EF4444', marginTop: 2,
                            }}>
                                {maxRisk}/100
                            </div>
                        </div>

                        {/* Individual scores */}
                        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 16 }}>
                            {riskRadarData.labels.map((label, i) => {
                                const val = riskRadarData.current[i];
                                const prev = riskRadarData.previous[i];
                                const delta = val - prev;
                                return (
                                    <div key={label} style={{
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                        padding: '6px 0', fontSize: '0.8rem',
                                    }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span style={{
                                                fontFamily: 'var(--font-mono)', fontWeight: 600,
                                                color: val > 70 ? '#EF4444' : val > 50 ? '#F5A623' : '#14F0C5',
                                            }}>
                                                {val}
                                            </span>
                                            <span style={{
                                                fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                                                color: delta > 0 ? '#EF4444' : '#14F0C5',
                                            }}>
                                                {delta > 0 ? '↑' : '↓'}{Math.abs(delta)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
