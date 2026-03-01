import { useState, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ReactECharts from 'echarts-for-react';
import { heatmapSectors, heatmapRegions, heatmapData } from '../data/mockData';

export default function CapitalFlowHeatmap() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [timeframe, setTimeframe] = useState('3m');
    const [selectedSectors, setSelectedSectors] = useState(new Set(heatmapSectors));

    const toggleSector = (sector) => {
        setSelectedSectors(prev => {
            const next = new Set(prev);
            if (next.has(sector)) {
                if (next.size > 1) next.delete(sector);
            } else {
                next.add(sector);
            }
            return next;
        });
    };

    const filteredData = useMemo(() => {
        return heatmapData[timeframe].filter(([sectorIdx]) =>
            selectedSectors.has(heatmapSectors[sectorIdx])
        );
    }, [timeframe, selectedSectors]);

    const option = {
        tooltip: {
            position: 'top',
            backgroundColor: 'rgba(16,16,26,0.9)',
            borderColor: 'rgba(255,255,255,0.08)',
            textStyle: { color: '#E8E8F0', fontFamily: 'Inter', fontSize: 12 },
            formatter: (params) => {
                const sector = heatmapSectors[params.value[0]];
                const region = heatmapRegions[params.value[1]];
                const intensity = params.value[2];
                return `<strong>${sector}</strong> → ${region}<br/>Capital Flow Intensity: <span style="color:${intensity > 70 ? '#14F0C5' : intensity > 40 ? '#F5A623' : '#EF4444'}">${intensity}%</span>`;
            },
        },
        grid: {
            top: 10,
            right: 10,
            bottom: 50,
            left: 100,
        },
        xAxis: {
            type: 'category',
            data: heatmapRegions,
            axisLine: { lineStyle: { color: 'rgba(255,255,255,0.06)' } },
            axisLabel: { color: '#8888A0', fontSize: 10, fontFamily: 'Inter', rotate: 30 },
            axisTick: { show: false },
            splitLine: { show: false },
        },
        yAxis: {
            type: 'category',
            data: heatmapSectors,
            axisLine: { lineStyle: { color: 'rgba(255,255,255,0.06)' } },
            axisLabel: { color: '#8888A0', fontSize: 10, fontFamily: 'Inter' },
            axisTick: { show: false },
            splitLine: { show: false },
        },
        visualMap: {
            min: 0,
            max: 100,
            calculable: false,
            orient: 'horizontal',
            left: 'center',
            bottom: 0,
            inRange: {
                color: ['#1a1a2e', '#10B981', '#F5A623', '#EF4444'],
            },
            textStyle: { color: '#8888A0', fontSize: 10, fontFamily: 'Inter' },
            text: ['High', 'Low'],
        },
        series: [{
            type: 'heatmap',
            data: filteredData,
            itemStyle: {
                borderColor: 'rgba(10,10,15,0.8)',
                borderWidth: 2,
                borderRadius: 4,
            },
            emphasis: {
                itemStyle: {
                    shadowBlur: 15,
                    shadowColor: 'rgba(59,130,246,0.5)',
                    borderColor: '#3B82F6',
                },
            },
            animation: true,
            animationDuration: 1000,
            animationEasing: 'cubicOut',
        }],
        backgroundColor: 'transparent',
    };

    return (
        <section className="section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="section-title">Capital Flow Heatmap</h2>
                    <p className="section-subtitle">Sector × Region Capital Flow Intensity Analysis</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap', alignItems: 'center' }}
                >
                    {/* Time horizon */}
                    <div className="tabs">
                        {['3m', '12m', '5y'].map(t => (
                            <button
                                key={t}
                                className={`tab ${timeframe === t ? 'active' : ''}`}
                                onClick={() => setTimeframe(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    <div style={{ width: 1, height: 24, background: 'var(--border-subtle)', margin: '0 8px' }} />

                    {/* Sector toggles */}
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {heatmapSectors.map(sector => (
                            <button
                                key={sector}
                                className={`btn ${selectedSectors.has(sector) ? 'active' : ''}`}
                                onClick={() => toggleSector(sector)}
                                style={{ fontSize: '0.75rem', padding: '4px 12px' }}
                            >
                                {sector}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="glass-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ marginTop: 20, padding: '20px 16px' }}
                >
                    {isInView && (
                        <ReactECharts
                            option={option}
                            style={{ height: 420, width: '100%' }}
                            opts={{ renderer: 'canvas' }}
                        />
                    )}
                </motion.div>
            </div>
        </section>
    );
}
