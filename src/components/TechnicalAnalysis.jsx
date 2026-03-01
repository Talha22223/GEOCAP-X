import { useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import { ohlcvData } from '../data/mockData';

// Compute technical indicators
function computeMA(data, period) {
    return data.map((_, i) => {
        if (i < period - 1) return null;
        const slice = data.slice(i - period + 1, i + 1);
        return slice.reduce((s, d) => s + d.close, 0) / period;
    });
}

function computeRSI(data, period = 14) {
    const rsi = [];
    let gainSum = 0, lossSum = 0;
    for (let i = 1; i < data.length; i++) {
        const change = data[i].close - data[i - 1].close;
        if (i <= period) {
            gainSum += Math.max(change, 0);
            lossSum += Math.abs(Math.min(change, 0));
            if (i === period) {
                const avgGain = gainSum / period;
                const avgLoss = lossSum / period;
                rsi.push(avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss));
            } else {
                rsi.push(null);
            }
        } else {
            const prevGain = gainSum / period;
            const prevLoss = lossSum / period;
            const gain = Math.max(change, 0);
            const loss = Math.abs(Math.min(change, 0));
            gainSum = (prevGain * (period - 1) + gain);
            lossSum = (prevLoss * (period - 1) + loss);
            const avgGain = gainSum / period;
            const avgLoss = lossSum / period;
            rsi.push(avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss));
        }
    }
    return [null, ...rsi];
}

function computeMACD(data, short = 12, long = 26, signal = 9) {
    const emaShort = computeEMA(data.map(d => d.close), short);
    const emaLong = computeEMA(data.map(d => d.close), long);
    const macdLine = emaShort.map((v, i) => (v != null && emaLong[i] != null) ? v - emaLong[i] : null);
    const signalLine = computeEMA(macdLine.filter(v => v != null), signal);
    // Pad signal
    const padLen = macdLine.length - signalLine.length;
    const paddedSignal = [...Array(padLen).fill(null), ...signalLine];
    const histogram = macdLine.map((v, i) => (v != null && paddedSignal[i] != null) ? v - paddedSignal[i] : null);
    return { macdLine, signalLine: paddedSignal, histogram };
}

function computeEMA(values, period) {
    const k = 2 / (period + 1);
    const ema = [];
    let prevEma = null;
    values.forEach(v => {
        if (v == null) { ema.push(null); return; }
        if (prevEma == null) { prevEma = v; ema.push(v); return; }
        prevEma = v * k + prevEma * (1 - k);
        ema.push(prevEma);
    });
    return ema;
}

function computeBollinger(data, period = 20, mult = 2) {
    const upper = [], lower = [], mid = [];
    for (let i = 0; i < data.length; i++) {
        if (i < period - 1) { upper.push(null); lower.push(null); mid.push(null); continue; }
        const slice = data.slice(i - period + 1, i + 1).map(d => d.close);
        const avg = slice.reduce((s, v) => s + v, 0) / period;
        const std = Math.sqrt(slice.reduce((s, v) => s + (v - avg) ** 2, 0) / period);
        mid.push(avg);
        upper.push(avg + mult * std);
        lower.push(avg - mult * std);
    }
    return { upper, mid, lower };
}

export default function TechnicalAnalysis() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    const { option } = useMemo(() => {
        const dates = ohlcvData.map(d => d.date);
        const ohlc = ohlcvData.map(d => [d.open, d.close, d.low, d.high]);
        const volumes = ohlcvData.map(d => d.volume);
        const ma20 = computeMA(ohlcvData, 20);
        const ma50 = computeMA(ohlcvData, 50);
        const rsi = computeRSI(ohlcvData);
        const macd = computeMACD(ohlcvData);
        const bb = computeBollinger(ohlcvData);

        const upColor = '#14F0C5';
        const downColor = '#EF4444';

        const option = {
            backgroundColor: 'transparent',
            animation: true,
            animationDuration: 1200,
            animationEasing: 'cubicOut',
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'cross', lineStyle: { color: 'rgba(255,255,255,0.1)' } },
                backgroundColor: 'rgba(16,16,26,0.95)',
                borderColor: 'rgba(255,255,255,0.08)',
                textStyle: { color: '#E8E8F0', fontFamily: 'Inter', fontSize: 11 },
            },
            axisPointer: { link: [{ xAxisIndex: 'all' }] },
            grid: [
                { left: 60, right: 20, top: 20, height: '42%' },     // candlestick
                { left: 60, right: 20, top: '68%', height: '10%' },   // volume
                { left: 60, right: 20, top: '82%', height: '8%' },    // RSI
                { left: 60, right: 20, top: '93%', height: '6%' },    // MACD
            ],
            xAxis: [
                { type: 'category', data: dates, gridIndex: 0, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.06)' } }, axisLabel: { show: false }, axisTick: { show: false }, splitLine: { show: false } },
                { type: 'category', data: dates, gridIndex: 1, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.06)' } }, axisLabel: { show: false }, axisTick: { show: false }, splitLine: { show: false } },
                { type: 'category', data: dates, gridIndex: 2, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.06)' } }, axisLabel: { show: false }, axisTick: { show: false }, splitLine: { show: false } },
                { type: 'category', data: dates, gridIndex: 3, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.06)' } }, axisLabel: { color: '#55556A', fontSize: 9, fontFamily: 'JetBrains Mono' }, axisTick: { show: false }, splitLine: { show: false } },
            ],
            yAxis: [
                { gridIndex: 0, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.03)' } }, axisLabel: { color: '#55556A', fontSize: 9, fontFamily: 'JetBrains Mono' } },
                { gridIndex: 1, axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false } },
                { gridIndex: 2, axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { color: '#55556A', fontSize: 8, fontFamily: 'JetBrains Mono' }, min: 0, max: 100 },
                { gridIndex: 3, axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false } },
            ],
            series: [
                // Candlestick
                {
                    type: 'candlestick',
                    data: ohlc,
                    xAxisIndex: 0, yAxisIndex: 0,
                    itemStyle: {
                        color: upColor,
                        color0: downColor,
                        borderColor: upColor,
                        borderColor0: downColor,
                    },
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowColor: 'rgba(20,240,197,0.3)',
                        },
                    },
                },
                // MA20
                {
                    type: 'line', data: ma20, xAxisIndex: 0, yAxisIndex: 0,
                    lineStyle: { color: '#3B82F6', width: 1.2 }, symbol: 'none', smooth: true,
                },
                // MA50
                {
                    type: 'line', data: ma50, xAxisIndex: 0, yAxisIndex: 0,
                    lineStyle: { color: '#F5A623', width: 1.2 }, symbol: 'none', smooth: true,
                },
                // Bollinger Upper
                {
                    type: 'line', data: bb.upper, xAxisIndex: 0, yAxisIndex: 0,
                    lineStyle: { color: 'rgba(139,92,246,0.3)', width: 1, type: 'dashed' }, symbol: 'none', smooth: true,
                },
                // Bollinger Lower
                {
                    type: 'line', data: bb.lower, xAxisIndex: 0, yAxisIndex: 0,
                    lineStyle: { color: 'rgba(139,92,246,0.3)', width: 1, type: 'dashed' }, symbol: 'none', smooth: true,
                },
                // Volume
                {
                    type: 'bar', data: volumes.map((v, i) => ({
                        value: v,
                        itemStyle: {
                            color: ohlcvData[i].close >= ohlcvData[i].open
                                ? 'rgba(20,240,197,0.3)'
                                : 'rgba(239,68,68,0.3)',
                        },
                    })),
                    xAxisIndex: 1, yAxisIndex: 1,
                    barWidth: '60%',
                },
                // RSI
                {
                    type: 'line', data: rsi, xAxisIndex: 2, yAxisIndex: 2,
                    lineStyle: { color: '#8B5CF6', width: 1.2 }, symbol: 'none', smooth: true,
                    areaStyle: { color: 'rgba(139,92,246,0.05)' },
                    markLine: {
                        silent: true,
                        data: [
                            { yAxis: 70, lineStyle: { color: 'rgba(239,68,68,0.3)', type: 'dashed' } },
                            { yAxis: 30, lineStyle: { color: 'rgba(20,240,197,0.3)', type: 'dashed' } },
                        ],
                        label: { show: false },
                    },
                },
                // MACD Histogram
                {
                    type: 'bar', xAxisIndex: 3, yAxisIndex: 3,
                    data: macd.histogram.map(v => ({
                        value: v,
                        itemStyle: { color: v != null && v >= 0 ? 'rgba(20,240,197,0.5)' : 'rgba(239,68,68,0.5)' },
                    })),
                    barWidth: '50%',
                },
                // MACD Line
                {
                    type: 'line', data: macd.macdLine, xAxisIndex: 3, yAxisIndex: 3,
                    lineStyle: { color: '#3B82F6', width: 1 }, symbol: 'none', smooth: true,
                },
                // Signal Line
                {
                    type: 'line', data: macd.signalLine, xAxisIndex: 3, yAxisIndex: 3,
                    lineStyle: { color: '#F5A623', width: 1 }, symbol: 'none', smooth: true,
                },
            ],
        };

        return { option };
    }, []);

    return (
        <section className="section" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
                        <div>
                            <h2 className="section-title">Technical Analysis</h2>
                            <p className="section-subtitle">Multi-Indicator Full-Spectrum Market Analysis</p>
                        </div>
                        <div style={{ display: 'flex', gap: 16, fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                            <span><span style={{ display: 'inline-block', width: 12, height: 2, background: '#3B82F6', marginRight: 6, verticalAlign: 'middle' }} />MA20</span>
                            <span><span style={{ display: 'inline-block', width: 12, height: 2, background: '#F5A623', marginRight: 6, verticalAlign: 'middle' }} />MA50</span>
                            <span><span style={{ display: 'inline-block', width: 12, height: 2, background: '#8B5CF6', marginRight: 6, verticalAlign: 'middle' }} />RSI</span>
                            <span><span style={{ display: 'inline-block', width: 12, height: 2, background: 'rgba(139,92,246,0.4)', marginRight: 6, verticalAlign: 'middle', borderTop: '1px dashed rgba(139,92,246,0.6)' }} />BB</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="glass-card"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    style={{ marginTop: 24, padding: '16px 8px' }}
                >
                    {isInView && (
                        <ReactECharts
                            option={option}
                            style={{ height: 580, width: '100%' }}
                            opts={{ renderer: 'canvas' }}
                        />
                    )}
                </motion.div>
            </div>
        </section>
    );
}
