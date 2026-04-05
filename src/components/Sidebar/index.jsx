import { useSidebar } from '../../hooks/useSidebar.hook';
import { chapters } from '../../data/chapters';
import './Sidebar.css';

export default function Sidebar({ activeSection, onSectionClick, isOpen, onToggle }) {
  const { expandedChapter, handleChapterToggle, handleSectionClick } = useSidebar({ 
    onSectionClick, 
    onToggle 
  });

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onToggle} />}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <div>
            <div className="sidebar-logo-title">System Design</div>
            <div className="sidebar-logo-sub">Study Notes</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">Chapters</div>
          {chapters.map(chapter => (
            <div key={chapter.id} className="sidebar-chapter">
              <button
                className={`sidebar-chapter-btn ${expandedChapter === chapter.id ? 'expanded' : ''}`}
                onClick={() => handleChapterToggle(chapter.id)}
              >
                <span className="sidebar-chapter-icon">{chapter.icon}</span>
                <span className="sidebar-chapter-num">Ch {chapter.number}</span>
                <span className="sidebar-chapter-title">{chapter.title}</span>
                <svg className="sidebar-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {expandedChapter === chapter.id && (
                <div className="sidebar-sections">
                  {chapter.sections.map((section, idx) => (
                    <button
                      key={section.id}
                      className={`sidebar-section-btn ${activeSection === section.id ? 'active' : ''}`}
                      onClick={() => handleSectionClick(section.id)}
                    >
                      <span className="sidebar-section-num">{chapter.number}.{idx + 1}</span>
                      <span className="sidebar-section-title">{section.title}</span>
                      {section.type === 'interactive' && (
                        <span className="sidebar-section-badge">Interactive</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Progress */}
        <div className="sidebar-footer">
          <div className="sidebar-progress">
            <div className="sidebar-progress-label">
              <span>Progress</span>
              <span className="sidebar-progress-value">Chapter 1 / ???</span>
            </div>
            <div className="sidebar-progress-bar">
              <div className="sidebar-progress-fill" style={{ '--progress-width': '5%' }} />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
