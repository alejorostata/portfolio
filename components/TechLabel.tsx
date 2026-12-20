import React from 'react';
import {
  Accessibility, Box, Boxes, Braces, ClipboardCheck, Code, CreditCard, Database, Gauge, KeyRound,
  Layers, MapPin, MessagesSquare, Package, Rocket, Smartphone, SquareKanban, TrendingUp, Users,
  type LucideIcon,
} from 'lucide-react';

// Matched against the start of the English name in data/cvData.ts. An array is [light theme, dark theme].
const LOGOS: [RegExp, string | [string, string]][] = [
  [/^javascript/i, 'javascript'],
  [/^java\b/i, ['java', 'java-dark']],
  [/^spring/i, 'spring'],
  [/^c#/i, 'csharp'],
  [/^c\+\+/i, 'cplusplus'],
  [/^html/i, 'html5'],
  [/^php/i, 'php'],
  [/^node/i, 'nodejs'],
  [/^python/i, 'python'],
  [/^next/i, ['nextjs-light', 'nextjs-dark']],
  [/^vue/i, 'vue'],
  [/^react/i, 'react'],
  [/^typescript/i, 'typescript'],
  [/^flutter/i, 'flutter'],
  [/^electron/i, 'electron'],
  [/^tailwind/i, 'tailwind'],
  [/^bootstrap/i, 'bootstrap'],
  [/^shadcn/i, ['shadcn-light', 'shadcn-dark']],
  [/^postgresql/i, 'postgresql'],
  [/^supabase/i, 'supabase'],
  [/^mariadb/i, 'mariadb'],
  [/^mysql/i, 'mysql'],
  [/^sqlite/i, 'sqlite'],
  [/^(couch|pouch)db/i, 'couchdb'],
  [/^redis/i, 'redis'],
  [/^rabbitmq/i, 'rabbitmq'],
  [/^aws/i, ['aws-light', 'aws-dark']],
  [/^datadog/i, ['datadog', 'datadog-dark']],
  [/^cloudflare/i, 'cloudflare'],
  [/^vercel/i, ['vercel-light', 'vercel-dark']],
  [/^nginx/i, 'nginx'],
  [/^docker/i, 'docker'],
  [/^ansible/i, 'ansible'],
  [/^jenkins/i, 'jenkins'],
  [/^github/i, ['github-light', 'github-dark']],
  [/^git\b/i, 'git'],
  [/^twilio/i, 'twilio'],
  [/^stripe/i, 'stripe'],
  [/^resend/i, ['resend-light', 'resend-dark']],
  [/^claude/i, 'claude'],
  [/^gemini/i, 'gemini'],
  [/^postman/i, 'postman'],
  [/^jira/i, 'jira'],
  [/^trello/i, 'trello'],
  [/^swagger/i, 'swagger'],
  [/^wordpress/i, 'wordpress'],
  [/^woocommerce/i, 'woocommerce'],
  [/^elementor/i, 'elementor'],
];

// Plain line icons for ideas, and for tools without a logo in public/icons/tech
const SYMBOLS: [RegExp, LucideIcon][] = [
  [/^(sql|relational|liquibase)/i, Database],
  [/^rest api/i, Braces],
  [/^(oauth|jwt)/i, KeyRound],
  [/^monolith/i, Box],
  [/^microservices/i, Boxes],
  [/^(struts|express)/i, Layers],
  [/^android/i, Smartphone],
  [/^(web accessibility|a11y)/i, Accessibility],
  [/^lighthouse/i, Gauge],
  [/^(gradle|jfrog)/i, Package],
  [/^google maps/i, MapPin],
  [/^(paymongo|nmi)/i, CreditCard],
  [/^team leadership/i, Users],
  [/^(sprint|agile)/i, SquareKanban],
  [/^(performance|kpi)/i, ClipboardCheck],
  [/^1-on-1/i, MessagesSquare],
  [/^career/i, TrendingUp],
  [/^release/i, Rocket],
];

const ICON_SIZE = 'w-[1.125rem] h-[1.125rem] shrink-0 object-contain';

const Logo: React.FC<{ file: string; className?: string }> = ({ file, className = '' }) => (
  <img src={`/icons/tech/${file}.svg`} alt="" width={20} height={20} loading="lazy" className={`logo-grey ${ICON_SIZE} ${className}`} />
);

const TechIcon: React.FC<{ name: string }> = ({ name }) => {
  const logo = LOGOS.find(([pattern]) => pattern.test(name))?.[1];
  if (Array.isArray(logo)) {
    return (
      <>
        <Logo file={logo[0]} className="dark:hidden" />
        <Logo file={logo[1]} className="hidden dark:block" />
      </>
    );
  }
  if (logo) return <Logo file={logo} />;

  const Symbol = SYMBOLS.find(([pattern]) => pattern.test(name))?.[1] ?? Code;
  return <Symbol aria-hidden="true" strokeWidth={1.5} className={`${ICON_SIZE} text-soft`} />;
};

// Letter widths of Figtree, in multiples of the font size. The first match counts, and 0.59 fits the rest.
const LETTERS: [RegExp, number][] = [
  [/[\u1100-\u11FF\u3000-\uFFEF]/, 1], [/\s/, 0.21], [/[ijlI.,:|'’!]/, 0.27], [/[rt()]/, 0.38], [/[f1/-]/, 0.42], [/[askvxzJL]/, 0.52],
  [/[ceyéèêFT347hnu]/, 0.57],
  [/W/, 0.96], [/[mwM]/, 0.85], [/[ACDGHNOQUV]/, 0.76], [/[A-Z&+#0-9É]/, 0.64],
];

const widthOf = (text: string) =>
  [...text.replaceAll('\u00AD', '')].reduce((sum, char) => sum + (LETTERS.find(([letters]) => letters.test(char))?.[1] ?? 0.59), 0);

const lineWidth = (title: string, detail: string) => 1 + widthOf(title) * 15 + (detail ? 6 + widthOf(detail) * 12 : 0);

// Every name stays on one line, which keeps all rows the same height. One that is too long for its column takes the whole row
// in lists with two columns, or two of the three columns in wider lists. Each line: names up to this many pixels, and the list
// widths where they need the extra room.
const SPANS: [number, string][] = [
  [106, ''],
  [127, '@max-[20rem]:col-span-full'],
  [142, '@max-[21.75rem]:col-span-full'],
  [157, '@max-[24rem]:col-span-full @[34rem]:@max-[36rem]:col-span-2'],
  [179, '@max-[27rem]:col-span-full @[34rem]:@max-[40rem]:col-span-2'],
  [207, '@max-[34rem]:col-span-full @[34rem]:@max-[44.75rem]:col-span-2'],
  [Infinity, '@max-[34rem]:col-span-full @[34rem]:col-span-2'],
];

interface Tech {
  /** The English name, which picks the icon */
  name: string;
  /** What visitors read. A detail in brackets is shown smaller, next to the name: "AWS (S3, EC2)". */
  label: string;
  className?: string;
}

/**
 * Technologies with their logos, in even rows and columns. Every tool and skill list on the site uses this one.
 * Details stay hidden until `showDetail`, except the ones that matter at a glance, such as "20 Engineers".
 */
export const TechList: React.FC<{ items: Tech[]; showDetail: boolean; label?: string; className?: string }> = ({
  items, showDetail, label: listLabel, className = '',
}) => (
  <div className={`@container ${className}`}>
    <ul
      aria-label={listLabel}
      className="grid grid-flow-row-dense grid-cols-2 @[34rem]:grid-cols-3 gap-x-3 gap-y-3.5 text-[0.9375rem] text-ink leading-snug"
    >
      {items.map(({ name, label, className: itemClass = '' }) => {
        const [, title, brackets] = label.match(/^(.*?)\s*\((.*)\)$/) ?? [null, label, ''];
        const detail = showDetail || /20|Spring Boot/.test(brackets) ? brackets : '';
        const width = lineWidth(title, detail);
        const span = SPANS.find(([longest]) => width <= longest)?.[1] ?? '';

        return (
          <li key={name} className={`${span} ${itemClass}`}>
            <span className="flex items-start gap-2">
              <span className="flex h-[1lh] items-center"><TechIcon name={name} /></span>
              <span className="min-w-0 wrap-anywhere">
                {title}
                {detail && <>{' '}<span className="ml-0.5 text-xs leading-none text-soft">{detail}</span></>}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);

// Technology names are written the same in every language, so one pattern serves all nine
const KEYWORDS =
  /(\bJava 11\/17\/21|\bJava \(Spring Boot\)|\bJava\b(?!Script)|\bSpring Boot\b|\bTypeScript\b|\bNext\.js|\bVue\.js|\bReact(?: Native)?\b|\bElectron\b|\bRedis\b|\bNode\.js|\bPHP\b|\bNoSQL\b|\bMySQL\b|\bSQL\b|\bCouchDB(?:\/PouchDB)?|\bRESTful[ -]APIs?|\bREST[ -]APIs?|\bWCAG\b|\bLighthouse\b|\bJira\b|\bGitHub Copilot\b|\bClaude Code AI\b|\bGemini\b|\bAWS(?: Rekognition| Cloud)?\b|\bS3\b|\bCloudWatch\b|\bDataDog\b|\bStripe\b|\bNMI\b|\bResend\.com|\bTwilio\b|\bJWT\b|\bPostman\b|\bRabbitMQ\b|\bLiquibase\b|\bDocker\b|\bJenkins(?: CI\/CD)?\b|\d+\+)/;

/** Makes the technologies in a sentence stand out, so it can be scanned as well as read. */
export const HighlightTech: React.FC<{ text: string }> = ({ text }) =>
  text.split(KEYWORDS).map((part, idx) =>
    idx % 2 ? <span key={idx} className="font-medium text-ink">{part}</span> : part
  );
