import React from 'react';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  as?: 'h1' | 'h2' | 'h3';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  eyebrow,
  title,
  subtitle,
  centered = false,
  as: HeadingTag = 'h2',
}) => {
  return (
    <div className={`section-title-wrap ${centered ? 'centered' : ''}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <HeadingTag className="section-heading">{title}</HeadingTag>
      <div className="section-accent" />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};
