'use client';

import React from 'react';
import { getAchievements, getEducation } from '@/data/localizedCvData';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from './SectionHeading';

interface Entry {
  id: string;
  title: string;
  organization: string;
  location?: string;
  date: string;
  note?: string;
  details?: string;
}

export const EducationLeadershipSection: React.FC = () => {
  const { t, locale } = useLanguage();
  const groups: { title: string; entries: Entry[] }[] = [
    {
      title: t('education.formalEducation'),
      entries: getEducation(locale).map((edu) => ({ ...edu, title: edu.degree, organization: edu.institution, date: edu.period, note: edu.badge })),
    },
    {
      title: t('education.honors'),
      entries: getAchievements(locale).map((item) => ({ ...item, date: item.year, details: item.description })),
    },
  ];

  return (
    <section id="education" className="shell pt-20 sm:pt-28">
      <SectionHeading title={t('education.title')} subtitle={t('education.subtitle')} />

      <div className="mt-9 sm:mt-11 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="pb-4 font-medium">{group.title}</h3>
            {group.entries.map((entry) => (
              <div key={entry.id} className="border-t border-line py-6">
                <p className="flex flex-wrap gap-x-4 text-[0.9375rem] lg:text-base text-soft">
                  <span>{entry.date}</span>{' '}
                  {entry.note && <span>{entry.note}</span>}
                </p>
                <h4 className="name mt-1">{entry.title}</h4>
                <p className="mt-1 flex flex-wrap gap-x-4 text-[0.9375rem] lg:text-base text-soft">
                  <span>{entry.organization}</span>{' '}
                  {entry.location && <span>{entry.location}</span>}
                </p>
                {entry.details && <p className="mt-2.5 text-copy leading-relaxed text-pretty">{entry.details}</p>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
