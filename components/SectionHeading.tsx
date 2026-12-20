import React from 'react';

/** The heading every section opens with. */
export const SectionHeading: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div>
    <h2 className="title">
      {/* Names like ACM-ICPC stay on one line */}
      {title.split(/([A-Z]+-[A-Z]+)/).map((part, idx) => (idx % 2 ? <span key={idx} className="whitespace-nowrap">{part}</span> : part))}
    </h2>
    <p className="mt-3.5 max-w-[39rem] text-base lg:text-[1.0625rem] text-soft leading-relaxed text-pretty">{subtitle}</p>
  </div>
);
