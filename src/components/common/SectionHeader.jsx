import React from 'react';
import './SectionHeader.css';

const SectionHeader = ({ title, subtitle, className = '', isDark = false }) => {
  return (
    <div className={`section-header ${isDark ? 'text-light' : 'text-dark'} ${className}`}>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <h2 className="section-title">{title}</h2>
    </div>
  );
};

export default SectionHeader;
