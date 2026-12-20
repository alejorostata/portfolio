import { Locale } from '@/types/i18n';
import { Experience, Project, SkillCategory, Education, Achievement } from '@/types/portfolio';
import { EXPERIENCES, PROJECTS, SKILL_CATEGORIES, EDUCATION, ACHIEVEMENTS } from './cvData';

// Localized helper to translate dynamic data content seamlessly across all 7 languages

export function getSkillCategories(locale: Locale): SkillCategory[] {
  if (locale === 'en') return SKILL_CATEGORIES;

  const categoryNames: Record<Locale, Record<string, string>> = {
    en: {},
    ja: {
      backend: 'バックエンド & API',
      frontend: 'フロントエンド、モバイル & デスクトップ',
      devops: 'データベース、クラウド & CI/CD',
      integrations: '外部連携 & AIツール',
      leadership: 'リーダーシップ & ガバナンス',
    },
    es: {
      backend: 'Backend y APIs',
      frontend: 'Frontend, Móvil y Escritorio',
      devops: 'Bases de Datos, Nube y CI/CD',
      integrations: 'Integraciones y Herramientas IA',
      leadership: 'Liderazgo y Gobernanza',
    },
    de: {
      backend: 'Backend & APIs',
      frontend: 'Frontend, Mobile & Desktop',
      devops: 'Datenbanken, Cloud & CI/CD',
      integrations: 'Integrationen & KI-Tools',
      leadership: 'Leadership & Governance',
    },
    fr: {
      backend: 'Backend & APIs',
      frontend: 'Frontend, Mobile & Desktop',
      devops: 'Bases de Données, Cloud & CI/CD',
      integrations: 'Intégrations & Outils IA',
      leadership: 'Leadership & Gouvernance',
    },
    nl: {
      backend: 'Backend & APIs',
      frontend: 'Frontend, Mobiel & Desktop',
      devops: 'Databases, Cloud & CI/CD',
      integrations: 'Integraties & AI Tools',
      leadership: 'Leiderschap & Governance',
    },
    ko: {
      backend: '백엔드 & API',
      frontend: '프론트엔드, 모바일 & 데스크톱',
      devops: '데이터베이스, 클라우드 & CI/CD',
      integrations: '연동 & AI 개발 도구',
      leadership: '리더십 & 거버넌스',
    },
    zh: {
      backend: '后端与 API',
      frontend: '前端、移动端与桌面端',
      devops: '数据库、云原生与 CI/CD',
      integrations: '第三方集成与 AI 生产力工具',
      leadership: '技术领导力与敏捷治理',
    },
    fil: {
      backend: 'Backend at Mga API',
      frontend: 'Frontend, Mobile at Desktop',
      devops: 'Databases, Cloud at CI/CD',
      integrations: 'Mga Integrasyon at AI Tools',
      leadership: 'Pamumuno at Pamamahala',
    },
  };

  return SKILL_CATEGORIES.map((cat) => ({
    ...cat,
    name: categoryNames[locale]?.[cat.id] || cat.name,
  }));
}

export function getExperiences(locale: Locale): Experience[] {
  if (locale === 'en') return EXPERIENCES;

  return EXPERIENCES.map((exp) => {
    if (locale === 'es') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: 'Líder de Equipo de Ingeniería de Software',
          company: 'Kryterion, Inc. (Plataforma Webassessor)',
          location: 'Remoto / Phoenix, Arizona, EE. UU.',
          period: 'Oct 2024 — Sept 2026',
          summary: 'Lideré cuatro equipos de ingeniería en Webassessor, la plataforma de exámenes en línea de Kryterion, sin dejar de programar.',
          responsibilities: [
            'Diseñé y lideré el desarrollo de aplicaciones SaaS multi-inquilino para Webassessor con Java (Spring Boot), TypeScript, Vue.js, React, React Native y bases de datos SQL.',
            'Guié a cuatro equipos en la planificación, las decisiones técnicas y cada sprint en Jira, en colaboración con product owners, analistas de negocio, diseñadores de UI, QA, DevOps y partes interesadas.',
            'Seguí programando en cada sprint, sobre todo APIs RESTful, lógica de negocio segura y estabilidad del sistema.',
            'Aceleré el desarrollo y mejoré la revisión de código con herramientas de IA (GitHub Copilot, Claude Code AI, Gemini).',
            'Supervisé las mejoras de velocidad y las auditorías de accesibilidad (WCAG) con Chrome DevTools y Lighthouse.',
            'Coordiné los congelamientos de código y los lanzamientos con Release Managers y DevOps, desde QA y UAT hasta producción.',
            'Fui mentor de ingenieros en reuniones individuales periódicas, evalué su desempeño y les ayudé a planificar su carrera.',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: 'Ingeniero de Software (Full Stack)',
          company: 'Kryterion, Inc. (Plataforma Webassessor)',
          location: 'Remoto / Phoenix, Arizona, EE. UU.',
          period: 'Nov 2023 — Oct 2024',
          summary: 'Desarrollé servicios backend para Webassessor, con integraciones de AWS, pagos y mensajería, y cambios automatizados de base de datos.',
          responsibilities: [
            'Desarrollé servicios backend y microservicios escalables con Java (Spring Boot) y Node.js.',
            'Usé AWS S3 para procesar archivos, AWS Rekognition para verificar identidades, y CloudWatch y DataDog para monitorear el sistema.',
            'Conecté pagos y mensajes de texto mediante Stripe, NMI y Twilio, incluidos códigos de un solo uso.',
            'Protegí APIs RESTful con JWT, las probé en Postman y usé RabbitMQ para las colas, Redis para la caché y Liquibase para los cambios de base de datos.',
            'Usé Docker, Jenkins CI/CD y Jira para mantener lanzamientos rápidos y confiables.',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: 'Desarrollador Full Stack',
          company: 'Arquidiócesis de Cáceres',
          location: 'Híbrido / Ciudad de Naga, Filipinas',
          period: 'Sept 2021 — Nov 2023',
          summary: 'Desarrollé aplicaciones web, de escritorio y móviles para la arquidiócesis, junto con sus APIs y bases de datos.',
          responsibilities: [
            'Diseñé y lancé aplicaciones web multi-inquilino con una base de datos separada por inquilino, usando Java, PHP y React.',
            'Desarrollé sistemas financieros y de informes, con REST APIs seguras para tareas administrativas y automatización de documentos.',
            'Desarrollé aplicaciones de escritorio a medida con Electron y aplicaciones móviles, y configuré los servidores.',
            'Optimicé consultas y audité datos en bases relacionales y NoSQL (MySQL, CouchDB/PouchDB) para mantener los sistemas disponibles y en regla.',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: 'Desarrollador de Sistemas',
          company: 'Arquidiócesis de Cáceres',
          location: 'Presencial / Ciudad de Naga, Filipinas',
          period: 'Dic 2016 — Ago 2021',
          summary: 'Desarrollé software a medida que modernizó la forma de trabajar de los departamentos.',
          responsibilities: [
            'Desarrollé software a medida para la programación de actividades, la gestión de registros, el seguimiento de contribuciones y los informes financieros.',
            'Diseñé bases de datos relacionales y NoSQL (MySQL, CouchDB), escribí la lógica backend y creé interfaces de usuario accesibles.',
          ],
        };
      }
    }

    if (locale === 'fil') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: 'Software Engineering Team Lead',
          company: 'Kryterion, Inc. (Webassessor Platform)',
          location: 'Remote / Phoenix, Arizona, USA',
          period: 'Okt 2024 — Set 2026',
          summary: 'Pinamunuan ang apat na engineering team sa Webassessor, ang online exam platform ng Kryterion, habang patuloy na nagko-code.',
          responsibilities: [
            'Nagdisenyo at namuno sa pagbuo ng mga multi-tenant SaaS application para sa Webassessor gamit ang Java (Spring Boot), TypeScript, Vue.js, React, React Native, at mga SQL database.',
            'Ginabayan ang apat na team sa pagpaplano, mga teknikal na desisyon, at bawat sprint sa Jira, kasama ang mga product owner, business analyst, UI designer, QA, DevOps, at stakeholder.',
            'Patuloy na nag-code sa bawat sprint, lalo na sa mga RESTful API, ligtas na business logic, at katatagan ng sistema.',
            'Pinabilis ang development at pinahusay ang code review gamit ang mga AI tool (GitHub Copilot, Claude Code AI, Gemini).',
            'Pinangasiwaan ang pagpapabilis ng site at mga accessibility (WCAG) audit gamit ang Chrome DevTools at Lighthouse.',
            'Inayos ang mga code freeze at release kasama ang mga release manager at DevOps, mula QA at UAT hanggang production.',
            'Nag-mentor ng mga inhinyero sa regular na 1-on-1, sinuri ang kanilang performance, at tinulungan silang planuhin ang kanilang karera.',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: 'Software Engineer (Full Stack)',
          company: 'Kryterion, Inc. (Webassessor Platform)',
          location: 'Remote / Phoenix, Arizona, USA',
          period: 'Nob 2023 — Okt 2024',
          summary: 'Bumuo ng mga backend service para sa Webassessor, kasama ang mga integrasyon sa AWS, bayad, at mensahe, at automated na pagbabago sa database.',
          responsibilities: [
            'Bumuo ng mga scalable na backend service at microservice gamit ang Java (Spring Boot) at Node.js.',
            'Ginamit ang AWS S3 sa pagproseso ng mga file, AWS Rekognition sa pagkumpirma ng pagkakakilanlan, at CloudWatch at DataDog sa pagbabantay ng sistema.',
            'Ikinonekta ang bayad at text message gamit ang Stripe, NMI, at Twilio, kasama ang mga one-time passcode.',
            'Siniguro ang mga RESTful API gamit ang JWT, sinubok sa Postman, at ginamit ang RabbitMQ para sa mga queue, Redis para sa caching, at Liquibase para sa mga pagbabago sa database.',
            'Ginamit ang Docker, Jenkins CI/CD, at Jira para manatiling mabilis at maaasahan ang mga release.',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: 'Full Stack Developer',
          company: 'Arkodyosesis ng Caceres',
          location: 'Hybrid / Lungsod ng Naga, Pilipinas',
          period: 'Set 2021 — Nob 2023',
          summary: 'Bumuo ng mga web, desktop, at mobile application para sa arkidiyosesis, pati ang kanilang mga API at database.',
          responsibilities: [
            'Nagdisenyo at naglunsad ng mga multi-tenant web application na may hiwalay na database ang bawat tenant, gamit ang Java, PHP, at React.',
            'Bumuo ng mga sistemang pinansyal at pang-ulat, na may mga ligtas na REST API para sa gawaing administratibo at document automation.',
            'Bumuo ng mga pasadyang desktop app gamit ang Electron at mga mobile app, at nag-set up ng mga server.',
            'Pinahusay ang mga query at sinuri ang data sa mga relational at NoSQL database (MySQL, CouchDB/PouchDB) para manatiling available at sumusunod sa patakaran ang mga sistema.',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: 'System Developer',
          company: 'Arkodyosesis ng Caceres',
          location: 'On-Site / Lungsod ng Naga, Pilipinas',
          period: 'Dis 2016 — Ago 2021',
          summary: 'Bumuo ng pasadyang software na nagmoderno sa paraan ng pagtatrabaho ng mga departamento.',
          responsibilities: [
            'Bumuo ng pasadyang software para sa pag-iskedyul, pag-iingat ng rekord, pagsubaybay sa kontribusyon, at ulat pinansyal.',
            'Nagdisenyo ng mga relational at NoSQL database (MySQL, CouchDB), sumulat ng backend logic, at bumuo ng mga accessible na user interface.',
          ],
        };
      }
    }

    if (locale === 'de') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: 'Software Engineering Team Lead',
          company: 'Kryterion, Inc. (Webassessor-Plattform)',
          location: 'Remote / Phoenix, Arizona, USA',
          period: 'Okt 2024 — Sept 2026',
          summary: 'Vier Engineering-Teams an Webassessor geleitet, der Online-Prüfungsplattform von Kryterion, und dabei selbst weiter programmiert.',
          responsibilities: [
            'Mandantenfähige SaaS-Anwendungen für Webassessor entworfen und ihre Entwicklung geleitet, mit Java (Spring Boot), TypeScript, Vue.js, React, React Native und SQL-Datenbanken.',
            'Vier Teams bei Planung, technischen Entscheidungen und jedem Sprint in Jira geführt, in Zusammenarbeit mit Product Ownern, Business-Analysten, UI-Designern, QA, DevOps und Stakeholdern.',
            'In jedem Sprint selbst programmiert, vor allem RESTful APIs, sichere Geschäftslogik und Systemstabilität.',
            'Die Entwicklung beschleunigt und Code-Reviews verbessert, mit KI-Tools (GitHub Copilot, Claude Code AI, Gemini).',
            'Die Verbesserung der Ladezeiten und Audits zur Barrierefreiheit (WCAG) mit Chrome DevTools und Lighthouse betreut.',
            'Code Freezes und Releases mit Release Managern und DevOps abgestimmt, von QA und UAT bis zur Produktion.',
            'Ingenieure in regelmäßigen Einzelgesprächen betreut, ihre Leistung beurteilt und sie bei der Karriereplanung unterstützt.',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: 'Software Engineer (Full Stack)',
          company: 'Kryterion, Inc. (Webassessor-Plattform)',
          location: 'Remote / Phoenix, Arizona, USA',
          period: 'Nov 2023 — Okt 2024',
          summary: 'Backend-Dienste für Webassessor entwickelt, mit Anbindungen an AWS, Zahlungs- und Nachrichtendienste sowie automatisierten Datenbankänderungen.',
          responsibilities: [
            'Skalierbare Backend-Dienste und Microservices mit Java (Spring Boot) und Node.js entwickelt.',
            'AWS S3 zur Dateiverarbeitung, AWS Rekognition zur Identitätsprüfung sowie CloudWatch und DataDog zur Überwachung eingesetzt.',
            'Zahlungen und SMS über Stripe, NMI und Twilio angebunden, einschließlich Einmalcodes.',
            'RESTful APIs mit JWT abgesichert, in Postman getestet und RabbitMQ für Warteschlangen, Redis für Caching sowie Liquibase für Datenbankänderungen genutzt.',
            'Mit Docker, Jenkins CI/CD und Jira für schnelle und zuverlässige Releases gesorgt.',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: 'Full Stack Entwickler',
          company: 'Erzdiözese Caceres',
          location: 'Hybrid / Naga City, Philippinen',
          period: 'Sept 2021 — Nov 2023',
          summary: 'Web-, Desktop- und mobile Anwendungen für die Erzdiözese entwickelt, samt APIs und Datenbanken.',
          responsibilities: [
            'Mandantenfähige Webanwendungen mit eigener Datenbank je Mandant entworfen und eingeführt, mit Java, PHP und React.',
            'Finanz- und Berichtssysteme entwickelt, mit sicheren REST APIs für Verwaltungsaufgaben und Dokumentenautomatisierung.',
            'Eigene Desktop-Apps mit Electron sowie mobile Apps entwickelt und die Server eingerichtet.',
            'Abfragen optimiert und Daten in relationalen und NoSQL-Datenbanken (MySQL, CouchDB/PouchDB) geprüft, damit Systeme verfügbar und regelkonform bleiben.',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: 'Systementwickler',
          company: 'Erzdiözese Caceres',
          location: 'Vor Ort / Naga City, Philippinen',
          period: 'Dez 2016 — Aug 2021',
          summary: 'Individuelle Software entwickelt, die die Arbeitsweise der Abteilungen modernisiert hat.',
          responsibilities: [
            'Individuelle Software für Terminplanung, Aktenverwaltung, die Erfassung von Beiträgen und Finanzberichte entwickelt.',
            'Relationale und NoSQL-Datenbanken (MySQL, CouchDB) entworfen, die Backend-Logik geschrieben und barrierefreie Oberflächen gebaut.',
          ],
        };
      }
    }

    if (locale === 'fr') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: 'Lead Tech Ingénierie Logicielle',
          company: 'Kryterion, Inc. (Plateforme Webassessor)',
          location: 'Télétravail / Phoenix, Arizona, États-Unis',
          period: 'Oct 2024 — Sept 2026',
          summary: 'Direction de quatre équipes d\'ingénierie sur Webassessor, la plateforme d\'examens en ligne de Kryterion, tout en continuant à coder.',
          responsibilities: [
            'Conception et direction du développement d\'applications SaaS multi-locataires pour Webassessor avec Java (Spring Boot), TypeScript, Vue.js, React, React Native et des bases de données SQL.',
            'Accompagnement de quatre équipes dans la planification, les décisions techniques et chaque sprint dans Jira, en collaboration avec les product owners, les analystes métier, les UI designers, la QA, l\'équipe DevOps et les parties prenantes.',
            'Code écrit à chaque sprint, surtout des RESTful APIs, une logique métier sécurisée et la stabilité du système.',
            'Développement accéléré et revues de code plus exigeantes grâce aux outils d\'IA (GitHub Copilot, Claude Code AI, Gemini).',
            'Supervision des gains de vitesse et des audits d\'accessibilité (WCAG) avec Chrome DevTools et Lighthouse.',
            'Coordination des gels de code et des mises en production avec les release managers et l\'équipe DevOps, de la QA et l\'UAT à la production.',
            'Mentorat des ingénieurs lors de points individuels réguliers, évaluation de leurs performances et aide à leur plan de carrière.',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: 'Ingénieur Logiciel (Full Stack)',
          company: 'Kryterion, Inc. (Plateforme Webassessor)',
          location: 'Télétravail / Phoenix, Arizona, États-Unis',
          period: 'Nov 2023 — Oct 2024',
          summary: 'Développement de services backend pour Webassessor, avec intégrations AWS, paiement et messagerie, et évolutions automatisées de la base de données.',
          responsibilities: [
            'Développement de services backend et de microservices évolutifs avec Java (Spring Boot) et Node.js.',
            'Utilisation d\'AWS S3 pour traiter les fichiers, d\'AWS Rekognition pour vérifier les identités, et de CloudWatch et DataDog pour surveiller le système.',
            'Intégration des paiements et SMS avec Stripe, NMI et Twilio, y compris les codes à usage unique.',
            'Sécurisation des RESTful APIs avec JWT, tests dans Postman, files d\'attente RabbitMQ, cache Redis et évolutions de la base de données avec Liquibase.',
            'Utilisation de Docker, Jenkins CI/CD et Jira pour des livraisons rapides et fiables.',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: 'Développeur Full Stack',
          company: 'Archidiocèse de Cáceres',
          location: 'Hybride / Naga City, Philippines',
          period: 'Sept 2021 — Nov 2023',
          summary: 'Développement d\'applications web, desktop et mobiles pour l\'archidiocèse, avec leurs API et bases de données.',
          responsibilities: [
            'Conception et lancement d\'applications web multi-locataires avec une base de données distincte par locataire, en Java, PHP et React.',
            'Création de systèmes financiers et de reporting, avec des REST APIs sécurisées pour les tâches administratives et l\'automatisation de documents.',
            'Création d\'applications desktop sur mesure avec Electron et d\'applications mobiles, et mise en place des serveurs.',
            'Optimisation des requêtes et audit des données dans des bases relationnelles et NoSQL (MySQL, CouchDB/PouchDB) pour garder des systèmes disponibles et conformes.',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: 'Développeur Systèmes',
          company: 'Archidiocèse de Cáceres',
          location: 'Sur Site / Naga City, Philippines',
          period: 'Déc 2016 — Août 2021',
          summary: 'Création de logiciels sur mesure qui ont modernisé le travail des services.',
          responsibilities: [
            'Création de logiciels sur mesure pour la planification, la tenue des dossiers, le suivi des contributions et les rapports financiers.',
            'Conception de bases relationnelles et NoSQL (MySQL, CouchDB), écriture de la logique backend et création d\'interfaces accessibles.',
          ],
        };
      }
    }

    if (locale === 'nl') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: 'Software Engineering Team Lead',
          company: 'Kryterion, Inc. (Webassessor Platform)',
          location: 'Remote / Phoenix, Arizona, VS',
          period: 'Okt 2024 — Sept 2026',
          summary: 'Vier engineeringteams geleid aan Webassessor, het online examenplatform van Kryterion, en zelf blijven programmeren.',
          responsibilities: [
            'Multi-tenant SaaS-applicaties voor Webassessor ontworpen en de ontwikkeling geleid, met Java (Spring Boot), TypeScript, Vue.js, React, React Native en SQL-databases.',
            'Vier teams begeleid bij planning, technische beslissingen en elke sprint in Jira, in samenwerking met product owners, businessanalisten, UI-designers, QA, DevOps en stakeholders.',
            'Elke sprint zelf geprogrammeerd, vooral aan RESTful API\'s, veilige bedrijfslogica en systeemstabiliteit.',
            'De ontwikkeling versneld en codereviews verbeterd met AI-tools (GitHub Copilot, Claude Code AI, Gemini).',
            'Toezicht gehouden op snelheidsverbeteringen en toegankelijkheidsaudits (WCAG) met Chrome DevTools en Lighthouse.',
            'Code freezes en releases afgestemd met releasemanagers en DevOps, van QA en UAT tot productie.',
            'Engineers begeleid in regelmatige 1-op-1-gesprekken, hun prestaties beoordeeld en geholpen met hun loopbaanplanning.',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: 'Software Engineer (Full Stack)',
          company: 'Kryterion, Inc. (Webassessor Platform)',
          location: 'Remote / Phoenix, Arizona, VS',
          period: 'Nov 2023 — Okt 2024',
          summary: 'Backendservices gebouwd voor Webassessor, met koppelingen voor AWS, betalingen en berichten en geautomatiseerde databasewijzigingen.',
          responsibilities: [
            'Schaalbare backendservices en microservices gebouwd met Java (Spring Boot) en Node.js.',
            'AWS S3 gebruikt om bestanden te verwerken, AWS Rekognition om identiteiten te controleren, en CloudWatch en DataDog om het systeem te bewaken.',
            'Betalingen en sms gekoppeld via Stripe, NMI en Twilio, inclusief eenmalige codes.',
            'RESTful API\'s beveiligd met JWT, getest in Postman, en RabbitMQ gebruikt voor wachtrijen, Redis voor caching en Liquibase voor databasewijzigingen.',
            'Docker, Jenkins CI/CD en Jira gebruikt om releases snel en betrouwbaar te houden.',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: 'Full Stack Developer',
          company: 'Aartsbisdom van Cáceres',
          location: 'Hybride / Naga City, Filipijnen',
          period: 'Sept 2021 — Nov 2023',
          summary: 'Web-, desktop- en mobiele applicaties gebouwd voor het aartsbisdom, met de bijbehorende API\'s en databases.',
          responsibilities: [
            'Multi-tenant webapplicaties ontworpen en gelanceerd met een aparte database per tenant, met Java, PHP en React.',
            'Financiële en rapportagesystemen gebouwd, met veilige REST API\'s voor administratief werk en documentautomatisering.',
            'Desktopapps op maat gebouwd met Electron, naast mobiele apps, en de servers ingericht.',
            'Query\'s geoptimaliseerd en gegevens gecontroleerd in relationele en NoSQL-databases (MySQL, CouchDB/PouchDB), zodat systemen beschikbaar en conform de regels blijven.',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: 'Systeemontwikkelaar',
          company: 'Aartsbisdom van Cáceres',
          location: 'Op Locatie / Naga City, Filipijnen',
          period: 'Dec 2016 — Aug 2021',
          summary: 'Maatwerksoftware gebouwd die de werkwijze van de afdelingen moderniseerde.',
          responsibilities: [
            'Maatwerksoftware gebouwd voor planning, dossierbeheer, het bijhouden van bijdragen en financiële rapportage.',
            'Relationele en NoSQL-databases (MySQL, CouchDB) ontworpen, de backendlogica geschreven en toegankelijke interfaces gebouwd.',
          ],
        };
      }
    }

    if (locale === 'ja') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: 'ソフトウェアエンジニアリング チームリード',
          company: 'Kryterion 社 (Webassessor プラットフォーム)',
          location: 'リモート / 米国 アリゾナ州 フェニックス',
          period: '2024年10月 — 2026年9月',
          summary: 'Kryterionのオンライン試験プラットフォーム「Webassessor」で4つの開発チームを率い、自らもコードを書き続けました。',
          responsibilities: [
            'Java (Spring Boot)、TypeScript、Vue.js、React、React Native、SQLデータベースを用いて、Webassessor向けのマルチテナントSaaSアプリケーションを設計し、開発を主導。',
            '4つのチームの計画、技術的な意思決定、Jiraでの各スプリントを指導し、プロダクトオーナー、ビジネスアナリスト、UIデザイナー、QA、DevOps、ステークホルダーと連携。',
            '毎スプリント自らもコードを書き、主にRESTful API、安全な業務ロジック、システムの安定性を担当。',
            'AIツール（GitHub Copilot、Claude Code AI、Gemini）を活用し、開発を加速してコードレビューの水準を向上。',
            'Chrome DevToolsとLighthouseを使った表示速度の改善とアクセシビリティ（WCAG）監査を統括。',
            'リリースマネージャーやDevOpsと連携し、QA・UATから本番環境までのコードフリーズとリリースを調整。',
            '定期的な1on1でエンジニアを指導し、業績を評価してキャリア計画を支援。',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: 'フルスタック ソフトウェアエンジニア',
          company: 'Kryterion 社 (Webassessor プラットフォーム)',
          location: 'リモート / 米国 アリゾナ州 フェニックス',
          period: '2023年11月 — 2024年10月',
          summary: 'Webassessorのバックエンドサービスを開発し、AWS・決済・メッセージ機能の連携とデータベース変更の自動化に取り組みました。',
          responsibilities: [
            'Java (Spring Boot) とNode.jsで、拡張性の高いバックエンドサービスとマイクロサービスを開発。',
            'ファイル処理にAWS S3、本人確認にAWS Rekognition、システム監視にCloudWatchとDataDogを活用。',
            'Stripe、NMI、Twilioを使い、決済、SMS、ワンタイムパスコードを連携。',
            'RESTful APIをJWTで保護してPostmanでテストし、キューにRabbitMQ、キャッシュにRedis、データベース変更にLiquibaseを使用。',
            'Docker、Jenkins CI/CD、Jiraを活用し、迅速で信頼性の高いリリースを維持。',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: 'フルスタックWeb & モバイルデベロッパー',
          company: 'カセレス大司教区',
          location: 'ハイブリッド / フィリピン ナガ市',
          period: '2021年9月 — 2023年11月',
          summary: '大司教区向けのWeb・デスクトップ・モバイルアプリケーションと、そのAPI・データベースを開発しました。',
          responsibilities: [
            'Java、PHP、Reactを用いて、テナントごとに独立したデータベースを持つマルチテナントWebアプリケーションを設計・公開。',
            '財務システムと報告システムを開発し、管理業務や文書の自動化に使う安全なREST APIを作成。',
            'Electronによるデスクトップアプリとモバイルアプリを開発し、サーバーも構築。',
            'リレーショナルおよびNoSQLデータベース（MySQL、CouchDB/PouchDB）のクエリを最適化してデータを監査し、可用性とコンプライアンスを維持。',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: 'システムデベロッパー',
          company: 'カセレス大司教区',
          location: 'オンサイト / フィリピン ナガ市',
          period: '2016年12月 — 2021年8月',
          summary: '各部門の働き方を近代化する専用ソフトウェアを開発しました。',
          responsibilities: [
            'スケジュール管理、記録管理、拠出金の追跡、財務報告のための専用ソフトウェアを開発。',
            'リレーショナルおよびNoSQLデータベース（MySQL、CouchDB）を設計し、バックエンドのロジックとアクセシブルなUIを開発。',
          ],
        };
      }
    }

    if (locale === 'ko') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: '소프트웨어 엔지니어링 팀 리드',
          company: 'Kryterion, Inc. (Webassessor 플랫폼)',
          location: '원격 / 미국 아리조나 피닉스',
          period: '2024년 10월 — 2026년 9월',
          summary: 'Kryterion의 온라인 시험 플랫폼 Webassessor에서 네 개의 엔지니어링 팀을 이끌며 직접 코드도 작성했습니다.',
          responsibilities: [
            'Java (Spring Boot), TypeScript, Vue.js, React, React Native, SQL 데이터베이스로 Webassessor용 멀티테넌트 SaaS 애플리케이션을 설계하고 개발을 주도했습니다.',
            '네 개 팀의 계획 수립과 기술적 의사결정, Jira에서의 모든 스프린트를 이끌며 프로덕트 오너, 비즈니스 애널리스트, UI 디자이너, QA, DevOps, 이해관계자와 협업했습니다.',
            '매 스프린트마다 직접 코드를 작성하며 주로 RESTful API, 안전한 비즈니스 로직, 시스템 안정성을 맡았습니다.',
            'AI 도구(GitHub Copilot, Claude Code AI, Gemini)로 개발 속도와 코드 리뷰 수준을 높였습니다.',
            'Chrome DevTools와 Lighthouse를 활용한 속도 개선과 접근성(WCAG) 감사를 총괄했습니다.',
            '릴리스 매니저, DevOps 팀과 협력해 QA와 UAT부터 프로덕션까지 코드 프리즈와 릴리스를 조율했습니다.',
            '정기적인 1대1 면담으로 엔지니어를 멘토링하고, 성과를 평가하며 커리어 계획을 도왔습니다.',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: '풀스택 소프트웨어 엔지니어',
          company: 'Kryterion, Inc. (Webassessor 플랫폼)',
          location: '원격 / 미국 아리조나 피닉스',
          period: '2023년 11월 — 2024년 10월',
          summary: 'Webassessor의 백엔드 서비스를 개발하고 AWS, 결제, 메시지 기능 연동과 데이터베이스 변경 자동화를 맡았습니다.',
          responsibilities: [
            'Java (Spring Boot)와 Node.js로 확장 가능한 백엔드 서비스와 마이크로서비스를 개발했습니다.',
            '파일 처리에 AWS S3, 본인 확인에 AWS Rekognition, 시스템 모니터링에 CloudWatch와 DataDog를 활용했습니다.',
            'Stripe, NMI, Twilio로 결제, 문자 메시지와 일회용 인증 코드를 연동했습니다.',
            'JWT로 RESTful API를 보호하고 Postman으로 테스트했으며, 큐에는 RabbitMQ, 캐싱에는 Redis, 데이터베이스 변경에는 Liquibase를 사용했습니다.',
            'Docker, Jenkins CI/CD, Jira로 빠르고 안정적인 릴리스를 유지했습니다.',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: '풀스택 개발자',
          company: '카세레스 대교구',
          location: '하이브리드 / 필리핀 나가 시',
          period: '2021년 9월 — 2023년 11월',
          summary: '대교구를 위한 웹, 데스크톱, 모바일 애플리케이션과 그 API 및 데이터베이스를 개발했습니다.',
          responsibilities: [
            'Java, PHP, React로 테넌트마다 별도의 데이터베이스를 갖춘 멀티테넌트 웹 애플리케이션을 설계하고 출시했습니다.',
            '재무 및 보고 시스템을 개발하고, 행정 업무와 문서 자동화를 위한 안전한 REST API를 만들었습니다.',
            'Electron으로 만든 맞춤형 데스크톱 앱과 모바일 앱을 개발하고 서버를 구축했습니다.',
            '관계형 및 NoSQL 데이터베이스(MySQL, CouchDB/PouchDB)의 쿼리를 최적화하고 데이터를 점검해 시스템의 가용성과 규정 준수를 유지했습니다.',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: '시스템 개발자',
          company: '카세레스 대교구',
          location: '온사이트 / 필리핀 나가 시',
          period: '2016년 12월 — 2021年 8월',
          summary: '부서의 업무 방식을 현대화한 맞춤형 소프트웨어를 개발했습니다.',
          responsibilities: [
            '일정 관리, 기록 관리, 기부금 추적, 재무 보고를 위한 맞춤형 소프트웨어를 개발했습니다.',
            '관계형 및 NoSQL 데이터베이스(MySQL, CouchDB)를 설계하고, 백엔드 로직과 접근성 높은 사용자 인터페이스를 개발했습니다.',
          ],
        };
      }
    }

    if (locale === 'zh') {
      if (exp.id === 'kryterion-lead') {
        return {
          ...exp,
          role: '软件工程团队负责人',
          company: 'Kryterion, Inc. (Webassessor 平台)',
          location: '远程 / 美国 亚利桑那州 菲尼克斯',
          period: '2024年10月 — 2026年9月',
          summary: '在 Kryterion 的在线考试平台 Webassessor 带领四个工程团队，同时坚持亲自编写代码。',
          responsibilities: [
            '使用 Java (Spring Boot)、TypeScript、Vue.js、React、React Native 和 SQL 数据库，为 Webassessor 设计多租户 SaaS 应用并主导开发。',
            '指导四个团队完成规划、技术决策以及 Jira 中的每个冲刺，并与产品负责人、业务分析师、UI 设计师、QA、DevOps 及利益相关者协作。',
            '每个冲刺都亲自编写代码，主要负责 RESTful API、安全的业务逻辑和系统稳定性。',
            '借助 AI 工具（GitHub Copilot、Claude Code AI、Gemini）加快开发速度，提升代码评审水准。',
            '使用 Chrome DevTools 和 Lighthouse，统筹网站提速与无障碍（WCAG）审查。',
            '与发布经理和 DevOps 团队协调代码冻结与发布，覆盖从 QA、UAT 到生产环境的全过程。',
            '定期与工程师一对一沟通，评估绩效，并帮助他们规划职业发展。',
          ],
        };
      }
      if (exp.id === 'kryterion-engineer') {
        return {
          ...exp,
          role: '全栈软件工程师',
          company: 'Kryterion, Inc. (Webassessor 平台)',
          location: '远程 / 美国 亚利桑那州 菲尼克斯',
          period: '2023年11月 — 2024年10月',
          summary: '为 Webassessor 开发后端服务，集成 AWS、支付与消息功能，并实现数据库变更自动化。',
          responsibilities: [
            '使用 Java (Spring Boot) 和 Node.js 开发可扩展的后端服务与微服务。',
            '使用 AWS S3 处理文件，用 AWS Rekognition 核验身份，并用 CloudWatch 和 DataDog 监控系统。',
            '通过 Stripe、NMI 和 Twilio 接入支付、短信以及一次性验证码。',
            '用 JWT 保护 RESTful API，在 Postman 中测试，并用 RabbitMQ 处理队列、用 Redis 做缓存、用 Liquibase 管理数据库变更。',
            '使用 Docker、Jenkins CI/CD 和 Jira，保持发布快速可靠。',
          ],
        };
      }
      if (exp.id === 'caceres-fullstack') {
        return {
          ...exp,
          role: '全栈开发工程师',
          company: '卡塞雷斯总教区',
          location: '混合办公 / 菲律宾 纳加市',
          period: '2021年9月 — 2023年11月',
          summary: '为总教区开发 Web、桌面和移动应用，以及相应的 API 和数据库。',
          responsibilities: [
            '使用 Java、PHP 和 React，设计并上线每个租户拥有独立数据库的多租户 Web 应用。',
            '开发财务与报表系统，并为行政工作和文档自动化创建安全的 REST API。',
            '使用 Electron 开发定制桌面应用，并开发移动应用和搭建服务器。',
            '优化关系型与 NoSQL 数据库（MySQL、CouchDB/PouchDB）的查询并审核数据，确保系统可用且合规。',
          ],
        };
      }
      if (exp.id === 'caceres-system') {
        return {
          ...exp,
          role: '系统开发工程师',
          company: '卡塞雷斯总教区',
          location: '现场办公 / 菲律宾 纳加市',
          period: '2016年12月 — 2021年8月',
          summary: '开发定制软件，使各部门的工作方式更加现代化。',
          responsibilities: [
            '为日程安排、档案管理、捐款记录和财务报告开发定制软件。',
            '设计关系型与 NoSQL 数据库（MySQL、CouchDB），编写后端逻辑，并构建无障碍用户界面。',
          ],
        };
      }
    }

    return exp;
  });
}

export function getProjects(locale: Locale): Project[] {
  if (locale === 'en') return PROJECTS;

  return PROJECTS.map((proj) => {
    if (locale === 'ja') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — 自動品質保証 (QA) プラットフォーム',
          category: 'Web & クラウド',
          description: 'クラウドネイティブの自動ソフトウェアテストおよびQAワークフロー管理システム。',
          projectType: 'SaaS / B2B プラットフォーム',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Supabase PostgreSQL、Stripe決済、行レベルセキュリティ(RLS)を備えたマルチテナントSaaS。',
            '自動テストスイート実行、リアルタイム結果ダッシュボード、Vercelクラウドホスティング。',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — SaaS & B2B Web・モバイルプラットフォーム',
          category: 'Web & クラウド',
          description: '業務自動化ワークフローのためのWebおよびモバイルアプリを備えたデジタル変革SaaS。',
          projectType: 'SaaS / B2B Web & モバイルプラットフォーム',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'React Nativeで構築されたWebアプリおよびクロスプラットフォームモバイルアプリ。',
            'Stripeサブスクリプション決済、Resend.comメール配信、Vercelホスティングを統合。',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — インテリジェント ワークスペース アシスタント',
          category: 'Web & クラウド',
          description: '生成AIモデルを搭載したAI駆動のコンテンツおよび生産性向上エンジン。',
          projectType: 'SaaS / AI プロダクト',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'プロンプト生成およびコードリファクタリング用のLLM APIストリームを統合。',
            '高性能なNext.js App RouterアーキテクチャでVercelにデプロイ。',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Kryterion オンライン試験配信プラットフォーム',
          category: 'エンタープライズ & 自動化',
          description: '世界中の受験者に同時に対応する高コンカレンシーのオンライン試験・監視システム。',
          projectType: 'エンタープライズ試験プラットフォーム',
          database: 'MariaDB + Redis キャッシュ',
          highlights: [
            '高コンカレンシーの試験セッション状態を持つコア評価配信エンジンを拡張。',
            '世界中の受験者のためにスムーズな言語切り替えを可能にする多言語国際化(i18n)および動的ローカライゼーションエンジンを構築。',
            'Vue.js、React、Bootstrap、Tailwind CSSを使用し、WCAGアクセシビリティ規格に準拠したWebUIを構築。',
          ],
        };
      }
    }

    if (locale === 'es') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — Plataforma Automatizada de Control de Calidad',
          category: 'Web y Nube',
          projectType: 'Plataforma SaaS / B2B',
          database: 'Supabase (PostgreSQL)',
          description: 'Gestor automatizado de pruebas de software y flujo de trabajo de control de calidad nativo de la nube.',
          highlights: [
            'SaaS multinquilino con Supabase PostgreSQL, pagos Stripe y seguridad RLS.',
            'Ejecución de pruebas automatizadas y paneles de resultados en tiempo real con hosting Vercel.',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — Plataforma Web y Móvil SaaS y B2B',
          category: 'Web y Nube',
          projectType: 'Plataforma Web y Móvil SaaS / B2B',
          database: 'Supabase (PostgreSQL)',
          description: 'Plataforma de transformación digital SaaS con aplicaciones web y móviles para flujos de trabajo empresariales.',
          highlights: [
            'Plataforma web y aplicación móvil multiplataforma construida con React Native.',
            'Pagos por suscripción con Stripe, correos transaccionales con Resend.com y hosting Vercel.',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — Asistente Inteligente de Trabajo',
          category: 'Web y Nube',
          projectType: 'Producto SaaS / IA',
          database: 'Supabase (PostgreSQL)',
          description: 'Motor de contenido y productividad impulsado por modelos de inteligencia artificial generativa.',
          highlights: [
            'Flujos de API de LLM integrados para generación de prompts y refactorización de código.',
            'Desplegado en Vercel con arquitectura de alto rendimiento Next.js App Router.',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Plataforma de Evaluación en Línea de Kryterion',
          category: 'Empresarial y Automatización',
          projectType: 'Plataforma Empresarial de Evaluación',
          database: 'MariaDB + Caché Redis',
          description: 'Plataforma global de evaluación en línea e inspección de exámenes de alta concurrencia.',
          highlights: [
            'Motor de evaluación central escalado con estado de sesión de examen de alta concurrencia.',
            'Motor de internacionalización multilingüe (i18n) y localización dinámica diseñado para permitir el cambio fluido de idiomas para candidatos globales.',
            'Interfaces web responsivas con Vue.js, React, Bootstrap, Tailwind CSS y estándares WCAG.',
          ],
        };
      }
    }

    if (locale === 'fil') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — Automated na Plataporma para sa Quality Assurance',
          description: 'Cloud-native na tagapamahala ng automated software testing at QA workflow, kasalukuyang live sa public beta.',
          category: 'Web at Cloud',
          projectType: 'SaaS / B2B Platform',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Multi-tenant SaaS na may Supabase PostgreSQL, Stripe payments, at Row Level Security.',
            'Awtomatikong pagpapatakbo ng test suite, real-time dashboards, at Vercel cloud hosting.',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — SaaS at B2B na Plataporma para sa Web at Mobile',
          description: 'SaaS na plataporma para sa digital transformation na may web at mobile app para sa mga automated na proseso ng negosyo, live at patuloy na dine-develop.',
          category: 'Web at Cloud',
          projectType: 'SaaS / B2B Web at Mobile Platform',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Web application platform at cross-platform mobile app na binuo gamit ang React Native.',
            'Integrated Stripe subscription payments, Resend.com emails, at Vercel hosting.',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — Matalinong Katulong sa Trabaho',
          description: 'AI engine para sa nilalaman at produktibidad na pinapagana ng mga generative AI model (pansamantalang nakahinto ang development para sa muling pagdidisenyo ng arkitektura).',
          category: 'Web at Cloud',
          projectType: 'SaaS / AI Product',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Pinagsamang LLM API streams para sa prompt generation at code refactoring.',
            'Naka-deploy sa Vercel gamit ang mabilis na Next.js App Router architecture.',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Online na Plataporma ng Pagsusulit ng Kryterion',
          description: 'Pandaigdigang plataporma para sa pagbabantay at paghahatid ng mga pagsusulit, na sabay-sabay na ginagamit ng libu-libong kandidato sa production.',
          category: 'Enterprise at Awtomasyon',
          projectType: 'Enterprise Assessment Platform',
          database: 'MariaDB + Redis Caching',
          highlights: [
            'Pinalawak ang core assessment engine para sa maraming sabay-sabay na kumuha ng pagsusulit.',
            'Bumuo ng multi-language internationalization (i18n) at dynamic localization engine na nagbibigay-daan sa mabilis na pagpapalit ng wika para sa mga pandaigdigang kumuha ng pagsusulit.',
            'Bumuo ng responsive web UI gamit ang Vue.js, React, Bootstrap, at Tailwind CSS na may WCAG standards.',
          ],
        };
      }
    }

    if (locale === 'de') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — Automatisierte Plattform für Qualitätssicherung',
          description: 'Cloud-native Verwaltung für automatisierte Softwaretests und QA-Workflows, derzeit live in der öffentlichen Beta.',
          category: 'Web & Cloud',
          projectType: 'SaaS / B2B-Plattform',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Multi-Tenant-SaaS mit Supabase PostgreSQL, Stripe-Zahlungen und Row Level Security.',
            'Automatische Testausführung, Echtzeit-Ergebnis-Dashboards und Vercel-Cloud-Hosting.',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — SaaS- & B2B-Plattform für Web und Mobile',
          description: 'SaaS-Plattform für die digitale Transformation mit Web- und Mobile-Apps für automatisierte Geschäftsprozesse, live und in aktiver Entwicklung.',
          category: 'Web & Cloud',
          projectType: 'SaaS / B2B-Web- & Mobilplattform',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Webanwendungs-Plattform und plattformübergreifende mobile App entwickelt mit React Native.',
            'Integrierte Stripe-Abonnementzahlungen, Resend.com-E-Mails und Vercel-Hosting.',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — Intelligenter Arbeitsassistent',
          description: 'KI-gestützte Content- und Produktivitäts-Engine auf Basis generativer KI-Modelle (Entwicklung derzeit für eine strategische Neuarchitektur pausiert).',
          category: 'Web & Cloud',
          projectType: 'SaaS / KI-Produkt',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Integrierte LLM-API-Streams für Prompt-Generierung und Code-Refactoring.',
            'Bereitgestellt auf Vercel mit leistungsstarker Next.js App Router-Architektur.',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Online-Prüfungsplattform von Kryterion',
          description: 'Hochparallele, weltweite Plattform für Prüfungsaufsicht und Testdurchführung, die Tausende Kandidaten gleichzeitig im Produktivbetrieb bedient.',
          category: 'Enterprise & Automatisierung',
          projectType: 'Enterprise-Bewertungsplattform',
          database: 'MariaDB + Redis-Caching',
          highlights: [
            'Skalierte zentrale Bewertungsengine mit hochparallelem Prüfungsstatus.',
            'Entwicklung einer mehrsprachigen Internationalisierungs- (i18n) und dynamischen Lokalisierungsengine für nahtlosen Sprachwechsel weltweit.',
            'Responsive Web-Benutzeroberflächen mit Vue.js, React, Bootstrap, Tailwind CSS und WCAG-Standards entwickelt.',
          ],
        };
      }
    }

    if (locale === 'fr') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — Plateforme d\'assurance qualité automatisée',
          description: 'Gestionnaire cloud-native de tests logiciels automatisés et de workflows QA, actuellement disponible en bêta publique.',
          category: 'Web & Cloud',
          projectType: 'Plateforme SaaS / B2B',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'SaaS multi-locataire avec Supabase PostgreSQL, paiements Stripe et Row Level Security (RLS).',
            'Exécution de tests automatisés, tableaux de bord en temps réel et hébergement cloud Vercel.',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — Plateforme SaaS & B2B web et mobile',
          description: 'Plateforme SaaS de transformation numérique avec applications web et mobiles pour automatiser les processus métier, en ligne et en développement actif.',
          category: 'Web & Cloud',
          projectType: 'Plateforme SaaS / B2B Web & Mobile',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Application web et application mobile multiplateforme développées avec React Native.',
            'Intégration des abonnements Stripe, emails transactionnels Resend.com et hébergement Vercel.',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — Assistant de travail intelligent',
          description: 'Moteur de contenu et de productivité alimenté par des modèles d\'IA générative (développement actuellement en pause pour une refonte stratégique de l\'architecture).',
          category: 'Web & Cloud',
          projectType: 'Produit SaaS / IA',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Intégration de flux LLM pour la génération de prompts et la refactorisation de code.',
            'Déployé sur Vercel avec l\'architecture Next.js App Router haute performance.',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Plateforme d\'évaluation en ligne de Kryterion',
          description: 'Plateforme mondiale de surveillance et de passage d\'examens à forte concurrence, au service de milliers de candidats simultanés en production.',
          category: 'Entreprise & Automatisation',
          projectType: 'Plateforme d\'Évaluation d\'Entreprise',
          database: 'MariaDB + Cache Redis',
          highlights: [
            'Mise à l\'échelle du moteur d\'évaluation pour de forts volumes de candidats simultanés.',
            'Conception d\'un moteur d\'internationalisation (i18n) et de localisation dynamique multilingue pour les candidats mondiaux.',
            'Interfaces web réactives conçues avec Vue.js, React, Bootstrap, Tailwind CSS et conformité WCAG.',
          ],
        };
      }
    }

    if (locale === 'nl') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — Geautomatiseerd platform voor kwaliteitsborging',
          description: 'Cloud-native beheer van geautomatiseerde softwaretests en QA-workflows, momenteel live in openbare bèta.',
          category: 'Web & Cloud',
          projectType: 'SaaS / B2B Platform',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Multi-tenant SaaS met Supabase PostgreSQL, Stripe betalingen en Row Level Security (RLS).',
            'Geautomatiseerde testuitvoering, realtime resultatendashboards en Vercel cloud hosting.',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — SaaS- & B2B-platform voor web en mobiel',
          description: 'SaaS-platform voor digitale transformatie met web- en mobiele apps voor geautomatiseerde bedrijfsprocessen, live en in actieve ontwikkeling.',
          category: 'Web & Cloud',
          projectType: 'SaaS / B2B Web & Mobiel Platform',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Webapplicatie en cross-platform mobiele app gebouwd met React Native.',
            'Geïntegreerde Stripe abonnementsbetalingen, Resend.com e-mails en Vercel hosting.',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — Intelligente werkassistent',
          description: 'AI-gestuurde content- en productiviteitsengine op basis van generatieve AI-modellen (ontwikkeling momenteel gepauzeerd voor een strategische herziening van de architectuur).',
          category: 'Web & Cloud',
          projectType: 'SaaS / AI Product',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Geïntegreerde LLM API-streams voor promptgeneratie en code-refactoring.',
            'Gehost op Vercel met hoogwaardige Next.js App Router architectuur.',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Online examenplatform van Kryterion',
          description: 'Wereldwijd platform voor examentoezicht en -afname met hoge gelijktijdigheid, dat in productie duizenden kandidaten tegelijk bedient.',
          category: 'Enterprise & Automatisering',
          projectType: 'Enterprise Examenplatform',
          database: 'MariaDB + Redis Caching',
          highlights: [
            'Schaalbare assessment-engine met hoge gelijktijdigheid voor kandidaten wereldwijd.',
            'Bouw van een meertalige i18n- en lokalisatie-engine voor soepele taalschakeling.',
            'Responsieve webinterfaces gebouwd met Vue.js, React, Bootstrap, Tailwind CSS en WCAG-normen.',
          ],
        };
      }
    }

    if (locale === 'ko') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — 자동화된 QA 플랫폼',
          category: '웹 & 클라우드',
          description: '클라우드 네이티브 자동화 소프트웨어 테스트 및 QA 워크플로우 관리 시스템.',
          projectType: 'SaaS / B2B 플랫폼',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'Supabase PostgreSQL, Stripe 결제 및 행 수준 보안(RLS)을 갖춘 멀티테넌트 SaaS.',
            '자동화된 테스트 실행, 실시간 결과 대시보드 및 Vercel 클라우드 호스팅.',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — SaaS & B2B 웹 및 모바일 플랫폼',
          category: '웹 & 클라우드',
          description: '비즈니스 자동화 워크플로우를 위한 웹 및 모바일 앱을 갖춘 디지털 전환 SaaS.',
          projectType: 'SaaS / B2B 웹 및 모바일 플랫폼',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            'React Native로 구축된 웹 애플리케이션 플랫폼 및 교차 플랫폼 모바일 앱.',
            'Stripe 구독 결제, Resend.com 이메일 및 Vercel 호스팅 통합.',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — 지능형 워크스페이스 어시스턴트',
          category: '웹 & 클라우드',
          description: '생성형 AI 모델로 구동되는 AI 기반 콘텐츠 및 생산성 엔진.',
          projectType: 'SaaS / AI 제품',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            '프롬프트 생성 및 코드 리팩토링을 위한 LLM API 스트림 통합.',
            '고성능 Next.js App Router 아키텍처로 Vercel에 배포.',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Kryterion 온라인 시험 전달 플랫폼',
          category: '엔터프라이즈 & 자동화',
          description: '전 세계 응시자를 동시에 지원하는 고동시성 온라인 시험 및 감독 시스템.',
          projectType: '엔터프라이즈 평가 플랫폼',
          database: 'MariaDB + Redis 캐싱',
          highlights: [
            '고동시성 시험 세션 상태를 갖춘 핵심 평가 전달 엔진 확장.',
            '전 세계 응시자를 위한 실시간 언어 전환을 지원하는 다국어 국제화(i18n) 및 동적 로컬라이제이션 엔진 구축.',
            'Vue.js, React, Bootstrap, Tailwind CSS를 사용하고 WCAG 접근성 표준을 준수한 웹 UI 구축.',
          ],
        };
      }
    }

    if (locale === 'zh') {
      if (proj.id === 'qapione-saas') {
        return {
          ...proj,
          title: 'QAPione — 自动化 QA 平台',
          category: 'Web 与云端',
          description: '云原生自动化软件测试与 QA 工作流管理系统。',
          projectType: 'SaaS / B2B 平台',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            '具备 Supabase PostgreSQL、Stripe 支付及行级安全 (RLS) 的多租户 SaaS。',
            '自动化测试套件执行、实时结果仪表板与 Vercel 云端托管。',
          ],
        };
      }
      if (proj.id === 'stelifo-platform') {
        return {
          ...proj,
          title: 'Stelifo — SaaS 与 B2B Web/移动端平台',
          category: 'Web 与云端',
          description: '具备用于业务自动化工作流的 Web 和移动应用的数字化转型 SaaS。',
          projectType: 'SaaS / B2B Web 与移动端平台',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            '基于 React Native 构建的 Web 应用平台与跨平台移动应用。',
            '集成 Stripe 订阅支付、Resend.com 事务邮件与 Vercel 托管。',
          ],
        };
      }
      if (proj.id === 'vibe-ai') {
        return {
          ...proj,
          title: 'Vibe AI — 智能工作区助手',
          category: 'Web 与云端',
          description: '由生成式 AI 模型驱动的 AI 内容与生产力引擎。',
          projectType: 'SaaS / AI 产品',
          database: 'Supabase (PostgreSQL)',
          highlights: [
            '集成用于提示词生成与代码重构的 LLM API 流。',
            '基于高性能 Next.js App Router 架构部署于 Vercel。',
          ],
        };
      }
      if (proj.id === 'kryterion-engine') {
        return {
          ...proj,
          title: 'Webassessor — Kryterion 在线考试交付平台',
          category: '企业级与自动化',
          description: '同时服务全球考生的高并发在线考试与监考系统。',
          projectType: '企业级考试评估平台',
          database: 'MariaDB + Redis 缓存',
          highlights: [
            '扩展具有高并发考试会话状态的核心评估交付引擎。',
            '构建支持全球考生无缝无刷切换语言的多语言国际化 (i18n) 与动态本地化引擎。',
            '使用 Vue.js、React、Bootstrap 和 Tailwind CSS 构建符合 WCAG 无障碍标准的响应式 Web 界面。',
          ],
        };
      }
    }

    return proj;
  });
}

export function getEducation(locale: Locale): Education[] {
  if (locale === 'en') return EDUCATION;

  return EDUCATION.map((edu) => {
    if (locale === 'ja') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: '情報技術修士 (MIT)',
          institution: 'アテネオ・デ・ナガ大学',
          period: '2023年 — 現在',
          location: 'フィリピン ナガ市',
          badge: '在学中 (修士候補)',
          details: 'ソフトウェアエンジニアリングアーキテクチャ、エンタープライズシステム、ITマネジメントの高度な履修。',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: '情報技術学士 (BS IT)',
          institution: 'パルティード州立大学',
          period: '2012年 — 2016年',
          location: 'フィリピン カマリネス・スル州',
          badge: '卒業',
          details: 'コンピュータサイエンス、データ構造、アルゴリズムプログラミングの強固な基礎を修得し卒業。',
        };
      }
    }

    if (locale === 'es') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: 'Maestría en Tecnologías de la Información (MIT)',
          institution: 'Universidad Ateneo de Naga',
          period: '2023 — Presente',
          location: 'Ciudad de Naga, Filipinas',
          badge: 'Candidato a Graduado',
          details: 'Cursos avanzados en Arquitectura de Ingeniería de Software, Sistemas Empresariales y Gestión de TI.',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: 'Licenciatura en Tecnologías de la Información (BS IT)',
          institution: 'Universidad Estatal de Partido',
          period: '2012 — 2016',
          location: 'Camarines Sur, Filipinas',
          badge: 'Graduado',
          details: 'Graduado con sólidas bases en Ciencias de la Computación, Estructuras de Datos y Programación Algorítmica.',
        };
      }
    }

    if (locale === 'fil') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: 'Master of Information Technology (MIT)',
          institution: 'Ateneo de Naga University',
          badge: 'Kandidato sa Graduate School',
          period: '2023 — Kasalukuyan',
          location: 'Lungsod ng Naga, Pilipinas',
          details: 'Advanced na pag-aaral sa Software Engineering Architecture, Enterprise Systems, at IT Management.',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: 'Bachelor of Science in Information Technology (BS IT)',
          institution: 'Partido State University',
          badge: 'Nagtapos',
          period: '2012 — 2016',
          location: 'Camarines Sur, Pilipinas',
          details: 'Nagtapos na may matibay na pundasyon sa Computer Science, Data Structures, at Algorithmic Programming.',
        };
      }
    }

    if (locale === 'de') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: 'Master of Information Technology (MIT)',
          institution: 'Ateneo de Naga Universität',
          period: '2023 — Heute',
          location: 'Naga City, Philippinen',
          badge: 'Masterkandidat',
          details: 'Fortgeschrittene Kurse in Software-Engineering-Architektur, Enterprise-Systemen und IT-Management.',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: 'Bachelor of Science in Information Technology (BS IT)',
          institution: 'Partido Staatsuniversität',
          period: '2012 — 2016',
          location: 'Camarines Sur, Philippinen',
          badge: 'Absolviert',
          details: 'Abschluss mit solider Grundlage in Informatik, Datenstrukturen und algorithmischer Programmierung.',
        };
      }
    }

    if (locale === 'ko') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: '정보기술 석사 (MIT)',
          institution: '아테네오 데 나가 대학교',
          period: '2023년 — 현재',
          location: '필리핀 나가 시',
          badge: '재학 중 (석사 과정)',
          details: '소프트웨어 엔지니어링 아키텍처, 엔터프라이즈 시스템 및 IT 관리에 대한 심화 과목 이수.',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: '정보기술 학사 (BS IT)',
          institution: '파르티도 주립 대학교',
          period: '2012년 — 2016년',
          location: '필리핀 카마리네스 수르',
          badge: '졸업',
          details: '컴퓨터 과학, 데이터 구조 및 알고리즘 프로그래밍에 대한 탄탄한 기초를 바탕으로 졸업.',
        };
      }
    }

    if (locale === 'zh') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: '信息技术硕士 (MIT)',
          institution: '雅典耀纳加大学',
          period: '2023年 — 至今',
          location: '菲律宾 纳加市',
          badge: '攻读中 (硕士候选人)',
          details: '高级软件工程架构、企业级系统与 IT 管理课程。',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: '信息技术学士 (BS IT)',
          institution: '巴蒂多州立大学',
          period: '2012年 — 2016年',
          location: '菲律宾 卡马林斯州',
          badge: '已毕业',
          details: '具备扎实的计算机科学、数据结构和算法编程基础并顺利毕业。',
        };
      }
    }

    if (locale === 'fr') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: 'Master en Technologies de l\'Information (MIT)',
          institution: 'Université Ateneo de Naga',
          period: '2023 — Présent',
          location: 'Naga City, Philippines',
          badge: 'Master en cours',
          details: 'Développement de systèmes et architecture d\'entreprise avancée.',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: 'Licence en Technologies de l\'Information (BS IT)',
          institution: 'Université d\'État de Partido',
          location: 'Camarines Sur, Philippines',
          badge: 'Participant ACM-ICPC 2014',
          details: 'Diplômé avec de solides bases en informatique, structures de données et programmation algorithmique. Participant à l\'ACM-ICPC 2014.',
        };
      }
    }

    if (locale === 'nl') {
      if (edu.id === 'mit') {
        return {
          ...edu,
          degree: 'Master in Informatietechnologie (MIT)',
          institution: 'Ateneo de Naga Universiteit',
          period: '2023 — Heden',
          location: 'Naga City, Filipijnen',
          badge: 'Masterstudent',
          details: 'Systeemontwikkeling en geavanceerde enterprise-architectuur.',
        };
      }
      if (edu.id === 'bsit') {
        return {
          ...edu,
          degree: 'Bachelor of Science in Informatietechnologie (BS IT)',
          institution: 'Partido Staatsuniversiteit',
          location: 'Camarines Sur, Filipijnen',
          badge: 'Deelnemer ACM-ICPC 2014',
          details: 'Afgestudeerd met een sterke basis in informatica, datastructuren en algoritmisch programmeren. Deelnemer aan ACM-ICPC 2014.',
        };
      }
    }

    return edu;
  });
}

export function getAchievements(locale: Locale): Achievement[] {
  if (locale === 'en') return ACHIEVEMENTS;

  return ACHIEVEMENTS.map((ach) => {
    if (locale === 'ja') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'ACM-ICPC フィリピン代表コンテスト出場者',
          organization: 'ACM 国際大学対抗プログラミングコンテスト',
          description: '権威あるACM-ICPCアルゴリズムプログラミングコンテストにてパルティード州立大学代表として選出。',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: 'エンジニアリング チームリード昇格',
          organization: 'Kryterion 社',
          description: 'Webassessorプラットフォームのフルスタック開発チームリードに昇格。アーキテクチャ、多言語ローカライゼーション(i18n)、KPI、人事評価を担当。',
        };
      }
    }

    if (locale === 'es') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'Concursante Nacional ACM-ICPC Filipinas',
          organization: 'Concurso Internacional Colegial de Programación ACM',
          description: 'Seleccionado como concursante nacional representando a la Universidad Estatal de Partido en la prestigiosa competición de programación algorítmica ACM-ICPC.',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: 'Promoción a Líder de Equipo de Ingeniería',
          organization: 'Kryterion, Inc.',
          description: 'Promovido para liderar el equipo de ingeniería full-stack de la plataforma Webassessor.',
        };
      }
    }

    if (locale === 'fil') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'ACM-ICPC Philippine National Contestant',
          organization: 'ACM International Collegiate Programming Contest',
          description: 'Pinili bilang pambansang kalahok na kumakatawan sa Partido State University sa prestihiyosong ACM-ICPC algorithmic programming competition.',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: 'Promoted to Engineering Team Lead',
          organization: 'Kryterion, Inc.',
          description: 'Naitaas bilang lider ng full-stack engineering team para sa Webassessor platform, nangangasiwa sa arkitektura, team KPIs, at performance appraisals.',
        };
      }
    }

    if (locale === 'de') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'ACM-ICPC Philippinischer Nationaler Teilnehmer',
          organization: 'ACM Internationaler Kollegialer Programmierwettbewerb',
          description: 'Ausgewählt als nationaler Teilnehmer zur Vertretung der Partido Staatsuniversität beim renommierten ACM-ICPC Algorithmen-Wettbewerb.',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: 'Beförderung zum Engineering Team Lead',
          organization: 'Kryterion, Inc.',
          description: 'Befördert zur Leitung des Full-Stack-Entwicklungsteams der Webassessor-Plattform mit Verantwortung für Architektur, KPIs und Leistungsbeurteilungen.',
        };
      }
    }

    if (locale === 'ko') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'ACM-ICPC 필리핀 국가대표 참가자',
          organization: 'ACM 국제 대학생 프로그래밍 경시 대회',
          description: '권위 있는 ACM-ICPC 알고리즘 프로그래밍 경진대회에서 파르티도 주립 대학교 대표로 선정.',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: '엔지니어링 팀 리드 승진',
          organization: 'Kryterion, Inc.',
          description: 'Webassessor 플랫폼의 풀스택 엔지니어링 팀 리드로 승진하여 아키텍처, 다국어 로컬라이제이션(i18n), KPI 및 성과 평가 총괄.',
        };
      }
    }

    if (locale === 'zh') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'ACM-ICPC 菲律宾国家级参赛者',
          organization: 'ACM 国际大学生程序设计竞赛',
          description: '代表巴蒂多州立大学入选参加著名的 ACM-ICPC 算法程序设计竞赛。',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: '工程团队负责人晋升',
          organization: 'Kryterion, Inc.',
          description: '获晋升领导 Webassessor 平台的全栈工程团队，掌控架构、多语言本地化 (i18n)、团队 KPI 与绩效评估。',
        };
      }
    }

    if (locale === 'fr') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'Participant national philippin à l\'ACM-ICPC',
          organization: 'Concours international universitaire de programmation ACM',
          description: 'Sélectionné comme participant national pour représenter l\'Université d\'État de Partido au prestigieux concours de programmation algorithmique ACM-ICPC.',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: 'Promotion au poste de chef d\'équipe ingénierie',
          organization: 'Kryterion, Inc.',
          description: 'Promu à la tête de l\'équipe d\'ingénierie full-stack de la plateforme Webassessor, en charge de l\'architecture, des KPI de l\'équipe et des évaluations de performance (PAF).',
        };
      }
    }

    if (locale === 'nl') {
      if (ach.id === 'acm-icpc') {
        return {
          ...ach,
          title: 'ACM-ICPC Nationaal Deelnemer Filipijnen',
          organization: 'ACM International Collegiate Programming Contest',
          description: 'Geselecteerd als nationaal deelnemer om Partido Staatsuniversiteit te vertegenwoordigen in de prestigieuze ACM-ICPC-wedstrijd algoritmisch programmeren.',
        };
      }
      if (ach.id === 'team-lead-kryterion') {
        return {
          ...ach,
          title: 'Promotie tot Engineering Team Lead',
          organization: 'Kryterion, Inc.',
          description: 'Gepromoveerd tot leider van het full-stack engineeringteam voor het Webassessor-platform, verantwoordelijk voor architectuur, team-KPI\'s en PAF-beoordelingen.',
        };
      }
    }

    return ach;
  });
}
