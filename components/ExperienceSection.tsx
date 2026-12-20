'use client';

import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { getExperiences } from '@/data/localizedCvData';
import { useLanguage } from '@/context/LanguageContext';
import { Locale } from '@/types/i18n';
import { keepInPlace } from '@/lib/keepInPlace';
import { SectionHeading } from './SectionHeading';
import { HighlightTech, TechLabel } from './TechLabel';

// Shown once the role is open. Two roles share a company, so closed rows stay free of repeated logos.
const COMPANY_LOGOS: Record<string, string> = {
  'kryterion-lead': '/images/companies/kryterion.jpeg',
  'kryterion-engineer': '/images/companies/kryterion.jpeg',
  'caceres-fullstack': '/images/companies/caceres.png',
  'caceres-system': '/images/companies/caceres.png',
};

const HIGHLIGHTS = 3;

// The tools each role is best known for, shown in the order of data/cvData.ts. The full list is one tap away.
// A role that isn't listed here shows all of its tools straight away.
const MAIN_TOOLS: Record<string, string[]> = {
  'kryterion-lead': [
    'Java 11/17/21 (Spring Boot)', 'TypeScript', 'Next.js', 'Vue.js', 'MariaDB / MySQL', 'REST API', 'Docker', 'Jenkins CI/CD',
  ],
  'kryterion-engineer': [
    'Java 11/17/21 (Spring Boot)', 'Node.js', 'AWS (S3, EC2, CloudWatch, Rekognition)', 'Stripe', 'Twilio API', 'RabbitMQ', 'Liquibase', 'Docker',
  ],
  'caceres-fullstack': [
    'Java 11/17/21 (Spring Boot)', 'PHP', 'REST API', 'MySQL', 'CouchDB', 'PouchDB', 'Electron JS', 'React Native',
  ],
};

const LOCALIZED_TECH_NAMES: Record<Locale, Record<string, string>> = {
  en: {},
  es: {
    '1-on-1 Mentorship': 'Mentoría 1 a 1',
    'KPI & PAF Evaluations': 'Evaluaciones de KPI y Desempeño',
    'Sprint Governance': 'Gobernanza de Sprints',
    'Agile Scrum': 'Agile Scrum',
    'Relational & NoSQL': 'Relacionales y NoSQL',
    'a11y / WCAG': 'Accesibilidad (a11y / WCAG)',
  },
  fil: {
    '1-on-1 Mentorship': '1-on-1 na Pagtuturo',
    'KPI & PAF Evaluations': 'Ebalwasyon ng KPI at PAF',
    'Sprint Governance': 'Pamamahala sa Sprint',
    'Agile Scrum': 'Agile Scrum',
    'Relational & NoSQL': 'Relational at NoSQL',
    'a11y / WCAG': 'Web Accessibility (a11y / WCAG)',
  },
  de: {
    '1-on-1 Mentorship': '1-zu-1-Mentoring',
    'KPI & PAF Evaluations': 'KPI- & Leistungs\u00ADbeurteilungen',
    'Sprint Governance': 'Sprint-Governance',
    'Agile Scrum': 'Agile Scrum',
    'Relational & NoSQL': 'Relationale & NoSQL-DBs',
    'a11y / WCAG': 'Barrierefreiheit (a11y / WCAG)',
  },
  fr: {
    '1-on-1 Mentorship': 'Mentorat 1 à 1',
    'KPI & PAF Evaluations': 'Évaluations KPI & Performances',
    'Sprint Governance': 'Gouvernance des Sprints',
    'Agile Scrum': 'Agile Scrum',
    'Relational & NoSQL': 'Relationnel & NoSQL',
    'a11y / WCAG': 'Accessibilité Web (a11y / WCAG)',
  },
  nl: {
    '1-on-1 Mentorship': '1-op-1 Mentorschap',
    'KPI & PAF Evaluations': 'KPI & Prestatie\u00ADbeoordelingen',
    'Sprint Governance': 'Sprint Governance',
    'Agile Scrum': 'Agile Scrum',
    'Relational & NoSQL': 'Relationeel & NoSQL',
    'a11y / WCAG': 'Web\u00ADtoegankelijkheid (a11y / WCAG)',
  },
  ja: {
    '1-on-1 Mentorship': '1対1メンターシップ',
    'KPI & PAF Evaluations': 'KPI & 人事考課評価',
    'Sprint Governance': 'スプリントガバナンス',
    'Agile Scrum': 'アジャイルスクラム',
    'Relational & NoSQL': 'リレーショナル & NoSQL',
    'a11y / WCAG': 'Webアクセシビリティ (a11y / WCAG)',
  },
  ko: {
    '1-on-1 Mentorship': '1:1 멘토링',
    'KPI & PAF Evaluations': 'KPI 및 성과 평가',
    'Sprint Governance': '스프린트 거버넌스',
    'Agile Scrum': '애자일 스크럼',
    'Relational & NoSQL': '관계형 및 NoSQL',
    'a11y / WCAG': '웹 접근성 (a11y / WCAG)',
  },
  zh: {
    '1-on-1 Mentorship': '一对一导师指导',
    'KPI & PAF Evaluations': 'KPI 与绩效考核评估',
    'Sprint Governance': '敏捷冲刺治理',
    'Agile Scrum': '敏捷 Scrum 实践',
    'Relational & NoSQL': '关系型与 NoSQL 数据库',
    'a11y / WCAG': '无障碍标准 (a11y / WCAG)',
  },
};

function formatTechName(tech: string, locale: Locale): string {
  return LOCALIZED_TECH_NAMES[locale]?.[tech] || tech;
}

// The date, the role and its details, and the sign that opens it, in the same columns in every row
const COLUMNS = 'md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)_1.25rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_1.25rem] md:gap-x-9';

export const ExperienceSection: React.FC = () => {
  const { t, locale } = useLanguage();
  const experiences = getExperiences(locale);
  const [openId, setOpenId] = useState<string | null>('kryterion-lead');
  const [showAllItems, setShowAllItems] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);

  const handleRoleClick = (button: HTMLElement, id: string) => {
    keepInPlace(button, () => {
      setOpenId(id === openId ? null : id);
      setShowAllItems(false);
      setShowAllTools(false);
    });
  };

  const handleShowAll = (button: HTMLElement, isShown: boolean, setIsShown: (value: boolean) => void) => {
    if (isShown) keepInPlace(button, () => setIsShown(false));
    else setIsShown(true);
  };

  return (
    <section id="experience" className="shell pt-20 sm:pt-28 [overflow-anchor:none]">
      <SectionHeading title={t('experience.title')} subtitle={t('experience.subtitle')} />

      <div className="mt-9 sm:mt-11 border-b border-line">
        {experiences.map((exp) => {
          const isOpen = exp.id === openId;
          const mainTools = MAIN_TOOLS[exp.id];
          const allItems = isOpen && showAllItems;
          const allTools = isOpen && showAllTools;
          const Sign = isOpen ? Minus : Plus;

          return (
            <div key={exp.id} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  id={`exp-role-${exp.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`exp-details-${exp.id}`}
                  onClick={(event) => handleRoleClick(event.currentTarget, exp.id)}
                  className={`group relative block w-full py-5 sm:py-6 pr-9 md:pr-0 text-left cursor-pointer ${COLUMNS}`}
                >
                  <span className="block md:pt-1 text-[0.9375rem] lg:text-base text-soft">{exp.period}</span>{' '}
                  <span className="block min-w-0">
                    <span className="name block underline underline-offset-[0.2em] decoration-1 decoration-transparent group-hover:decoration-edge transition-colors">{exp.role}</span>{' '}
                    <span className="mt-1 flex flex-wrap gap-x-4 text-[0.9375rem] lg:text-base text-soft">
                      <span>{exp.company}</span> <span>{exp.location}</span>
                    </span>
                  </span>
                  <Sign
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="absolute md:static right-0 bottom-1/2 translate-y-1/2 md:translate-y-0 md:mt-1 w-5 h-5 text-soft group-hover:text-ink transition-colors"
                  />
                </button>
              </h3>

              <div id={`exp-details-${exp.id}`} hidden={!isOpen} className={`pb-8 sm:pb-9 ${isOpen ? COLUMNS : ''}`}>
                <div className="hidden md:block">
                  <img
                    src={COMPANY_LOGOS[exp.id]}
                    alt=""
                    width={44}
                    height={44}
                    loading="lazy"
                    className="company-logo w-11 h-11 rounded-md object-contain bg-white"
                  />
                </div>
                <div className="min-w-0 text-copy leading-relaxed lg:text-[1.0625rem]">
                  <p hidden={!allItems} className="mb-4"><HighlightTech text={exp.summary} /></p>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li key={responsibility} hidden={idx >= HIGHLIGHTS && !allItems}><HighlightTech text={responsibility} /></li>
                    ))}
                  </ul>
                  {exp.responsibilities.length > HIGHLIGHTS && (
                    <button
                      type="button"
                      aria-expanded={allItems}
                      aria-describedby={`exp-role-${exp.id}`}
                      onClick={(event) => handleShowAll(event.currentTarget, showAllItems, setShowAllItems)}
                      className="link mt-1.5 py-2 text-base text-ink"
                    >
                      {allItems
                        ? t('experience.showLess')
                        : t('experience.showAllItems').replace('{count}', String(exp.responsibilities.length))}
                    </button>
                  )}

                  <h4 className="sr-only">{t('experience.techStack')}</h4>
                  <div id={`exp-tools-${exp.id}`} className="mt-5 text-[0.9375rem] text-ink leading-snug">
                    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-3.5">
                      {exp.technologies.filter((tool) => !mainTools || allTools || mainTools.includes(tool)).map((tool) => (
                        <li key={tool}>
                          <TechLabel name={tool} label={formatTechName(tool, locale)} showDetail={!mainTools || allTools} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  {mainTools && (
                    <button
                      type="button"
                      aria-expanded={allTools}
                      aria-controls={`exp-tools-${exp.id}`}
                      aria-describedby={`exp-role-${exp.id}`}
                      onClick={(event) => handleShowAll(event.currentTarget, showAllTools, setShowAllTools)}
                      className="link mt-2.5 py-2 text-base text-ink"
                    >
                      {allTools
                        ? t('experience.showLess')
                        : t('experience.showAllTools').replace('{count}', String(exp.technologies.length))}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
