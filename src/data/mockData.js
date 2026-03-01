// =============================================
// GEOCAP-X — Centralized Mock Data
// =============================================

// --- Ticker Data ---
export const tickerData = [
    { label: 'S&P 500', value: '5,247.38', change: '+1.24%', positive: true },
    { label: 'NASDAQ', value: '16,892.44', change: '+1.67%', positive: true },
    { label: 'EUR/USD', value: '1.0847', change: '-0.12%', positive: false },
    { label: 'Gold', value: '2,341.20', change: '+0.89%', positive: true },
    { label: 'WTI Crude', value: '78.42', change: '-1.33%', positive: false },
    { label: 'BTC/USD', value: '67,842', change: '+3.21%', positive: true },
    { label: '10Y UST', value: '4.28%', change: '+0.03%', positive: false },
    { label: 'VIX', value: '13.42', change: '-5.12%', positive: true },
    { label: 'DXY', value: '104.23', change: '+0.18%', positive: false },
    { label: 'Nikkei 225', value: '39,847', change: '+0.94%', positive: true },
    { label: 'DAX', value: '18,456', change: '+0.52%', positive: true },
    { label: 'Copper', value: '4.52', change: '+2.11%', positive: true },
];

// --- Hero KPIs ---
export const heroKPIs = [
    { label: 'Global Capital Flows', value: 4.7, suffix: 'T', change: '+12.3%', positive: true },
    { label: 'Cross-Border M&A', value: 892, suffix: 'B', change: '+8.7%', positive: true },
    { label: 'EM Net Outflows', value: -34.2, suffix: 'B', change: '-15.4%', positive: false },
    { label: 'FDI Inflows (YTD)', value: 1.23, suffix: 'T', change: '+5.1%', positive: true },
];

// --- Event Chain DAG ---
export const dagNodes = [
    { id: 'geo1', label: 'Russia-Ukraine\nEscalation', category: 'geopolitical', x: 50, y: 150 },
    { id: 'geo2', label: 'Red Sea\nDisruption', category: 'geopolitical', x: 50, y: 350 },
    { id: 'pol1', label: 'Fed Rate\nDecision', category: 'policy', x: 250, y: 80 },
    { id: 'pol2', label: 'EU Carbon\nTax Phase', category: 'policy', x: 250, y: 250 },
    { id: 'pol3', label: 'China Stimulus\nPackage', category: 'policy', x: 250, y: 420 },
    { id: 'mkt1', label: 'Defense Sector\nRally', category: 'market', x: 470, y: 120 },
    { id: 'mkt2', label: 'Energy Price\nSpike', category: 'market', x: 470, y: 280 },
    { id: 'mkt3', label: 'Semi Supply\nCrunch', category: 'market', x: 470, y: 420 },
    { id: 'cap1', label: 'Capital → Defense\n+$42B', category: 'capital', x: 680, y: 100 },
    { id: 'cap2', label: 'Capital → Energy\n+$28B', category: 'capital', x: 680, y: 250 },
    { id: 'cap3', label: 'Capital → Semis\n+$67B', category: 'capital', x: 680, y: 400 },
];

export const dagEdges = [
    { source: 'geo1', target: 'pol1' },
    { source: 'geo1', target: 'mkt1' },
    { source: 'geo2', target: 'mkt2' },
    { source: 'geo2', target: 'pol2' },
    { source: 'pol1', target: 'mkt1' },
    { source: 'pol1', target: 'mkt2' },
    { source: 'pol2', target: 'mkt2' },
    { source: 'pol3', target: 'mkt3' },
    { source: 'mkt1', target: 'cap1' },
    { source: 'mkt2', target: 'cap2' },
    { source: 'mkt3', target: 'cap3' },
    { source: 'pol3', target: 'cap3' },
];

export const dagCategoryColors = {
    geopolitical: '#EF4444',
    policy: '#8B5CF6',
    market: '#3B82F6',
    capital: '#14F0C5',
};

// --- Capital Flow Heatmap ---
export const heatmapSectors = ['Defense', 'Energy', 'Tech', 'Semis', 'Commodities', 'AI Infra', 'Healthcare', 'Finance'];
export const heatmapRegions = ['N. America', 'Europe', 'Asia Pacific', 'Emerging Mkts', 'Middle East', 'Latin America'];

export const heatmapData = {
    '3m': [
        [0, 0, 82], [0, 1, 64], [0, 2, 45], [0, 3, 38], [0, 4, 91], [0, 5, 29],
        [1, 0, 55], [1, 1, 73], [1, 2, 41], [1, 3, 67], [1, 4, 88], [1, 5, 52],
        [2, 0, 93], [2, 1, 78], [2, 2, 89], [2, 3, 34], [2, 4, 21], [2, 5, 45],
        [3, 0, 87], [3, 1, 56], [3, 2, 95], [3, 3, 42], [3, 4, 18], [3, 5, 31],
        [4, 0, 34], [4, 1, 42], [4, 2, 28], [4, 3, 78], [4, 4, 65], [4, 5, 71],
        [5, 0, 91], [5, 1, 68], [5, 2, 88], [5, 3, 29], [5, 4, 35], [5, 5, 22],
        [6, 0, 62], [6, 1, 71], [6, 2, 48], [6, 3, 55], [6, 4, 32], [6, 5, 44],
        [7, 0, 73], [7, 1, 85], [7, 2, 67], [7, 3, 41], [7, 4, 58], [7, 5, 39],
    ],
    '12m': [
        [0, 0, 75], [0, 1, 58], [0, 2, 52], [0, 3, 44], [0, 4, 85], [0, 5, 35],
        [1, 0, 62], [1, 1, 81], [1, 2, 48], [1, 3, 72], [1, 4, 79], [1, 5, 58],
        [2, 0, 88], [2, 1, 72], [2, 2, 85], [2, 3, 41], [2, 4, 28], [2, 5, 52],
        [3, 0, 82], [3, 1, 61], [3, 2, 91], [3, 3, 48], [3, 4, 24], [3, 5, 38],
        [4, 0, 41], [4, 1, 48], [4, 2, 35], [4, 3, 82], [4, 4, 71], [4, 5, 65],
        [5, 0, 85], [5, 1, 72], [5, 2, 82], [5, 3, 35], [5, 4, 42], [5, 5, 28],
        [6, 0, 58], [6, 1, 68], [6, 2, 44], [6, 3, 61], [6, 4, 38], [6, 5, 51],
        [7, 0, 69], [7, 1, 79], [7, 2, 62], [7, 3, 48], [7, 4, 52], [7, 5, 45],
    ],
    '5y': [
        [0, 0, 68], [0, 1, 52], [0, 2, 58], [0, 3, 51], [0, 4, 78], [0, 5, 42],
        [1, 0, 71], [1, 1, 75], [1, 2, 55], [1, 3, 65], [1, 4, 72], [1, 5, 61],
        [2, 0, 82], [2, 1, 68], [2, 2, 79], [2, 3, 48], [2, 4, 35], [2, 5, 59],
        [3, 0, 75], [3, 1, 65], [3, 2, 85], [3, 3, 55], [3, 4, 31], [3, 5, 45],
        [4, 0, 48], [4, 1, 55], [4, 2, 42], [4, 3, 75], [4, 4, 68], [4, 5, 59],
        [5, 0, 78], [5, 1, 65], [5, 2, 75], [5, 3, 42], [5, 4, 48], [5, 5, 35],
        [6, 0, 55], [6, 1, 62], [6, 2, 51], [6, 3, 58], [6, 4, 45], [6, 5, 55],
        [7, 0, 65], [7, 1, 72], [7, 2, 58], [7, 3, 52], [7, 4, 55], [7, 5, 48],
    ],
};

// --- Sector Intelligence Cards ---
export const sectorCards = [
    {
        name: 'Defense & Aerospace',
        score: 94,
        momentum: 'Strong Bull',
        risk: 28,
        confidence: 91,
        change: '+18.4%',
        positive: true,
        color: '#EF4444',
        sparkline: [30, 35, 32, 40, 38, 45, 52, 48, 55, 62, 58, 65, 72, 78, 82, 88, 85, 91, 94],
    },
    {
        name: 'Semiconductors',
        score: 89,
        momentum: 'Bull',
        risk: 42,
        confidence: 86,
        change: '+24.7%',
        positive: true,
        color: '#8B5CF6',
        sparkline: [40, 42, 45, 48, 44, 50, 55, 52, 58, 62, 65, 68, 72, 75, 78, 82, 85, 87, 89],
    },
    {
        name: 'AI Infrastructure',
        score: 92,
        momentum: 'Strong Bull',
        risk: 35,
        confidence: 88,
        change: '+31.2%',
        positive: true,
        color: '#3B82F6',
        sparkline: [25, 30, 35, 32, 38, 45, 50, 55, 60, 58, 65, 70, 75, 80, 82, 85, 88, 90, 92],
    },
    {
        name: 'Energy',
        score: 71,
        momentum: 'Neutral',
        risk: 55,
        confidence: 72,
        change: '+4.8%',
        positive: true,
        color: '#F5A623',
        sparkline: [55, 58, 52, 60, 62, 58, 65, 62, 68, 65, 70, 68, 72, 70, 74, 72, 71, 70, 71],
    },
    {
        name: 'Commodities',
        score: 65,
        momentum: 'Weak Bull',
        risk: 61,
        confidence: 68,
        change: '-2.1%',
        positive: false,
        color: '#10B981',
        sparkline: [70, 68, 72, 65, 68, 62, 65, 60, 62, 58, 60, 62, 65, 63, 66, 64, 67, 65, 65],
    },
    {
        name: 'Emerging Markets',
        score: 48,
        momentum: 'Bear',
        risk: 78,
        confidence: 54,
        change: '-8.3%',
        positive: false,
        color: '#14F0C5',
        sparkline: [75, 72, 68, 70, 65, 62, 58, 60, 55, 52, 50, 48, 52, 50, 48, 46, 48, 47, 48],
    },
];

// --- Candlestick / OHLCV Data ---
function generateOHLCV(count = 60) {
    const data = [];
    let close = 4200 + Math.random() * 300;
    const baseDate = new Date(2025, 8, 1);
    for (let i = 0; i < count; i++) {
        const date = new Date(baseDate);
        date.setDate(date.getDate() + i);
        const open = close + (Math.random() - 0.48) * 40;
        const high = Math.max(open, close) + Math.random() * 30;
        const low = Math.min(open, close) - Math.random() * 30;
        close = close + (Math.random() - 0.47) * 50;
        const volume = Math.floor(800000 + Math.random() * 600000);
        data.push({
            date: date.toISOString().split('T')[0],
            open: +open.toFixed(2),
            high: +high.toFixed(2),
            low: +low.toFixed(2),
            close: +close.toFixed(2),
            volume
        });
    }
    return data;
}
export const ohlcvData = generateOHLCV(80);

// --- Timeline Events ---
export const timelineEvents = [
    { year: '2020', title: 'COVID-19 Pandemic', category: 'crisis', description: 'Global supply chain disruption. Unprecedented fiscal stimulus. Capital flight to safe havens.' },
    { year: '2021', title: 'Chip Shortage Crisis', category: 'tech', description: 'Semiconductor supply crunch impacts auto & tech. Capital rotation into foundry investments.' },
    { year: '2022', title: 'Russia-Ukraine War', category: 'war', description: 'Energy price shock. European defense spending surge. NATO expansion catalyzes defense sector rally.' },
    { year: '2022', title: 'Fed Aggressive Hikes', category: 'policy', description: 'Interest rates from 0.25% → 4.5%. EM capital outflows accelerate. Dollar strength peaks.' },
    { year: '2023', title: 'AI Revolution', category: 'tech', description: 'ChatGPT triggers $200B+ capital reallocation. AI infrastructure becomes #1 investment theme.' },
    { year: '2023', title: 'Red Sea Crisis', category: 'crisis', description: 'Houthi attacks disrupt 12% of global trade. Shipping costs spike 300%. Supply chain rerouting.' },
    { year: '2024', title: 'EU Carbon Tax', category: 'policy', description: 'CBAM implementation shifts $50B in green capital flows. Energy transition acceleration.' },
    { year: '2025', title: 'Semiconductor Sovereignty', category: 'tech', description: 'CHIPS Act investments mature. $150B deployed in domestic fab capacity across US, EU, Japan.' },
];

// --- Sankey Diagram ---
export const sankeyNodes = [
    { name: 'Defense Spending' },
    { name: 'Tech Sector' },
    { name: 'Emerging Markets' },
    { name: 'Energy Sector' },
    { name: 'Government Bonds' },
    { name: 'Semiconductors' },
    { name: 'AI Infrastructure' },
    { name: 'Commodities' },
    { name: 'Clean Energy' },
    { name: 'Cyber Security' },
    { name: 'Space Tech' },
];

export const sankeyLinks = [
    { source: 0, target: 5, value: 42 },
    { source: 0, target: 9, value: 28 },
    { source: 0, target: 10, value: 18 },
    { source: 1, target: 6, value: 67 },
    { source: 1, target: 5, value: 35 },
    { source: 2, target: 7, value: 31 },
    { source: 2, target: 3, value: 22 },
    { source: 3, target: 8, value: 38 },
    { source: 3, target: 7, value: 15 },
    { source: 4, target: 6, value: 25 },
    { source: 4, target: 8, value: 20 },
];

// --- Risk Radar ---
export const riskRadarData = {
    labels: ['Geopolitical', 'Inflation', 'Policy', 'Supply Chain', 'Energy Volatility'],
    current: [82, 45, 68, 71, 59],
    previous: [65, 58, 52, 62, 47],
};

// --- World Map Arc Data ---
export const capitalFlowArcs = [
    { from: [-74, 40.7], to: [0, 51.5], value: 142, label: 'US → EU' },
    { from: [-74, 40.7], to: [139.7, 35.7], value: 98, label: 'US → Japan' },
    { from: [0, 51.5], to: [116.4, 39.9], value: 67, label: 'EU → China' },
    { from: [55, 25.3], to: [77, 28.6], value: 45, label: 'UAE → India' },
    { from: [139.7, 35.7], to: [126.9, 37.5], value: 38, label: 'Japan → Korea' },
    { from: [-74, 40.7], to: [77, 28.6], value: 52, label: 'US → India' },
    { from: [116.4, 39.9], to: [103.8, 1.3], value: 41, label: 'China → Singapore' },
    { from: [0, 51.5], to: [-74, 40.7], value: 88, label: 'EU → US' },
];

// --- Prediction Narrative ---
export const predictionNarrative = {
    title: 'Strategic Intelligence Briefing — Q4 2025',
    confidence: 87,
    paragraphs: [
        'Our quantitative models indicate a **high-probability structural rotation** from traditional energy into **AI infrastructure** and **semiconductor supply chains** over the next 12-18 months.',
        'The convergence of **geopolitical tensions** in Eastern Europe, **monetary policy divergence** between the Fed and ECB, and **accelerating CHIPS Act deployments** creates a unique macro environment favoring **defense-adjacent technology plays**.',
        'Capital flow analysis shows **$67B in net inflows** targeting semiconductor foundries, with **Taiwan, South Korea, and Arizona** as primary beneficiaries. **Emerging market outflows** have accelerated to **-$34.2B** quarter-over-quarter.',
        'Risk assessment: **Geopolitical risk remains elevated at 82/100**. Supply chain stress indicators suggest **6-9 months** before normalization. We recommend **overweight positions** in: Defense Tech, AI Infrastructure, and Clean Energy.',
    ],
    keywords: ['high-probability structural rotation', 'AI infrastructure', 'semiconductor supply chains', 'geopolitical tensions', 'monetary policy divergence', 'CHIPS Act deployments', 'defense-adjacent technology plays', '$67B in net inflows', 'Taiwan, South Korea, and Arizona', 'Emerging market outflows', '-$34.2B', 'Geopolitical risk remains elevated at 82/100', '6-9 months', 'overweight positions', 'Defense Tech', 'Clean Energy'],
};
