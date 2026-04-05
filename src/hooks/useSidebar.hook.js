import { useState } from 'react';
import { SIDEBAR_CONSTANTS } from '../constants/sidebar.constants';

export const useSidebar = ({ onSectionClick, onToggle }) => {
  const [expandedChapter, setExpandedChapter] = useState(SIDEBAR_CONSTANTS.DEFAULT_CHAPTER);

  const handleChapterToggle = (id) => {
    setExpandedChapter(prev => prev === id ? null : id);
  };

  const handleSectionClick = (sectionId) => {
    onSectionClick(sectionId);
    
    // Close sidebar on mobile
    if (window.innerWidth < SIDEBAR_CONSTANTS.MOBILE_BREAKPOINT) {
      onToggle();
    }
  };

  return {
    expandedChapter,
    handleChapterToggle,
    handleSectionClick,
  };
};
