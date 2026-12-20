'use client';

import React from 'react';
import { getProjects } from '@/data/localizedCvData';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { TechLabel } from './TechLabel';

const STATUS: Record<string, string> = {
  production: 'projects.statusProduction',
  beta: 'projects.statusBeta',
  active_dev: 'projects.statusActiveDev',
  paused: 'projects.statusPaused',
};

export const ProjectsSection: React.FC = () => {
  const { t, locale } = useLanguage();
  const projects = getProjects(locale);

  return (
    <section id="projects" className="shell pt-20 sm:pt-28">
      <SectionHeading title={t('projects.title')} subtitle={t('projects.subtitle')} />

      <div className="mt-9 sm:mt-11 border-b border-line">
        {projects.map((project) => {
          const [name, kind = project.company || project.projectType] = project.title.split('—').map((part) => part.trim());

          return (
            <article
              key={project.id}
              className="border-t border-line py-7 sm:py-8 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-x-9"
            >
              <div>
                <h3 className="font-display font-light text-[2rem] lg:text-[2.375rem] leading-[1.1] tracking-[-0.02em]">{name}</h3>
                <p className="mt-2 text-[0.9375rem] lg:text-base text-soft leading-relaxed">{kind}</p>
                <p className="text-[0.9375rem] lg:text-base text-soft leading-relaxed">{t(STATUS[project.status ?? 'paused'] ?? STATUS.paused)}</p>
              </div>
              <div className="mt-4 md:mt-1.5">
                <p className="lg:text-[1.0625rem] text-copy leading-relaxed text-pretty">{project.description}</p>
                <ul
                  aria-label={t('projects.techStack')}
                  className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 text-[0.9375rem] leading-snug"
                >
                  {project.techStack.map((tech) => (
                    <li key={tech}>
                      <TechLabel name={tech} label={tech} showDetail />
                    </li>
                  ))}
                </ul>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link inline-block mt-3.5 py-2">
                    {t('projects.visitLiveSite')}
                    <span className="sr-only">: {name}</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
