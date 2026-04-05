import { useState, useRef, useEffect } from 'react';
import { chapters } from '../data/chapters';

export const useApp = () => {
  const [activeSection, setActiveSection] = useState('ch1-databases');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sectionRefs = useRef({});

  // Assuming we only have Chapter 1 for now
  const chapter = chapters[0];

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    const el = sectionRefs.current[sectionId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // Intersection observer for active section tracking
  useEffect(() => {
    const observers = [];
    const options = { 
      rootMargin: '-80px 0px -60% 0px', 
      threshold: 0 
    };

    chapter.sections.forEach(section => {
      const el = sectionRefs.current[section.id];
      if (!el) return;

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(section.id);
        }
      }, options);
      
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, [chapter.sections]);

  return {
    activeSection,
    sidebarOpen,
    sectionRefs,
    chapter,
    handleSectionClick,
    toggleSidebar,
  };
};
