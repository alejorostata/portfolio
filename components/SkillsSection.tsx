'use client';

import React, { useState } from 'react';
import { getSkillCategories } from '@/data/localizedCvData';
import { useLanguage } from '@/context/LanguageContext';
import { Locale } from '@/types/i18n';
import { keepInPlace } from '@/lib/keepInPlace';
import { SectionHeading } from './SectionHeading';
import { TechList } from './TechLabel';

// The strongest skills per group, shown before "Show all": the first list everywhere, the second from tablets up.
// This only picks them. Their order comes from data/cvData.ts, which keeps related skills together.
const TOP_SKILLS: Record<string, [string[], string[]]> = {
  backend: [['Java 11/17/21', 'Spring Boot', 'Node.js / Express.js', 'REST APIs'], ['PHP / Laravel', 'C# / .NET', 'Python', 'Microservices', 'SQL']],
  frontend: [['Next.js (App Router)', 'Vue.js', 'React', 'React Native (iOS & Android)'], ['Flutter (iOS & Android)', 'Electron.js', 'TypeScript', 'Tailwind CSS', 'Web Accessibility (a11y / WCAG AA)']],
  devops: [['PostgreSQL / Supabase', 'MariaDB / MySQL', 'AWS (S3, Rekognition, CloudWatch, EC2)', 'Jenkins CI/CD'], ['Redis', 'RabbitMQ', 'Docker', 'Git', 'CouchDB / PouchDB']],
  integrations: [['Stripe (Payments)', 'NMI (Payments)', 'Twilio API', 'Claude Code AI'], ['Resend.com', 'Google Maps API', 'GitHub Copilot', 'Gemini AI', 'Jira (Agile/Scrum)']],
  leadership: [['Team Leadership (20 Engineers)', '1-on-1 Mentorship', 'Performance Evaluations (PAFs)', 'Sprint Governance'], ['Career Growth Roadmaps', 'Release Management']],
};

const CATEGORY_DESCRIPTIONS: Record<Locale, Record<string, string>> = {
  en: {
    backend: 'Enterprise Java Spring Boot architecture, microservices, RESTful APIs, and backend data processing.',
    frontend: 'High-performance modern web apps, cross-platform mobile systems, and accessible design architectures.',
    devops: 'Distributed SQL/NoSQL storage, AWS Cloud infrastructure, Docker containerization, and automated CI/CD.',
    integrations: 'AI-assisted developer tooling, third-party payment gateways, and enterprise communication APIs.',
    leadership: 'Technical leadership of 20 engineers, sprint governance in Jira, KPI reviews, and engineer mentorship.',
  },
  es: {
    backend: 'Arquitectura empresarial Java Spring Boot, microservicios, APIs RESTful y procesamiento de datos backend.',
    frontend: 'Aplicaciones web modernas de alto rendimiento, sistemas móviles multiplataforma y diseño accesible.',
    devops: 'Almacenamiento SQL/NoSQL distribuido, infraestructura en la nube AWS, contenedores Docker y CI/CD automatizado.',
    integrations: 'Herramientas de desarrollo asistidas por IA, pasarelas de pago de terceros y APIs de comunicación empresarial.',
    leadership: 'Liderazgo técnico de 20 ingenieros, gobernanza de sprints en Jira, revisiones de KPI y mentoría.',
  },
  fil: {
    backend: 'Arkitektura ng enterprise Java Spring Boot, microservices, RESTful APIs, at pagproseso ng data.',
    frontend: 'Mga makabagong web app na may mataas na performance, cross-platform mobile, at accessible na disenyo.',
    devops: 'Distribuited SQL/NoSQL storage, AWS Cloud infrastructure, Docker containerization, at automated CI/CD.',
    integrations: 'AI-assisted developer tooling, mga third-party payment gateway, at enterprise communication APIs.',
    leadership: 'Teknikal na pamumuno sa 20 inhinyero, pamamahala ng sprint sa Jira, KPI reviews, at paggabay sa inhinyero.',
  },
  de: {
    backend: 'Enterprise Java Spring Boot Architektur, Microservices, RESTful APIs und Backend-Datenverarbeitung.',
    frontend: 'Hochperformante moderne Web-Apps, plattformübergreifende Mobile-Systeme und barrierefreie Architekturen.',
    devops: 'Verteilte SQL/NoSQL-Speicher, AWS-Cloud-Infrastruktur, Docker-Containerisierung und automatisierte CI/CD.',
    integrations: 'KI-gestützte Entwickler-Tools, Drittanbieter-Zahlungsgateways und Enterprise-Kommunikations-APIs.',
    leadership: 'Technische Leitung von 20 Ingenieuren, Sprint-Governance in Jira, KPI-Bewertungen und Mentoring.',
  },
  fr: {
    backend: 'Architecture d\'entreprise Java Spring Boot, microservices, APIs RESTful et traitement de données.',
    frontend: 'Applications web modernes haute performance, systèmes mobiles multiplateformes et architecture accessible.',
    devops: 'Stockage SQL/NoSQL distribué, infrastructure cloud AWS, conteneurisation Docker et CI/CD automatisée.',
    integrations: 'Outils de développement assistés par l\'IA, passerelles de paiement tierces et API de communication.',
    leadership: 'Leadership technique de 20 ingénieurs, gouvernance de sprints Jira, évaluations KPI et mentorat.',
  },
  nl: {
    backend: 'Enterprise Java Spring Boot architectuur, microservices, RESTful API\'s en backend gegevensverwerking.',
    frontend: 'Hoogwaardige moderne webapplicaties, cross-platform mobiele systemen en toegankelijke architecturen.',
    devops: 'Gedistribueerde SQL/NoSQL-opslag, AWS Cloud-infrastructuur, Docker containerisatie en geautomatiseerde CI/CD.',
    integrations: 'AI-ondersteunde ontwikkelaarstools, externe betalingsgateways en enterprise communicatie-API\'s.',
    leadership: 'Technisch leiderschap van 20 engineers, sprint governance in Jira, KPI-evaluaties en mentorschap.',
  },
  ja: {
    backend: 'Java Spring Bootによる企業向けアーキテクチャ、マイクロサービス、RESTful APIおよびデータ処理。',
    frontend: '高性能なモダンWebアプリケーション、クロスプラットフォームモバイルおよびアクセシビリティ設計。',
    devops: '分散型SQL/NoSQLストレージ、AWSクラウドインフラ、Dockerコンテナ化およびCI/CD自動化。',
    integrations: 'AI支援開発ツール、サードパーティ決済ゲートウェイおよび企業向け通信API。',
    leadership: '20名のエンジニア統括、Jiraによるスプリントガバナンス、KPI評価および個別育成指導。',
  },
  ko: {
    backend: '엔터프라이즈 Java Spring Boot 아키텍처, 마이크로서비스, RESTful API 및 백엔드 데이터 처리.',
    frontend: '고성능 최신 웹 애플리케이션, 크로스 플랫폼 모바일 시스템 및 접근성 디자인 아키텍처.',
    devops: '분산 SQL/NoSQL 스토리지, AWS 클라우드 인프라, Docker 컨테이너화 및 자동화된 CI/CD 파이프라인.',
    integrations: 'AI 지원 개발자 도구, 타사 결제 게이트웨이 및 엔터프라이즈 커뮤니케이션 API.',
    leadership: '20명의 엔지니어 기술 리더십, Jira 기반 스프린트 거버넌스, KPI 성과 평가 및 멘토링.',
  },
  zh: {
    backend: '企业级 Java Spring Boot 系统架构、微服务、RESTful API 与后端数据处理。',
    frontend: '高性能现代 Web 应用程序、跨平台移动系统与高标准无障碍设计架构。',
    devops: '分布式 SQL/NoSQL 存储架构、AWS 云端基础设施、Docker 容器化与 CI/CD 自动化流水线。',
    integrations: 'AI 辅助研发工具链、第三方在线支付网关与企业级通信接口集成。',
    leadership: '20 名软件工程师技术管理、Jira 敏捷冲刺治理、KPI 绩效考核与工程师深度指导。',
  },
};

const LOCALIZED_SKILL_NAMES: Record<Locale, Record<string, string>> = {
  en: {},
  es: {
    'Monolith Architecture': 'Arquitectura Monolítica',
    'Microservices': 'Microservicios',
    '1-on-1 Mentorship': 'Mentoría 1 a 1',
    'Team Leadership (20 Engineers)': 'Liderazgo de Equipo (20 Ingenieros)',
    'Sprint Governance': 'Gobernanza de Sprints',
    'Performance Evaluations (PAFs)': 'Evaluaciones de Desempeño (PAF)',
    'Career Growth Roadmaps': 'Planes de Crecimiento Profesional',
    'Release Management': 'Gestión de Lanzamientos',
    'Web Accessibility (a11y / WCAG AA)': 'Accesibilidad Web (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (Pasarela de Pagos)',
    'NMI (Payments)': 'NMI (Pasarela de Pagos)',
    'Vercel (Hosting)': 'Vercel (Alojamiento Cloud)',
    'Jira (Agile/Scrum)': 'Jira (Agile / Scrum)',
  },
  fil: {
    'Monolith Architecture': 'Arkitekturang Monolith',
    'Microservices': 'Mga Microservice',
    '1-on-1 Mentorship': '1-on-1 na Pagtuturo',
    'Team Leadership (20 Engineers)': 'Pamumuno ng Koponan (20 Inhinyero)',
    'Sprint Governance': 'Pamamahala sa Sprint',
    'Performance Evaluations (PAFs)': 'Ebalwasyon ng Pagganap (PAFs)',
    'Career Growth Roadmaps': 'Plano sa Pag-unlad ng Karera',
    'Release Management': 'Pamamahala sa Pagpapalabas',
    'Web Accessibility (a11y / WCAG AA)': 'Web Accessibility (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (Mga Pagbabayad)',
    'NMI (Payments)': 'NMI (Mga Pagbabayad)',
    'Vercel (Hosting)': 'Vercel (Cloud Hosting)',
    'Jira (Agile/Scrum)': 'Jira (Agile / Scrum)',
  },
  de: {
    'Monolith Architecture': 'Monolithische Architektur',
    'Microservices': 'Microservices',
    '1-on-1 Mentorship': '1-zu-1-Mentoring',
    'Team Leadership (20 Engineers)': 'Teamleitung (20 Ingenieure)',
    'Sprint Governance': 'Sprint-Governance',
    'Performance Evaluations (PAFs)': 'Leistungs\u00ADbeurteilungen (PAFs)',
    'Career Growth Roadmaps': 'Karriere-Entwicklungs\u00ADpläne',
    'Release Management': 'Release-Management',
    'Web Accessibility (a11y / WCAG AA)': 'Barrierefreiheit (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (Zahlungs\u00ADabwicklung)',
    'NMI (Payments)': 'NMI (Zahlungs\u00ADabwicklung)',
    'Vercel (Hosting)': 'Vercel (Cloud-Hosting)',
    'Jira (Agile/Scrum)': 'Jira (Agile / Scrum)',
  },
  fr: {
    'Monolith Architecture': 'Architecture Monolithique',
    'Microservices': 'Microservices',
    '1-on-1 Mentorship': 'Mentorat 1 à 1',
    'Team Leadership (20 Engineers)': 'Leadership d\'Équipe (20 Ingénieurs)',
    'Sprint Governance': 'Gouvernance des Sprints',
    'Performance Evaluations (PAFs)': 'Évaluations de Performance (PAF)',
    'Career Growth Roadmaps': 'Plans de Dévelop\u00ADpement de Carrière',
    'Release Management': 'Gestion des Versions & Déploiements',
    'Web Accessibility (a11y / WCAG AA)': 'Accessibilité Web (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (Paiements)',
    'NMI (Payments)': 'NMI (Paiements)',
    'Vercel (Hosting)': 'Vercel (Hébergement Cloud)',
    'Jira (Agile/Scrum)': 'Jira (Agile / Scrum)',
  },
  nl: {
    'Monolith Architecture': 'Monolithische Architectuur',
    'Microservices': 'Microservices',
    '1-on-1 Mentorship': '1-op-1 Mentorschap',
    'Team Leadership (20 Engineers)': 'Team\u00ADleiderschap (20 Engineers)',
    'Sprint Governance': 'Sprint Governance',
    'Performance Evaluations (PAFs)': 'Prestatie\u00ADbeoordelingen (PAF)',
    'Career Growth Roadmaps': 'Loopbaan\u00ADontwikkelings\u00ADplannen',
    'Release Management': 'Release Management',
    'Web Accessibility (a11y / WCAG AA)': 'Web\u00ADtoegankelijkheid (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (Betalingen)',
    'NMI (Payments)': 'NMI (Betalingen)',
    'Vercel (Hosting)': 'Vercel (Cloud Hosting)',
    'Jira (Agile/Scrum)': 'Jira (Agile / Scrum)',
  },
  ja: {
    'Monolith Architecture': 'モノリシックアーキテクチャ',
    'Microservices': 'マイクロサービス',
    '1-on-1 Mentorship': '1対1のメンターシップ',
    'Team Leadership (20 Engineers)': 'チーム統括 (20名のエンジニア)',
    'Sprint Governance': 'スプリントガバナンス',
    'Performance Evaluations (PAFs)': '人事考課評価 (PAFs)',
    'Career Growth Roadmaps': 'キャリア成長ロードマップ',
    'Release Management': 'リリース管理',
    'Web Accessibility (a11y / WCAG AA)': 'Webアクセシビリティ (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (決済基盤)',
    'NMI (Payments)': 'NMI (決済基盤)',
    'Vercel (Hosting)': 'Vercel (クラウドホスティング)',
    'Jira (Agile/Scrum)': 'Jira (アジャイル / スクラム)',
  },
  ko: {
    'Monolith Architecture': '모놀리식 아키텍처',
    'Microservices': '마이크로서비스',
    '1-on-1 Mentorship': '1:1 멘토링',
    'Team Leadership (20 Engineers)': '팀 리더십 (20명의 엔지니어)',
    'Sprint Governance': '스프린트 거버넌스',
    'Performance Evaluations (PAFs)': '성과 평가 (PAFs)',
    'Career Growth Roadmaps': '커리어 성장 로드맵',
    'Release Management': '릴리스 관리',
    'Web Accessibility (a11y / WCAG AA)': '웹 접근성 (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (결제 시스템)',
    'NMI (Payments)': 'NMI (결제 시스템)',
    'Vercel (Hosting)': 'Vercel (클라우드 호스팅)',
    'Jira (Agile/Scrum)': 'Jira (애자일 / 스크럼)',
  },
  zh: {
    'Monolith Architecture': '单体架构',
    'Microservices': '微服务',
    '1-on-1 Mentorship': '一对一导师指导',
    'Team Leadership (20 Engineers)': '团队领导力 (20 名工程师)',
    'Sprint Governance': '敏捷冲刺治理',
    'Performance Evaluations (PAFs)': '绩效考核评估 (PAFs)',
    'Career Growth Roadmaps': '职业技术晋升路径',
    'Release Management': '发布与版本管理',
    'Web Accessibility (a11y / WCAG AA)': 'Web 无障碍标准 (a11y / WCAG AA)',
    'Stripe (Payments)': 'Stripe (在线支付集成)',
    'NMI (Payments)': 'NMI (在线支付集成)',
    'Vercel (Hosting)': 'Vercel (云端托管部署)',
    'Jira (Agile/Scrum)': 'Jira (敏捷 Scrum 治理)',
  },
};

function formatSkillName(skill: string, locale: Locale): string {
  return LOCALIZED_SKILL_NAMES[locale]?.[skill] || skill;
}

export const SkillsSection: React.FC = () => {
  const { t, locale } = useLanguage();
  const skillCategories = getSkillCategories(locale);
  const [showAll, setShowAll] = useState(false);
  const total = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

  return (
    <section id="skills" className="shell pt-20 sm:pt-28 [overflow-anchor:none]">
      <div>
        <SectionHeading title={t('skills.title')} subtitle={t('skills.subtitle')} />

        {/* One row per group, and every row uses the same columns, so logos and names line up down the whole section */}
        <div id="skills-groups" className="mt-9 sm:mt-11 border-b border-line">
          {skillCategories.map((category) => {
            const [top, topFromTablets] = TOP_SKILLS[category.id];
            const skills = category.skills.filter((skill) => showAll || top.includes(skill) || topFromTablets.includes(skill));

            return (
              <div
                key={category.id}
                className="py-5 sm:py-6 border-t border-line lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-x-6"
              >
                <div>
                  <h3 className="name lg:text-[1.375rem]">{category.name}</h3>
                  <p hidden={!showAll} className="mt-1.5 text-sm text-soft leading-relaxed">
                    {CATEGORY_DESCRIPTIONS[locale][category.id]}
                  </p>
                </div>
                <TechList
                  className="mt-4 lg:mt-1"
                  showDetail={showAll}
                  items={skills.map((skill) => ({
                    name: skill,
                    label: formatSkillName(skill, locale),
                    className: !showAll && !top.includes(skill) ? 'hidden md:block' : undefined,
                  }))}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="skills-groups"
          onClick={(event) => (showAll ? keepInPlace(event.currentTarget, () => setShowAll(false)) : setShowAll(true))}
          className="link mt-4 py-2"
        >
          {showAll ? t('experience.showLess') : t('skills.showAll').replace('{count}', String(total))}
        </button>
      </div>
    </section>
  );
};
