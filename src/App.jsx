import { useApp } from './hooks/useApp.hook';
import Sidebar from './components/Sidebar';
import NoteCard from './components/NoteCard';
import { HttpJourney } from './components/HttpJourney/HttpJourney';
import './App.css';

function App() {
  const {
    activeSection,
    sidebarOpen,
    sectionRefs,
    chapter,
    handleSectionClick,
    toggleSidebar,
  } = useApp();

  return (
    <>
      <Sidebar
        activeSection={activeSection}
        onSectionClick={handleSectionClick}
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
      />

      <main className="main-content">
        {/* Mobile header */}
        <header className="mobile-header">
          <button className="hamburger" onClick={toggleSidebar}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <span className="mobile-header-title">System Design Notes</span>
        </header>

        {/* Chapter header */}
        <header className="chapter-header">
          <div className="chapter-badge">
            <span className="chapter-badge-icon">{chapter.icon}</span>
            <span>Chapter {chapter.number}</span>
          </div>
          <h1 className="chapter-title">{chapter.title}</h1>
          <p className="chapter-desc">
            Notes and interactive visualizations for understanding how systems grow from a single server
            to handling millions of users.
          </p>

          {/* Quick jump pills */}
          <nav className="chapter-jumps">
            {chapter.sections.map((section, idx) => (
              <button
                key={section.id}
                className={`chapter-jump ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => handleSectionClick(section.id)}
              >
                <span className="chapter-jump-num">{chapter.number}.{idx + 1}</span>
                <span>{section.title}</span>
              </button>
            ))}
          </nav>
        </header>

        {/* Sections */}
        <div className="sections-container">
          {chapter.sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              ref={el => sectionRefs.current[section.id] = el}
              className="section-wrapper"
            >
              {section.type === 'interactive' ? (
                <>
                  <h2 className="section-title">
                    <span className="section-title-num">{chapter.number}.{index + 1}</span>
                    {section.title}
                  </h2>
                  <div
                    className="interactive-wrapper"
                    style={{ '--animation-delay': `${index * 0.08}s` }}
                  >
                    <header className="interactive-header">
                      <span className="interactive-badge">Interactive</span>
                    </header>
                    <HttpJourney />
                  </div>
                </>
              ) : (
                <>
                  <h2 className="section-title">
                    <span className="section-title-num">{chapter.number}.{index + 1}</span>
                    {section.title}
                  </h2>
                  <NoteCard
                    section={section}
                    style={{ animationDelay: `${index * 0.08}s` }}
                  />
                </>
              )}
            </section>
          ))}
        </div>

        {/* Footer */}
        <footer className="main-footer">
          <div className="footer-divider" />
          <p>Keep learning. Keep building.</p>
        </footer>
      </main>
    </>
  );
}

export default App;
