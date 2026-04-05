import React from 'react';
import { useHttpJourney } from './useHttpJourney.hook';
import { STEPS, TABS, COLORS } from './HttpJourney.constants';
import { DiagramSVG, CodeBlock, PacketViz, BinaryViz } from './HttpJourneyVisualizers';
import { WhyHTTP, WhyTCP } from './HttpJourneyWhyTabs';
import './HttpJourney.css';

export const HttpJourney: React.FC = () => {
  const { 
    tab, 
    step, 
    tick, 
    handleTabChange, 
    goToStep, 
    currentStepData 
  } = useHttpJourney();


  return (
    <div className="journey-root">
      {/* Tab bar */}
      <nav className="journey-tabs">
        {TABS.map((t, i) => (
          <button 
            key={t} 
            onClick={() => handleTabChange(i)}
            className={`journey-tab ${i === tab ? 'active' : ''}`}
          >
            {t}
          </button>
        ))}
      </nav>

      {/* Journey tab */}
      {tab === 0 && (
        <article className="journey-content journey-fade-in">
          <div className="journey-diagram-wrapper">
            <DiagramSVG step={step} tick={tick} />
          </div>

          <div 
            className="journey-step-card" 
            style={{ 
              '--step-color': currentStepData.color,
              '--step-bg': currentStepData.bg,
              '--step-color-faint': `${currentStepData.color}60`
            } as React.CSSProperties}
          >
            <header className="journey-step-header">
              <div className="journey-step-label">
                Step {step + 1} of {STEPS.length} — {currentStepData.sublabel}
              </div>
              <h3 className="journey-step-title">{currentStepData.label}</h3>
            </header>
            
            <div className="journey-step-body">
              <p className="journey-step-desc">{currentStepData.desc}</p>
              {currentStepData.code && (
                <CodeBlock 
                  code={currentStepData.code} 
                  color={currentStepData.color} 
                  bg={currentStepData.bg} 
                />
              )}
              {currentStepData.packets && (
                <PacketViz 
                  packets={currentStepData.packets} 
                  reorder={currentStepData.reorder} 
                  color={currentStepData.color} 
                  bg={currentStepData.bg} 
                />
              )}
              {currentStepData.binary && (
                <BinaryViz 
                  color={currentStepData.color} 
                  bg={currentStepData.bg} 
                />
              )}
            </div>

            <footer className="journey-step-nav">
              <button 
                onClick={() => goToStep(step - 1)} 
                disabled={step === 0} 
                className="journey-btn"
              >
                Back
              </button>
              <div className="journey-dots">
                {STEPS.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => goToStep(i)}
                    className={`journey-dot ${i === step ? 'active' : ''}`}
                  />
                ))}
              </div>
              <button 
                onClick={() => goToStep(step + 1)} 
                disabled={step === STEPS.length - 1} 
                className="journey-btn"
              >
                Next
              </button>
            </footer>
          </div>

          <aside className="journey-step-chips">
            {STEPS.map((st, i) => (
              <button 
                key={st.id} 
                onClick={() => goToStep(i)}
                className={`journey-chip ${i === step ? 'active' : ''}`}
              >
                {i + 1}. {st.label}
              </button>
            ))}
          </aside>
        </article>
      )}

      {/* Why HTTP tab */}
      {tab === 1 && (
        <section className="journey-panel journey-fade-in">
          <header className="journey-panel-header">
            <div className="journey-panel-label">Why HTTP?</div>
            <h2 className="journey-panel-title">The agreed-upon language of the web</h2>
          </header>
          <WhyHTTP />
        </section>
      )}

      {/* Why TCP tab */}
      {tab === 2 && (
        <section className="journey-panel journey-fade-in">
          <header className="journey-panel-header">
            <div className="journey-panel-label">Why TCP?</div>
            <h2 className="journey-panel-title">The delivery guarantee layer</h2>
          </header>
          <WhyTCP />
        </section>
      )}
    </div>
  );
};

export default HttpJourney;
