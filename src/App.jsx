import ParticleBackground from './components/ParticleBackground';
import HeroSection from './components/HeroSection';
import EventChainDAG from './components/EventChainDAG';
import CapitalFlowHeatmap from './components/CapitalFlowHeatmap';
import SectorIntelligence from './components/SectorIntelligence';
import TechnicalAnalysis from './components/TechnicalAnalysis';
import TrendTimeline from './components/TrendTimeline';
import SankeyDiagram from './components/SankeyDiagram';
import RiskRadar from './components/RiskRadar';
import PredictionPanel from './components/PredictionPanel';

function App() {
  return (
    <>
      {/* Fixed backgrounds */}
      <div className="bg-grid" />
      <ParticleBackground />

      {/* Navigation */}
      <nav className="topnav">
        <div className="topnav-logo">
          <span className="dot" />
          <span>GEOCAP-X</span>
        </div>
        <ul className="topnav-links">
          <li><a href="#hero">Overview</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#heatmap">Flows</a></li>
          <li><a href="#sectors">Sectors</a></li>
          <li><a href="#analysis">Analysis</a></li>
          <li><a href="#timeline">Timeline</a></li>
          <li><a href="#risk">Risk</a></li>
        </ul>
        <div className="topnav-status">
          <span className="live-dot" />
          LIVE FEED
        </div>
      </nav>

      {/* Main content */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <div id="hero">
          <HeroSection />
        </div>

        <div className="section-separator" />

        <div id="events">
          <EventChainDAG />
        </div>

        <div className="section-separator" />

        <div id="heatmap">
          <CapitalFlowHeatmap />
        </div>

        <div className="section-separator" />

        <div id="sectors">
          <SectorIntelligence />
        </div>

        <div className="section-separator" />

        <div id="analysis">
          <TechnicalAnalysis />
        </div>

        <div className="section-separator" />

        <div id="timeline">
          <TrendTimeline />
        </div>

        <div className="section-separator" />

        <div id="sankey">
          <SankeyDiagram />
        </div>

        <div className="section-separator" />

        <div id="risk">
          <RiskRadar />
        </div>

        <div className="section-separator" />

        <div id="predictions">
          <PredictionPanel />
        </div>

        {/* Footer */}
        <footer style={{
          padding: '40px 24px',
          textAlign: 'center',
          borderTop: '1px solid var(--border-subtle)',
          marginTop: 40,
        }}>
          <div style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.08em',
          }}>
            GEOCAP-X  ·  Global Capital Flow Intelligence Engine  ·  Institutional Grade
          </div>
          <div style={{
            fontSize: '0.65rem',
            color: 'var(--text-muted)',
            marginTop: 8,
            opacity: 0.6,
          }}>
            All data shown is simulated for demonstration purposes.
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
