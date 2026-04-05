import React from 'react';
import { useWhyTCP } from './useHttpJourney.hook';
import { HTTP_WHY_POINTS, TCP_ACK_STEPS, TCP_PROBLEMS } from './HttpJourney.constants';

export const WhyHTTP: React.FC = () => {
  return (
    <div className="journey-why-section">
      <p className="journey-why-intro">
        HTTP exists to give browsers and servers a single agreed-upon language. It answers one question:
        &quot;How should a request be formatted so that any server in the world can understand it?&quot;
      </p>
      {HTTP_WHY_POINTS.map((point) => (
        <div key={point.title} className="journey-why-card">
          <div className="journey-why-icon">{point.icon}</div>
          <div>
            <div className="journey-why-title">{point.title}</div>
            <div className="journey-why-body">{point.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const WhyTCP: React.FC = () => {
  const { ackStep, handleNext, handlePrev } = useWhyTCP();
  const currentAckStep = TCP_ACK_STEPS[ackStep];

  return (
    <div className="journey-why-section">
      <p className="journey-why-intro">
        The internet does not guarantee delivery. A packet can get lost, duplicated, or arrive out of order.
        TCP is the layer that fixes all three problems — so HTTP never has to worry about it.
      </p>

      <div className="journey-tcp-callout">
        <div className="journey-tcp-callout-title">Why break into packets at all?</div>
        <div className="journey-tcp-callout-body">
          If you sent everything as one giant chunk, any error anywhere means you must resend everything. With small numbered packets, you only resend the one that got lost.
        </div>
      </div>

      <div className="journey-tcp-demo">
        <div className="journey-tcp-demo-header">TCP handshake — step by step</div>
        <div className="journey-tcp-visual">
          <div className="journey-tcp-node journey-tcp-browser">Browser</div>
          <div className="journey-tcp-wire">
            {currentAckStep?.from === "left" && <div className="journey-tcp-pkt pkt-send">{currentAckStep.pkt}</div>}
            {currentAckStep?.from === "right" && (
              <div className={`journey-tcp-pkt ${currentAckStep.ack?.includes("NACK") ? "pkt-nack" : "pkt-ack"}`}>{currentAckStep.ack}</div>
            )}
            {currentAckStep?.from === "lost" && <div className="journey-tcp-pkt pkt-lost">{currentAckStep.pkt}</div>}
            <div className="journey-tcp-wire-line" />
          </div>
          <div className="journey-tcp-node journey-tcp-server">Server</div>
        </div>
        <div className="journey-tcp-note">{currentAckStep?.note}</div>
        <div className="journey-tcp-controls">
          <button 
            onClick={handlePrev} 
            disabled={ackStep === 0}
            className="journey-btn"
          >
            Prev
          </button>
          <div className="journey-dots">
            {TCP_ACK_STEPS.map((_, i) => (
              <div 
                key={i} 
                className={`journey-dot ${i === ackStep ? 'active' : ''}`}
              />
            ))}
          </div>
          <button 
            onClick={() => handleNext(TCP_ACK_STEPS.length)}
            disabled={ackStep === TCP_ACK_STEPS.length - 1} 
            className="journey-btn"
          >
            Next
          </button>
        </div>
      </div>

      <div className="journey-problems">
        {TCP_PROBLEMS.map((problem) => (
          <div 
            key={problem.problem} 
            className="journey-problem"
            style={{ borderLeftColor: problem.color } as React.CSSProperties}
          >
            <div className="journey-problem-title">Problem: {problem.problem}</div>
            <div className="journey-problem-solution">TCP fix: {problem.solution}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
