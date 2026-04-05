import './NoteCard.css';

export default function NoteCard({ section, style: customStyle }) {
  const { content } = section;

  if (!content) return null;

  const animationDelay = customStyle?.animationDelay || '0s';

  return (
    <div
      className="note-card"
      style={{ '--animation-delay': animationDelay }}
    >

      {/* Summary */}
      {content.summary && (
        <div className="note-card-summary">
          <p>{content.summary}</p>
        </div>
      )}

      {/* Key Points */}
      {content.keyPoints && (
        <div className="note-card-section">
          <div className="note-card-section-label">Key Points</div>
          <ul className="note-card-points">
            {content.keyPoints.map((point) => (
              <li key={point} className="note-card-point">
                <span className="note-card-point-marker" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Details (for www/http/https) */}
      {content.details && (
        <div className="note-card-section">
          <div className="note-card-section-label">Details</div>
          <div className="note-card-details">
            {content.details.map((detail) => (
              <div 
                key={detail.term} 
                className="note-card-detail" 
                style={{ '--detail-color': detail.color }}
              >
                <div className="note-card-detail-term">{detail.term}</div>
                <div className="note-card-detail-def">{detail.definition}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insight */}
      {content.insight && (
        <div className="note-card-insight">
          <div className="note-card-insight-header">
            <span className="note-card-insight-label">Insight</span>
          </div>
          <p className="note-card-insight-text">{content.insight}</p>
        </div>
      )}
    </div>
  );
}
