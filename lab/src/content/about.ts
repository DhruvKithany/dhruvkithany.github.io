import { PanelLink, StatItem } from './types';
import { ROLES } from './roles';
import { PROJECTS } from './projects';
import { portfolioUrl } from './site';

export interface SkillGroup {
  name: string;
  items: string[];
}

export const ABOUT = {
  eyebrow: 'ABOUT // UW-MADISON',
  heading: 'I build multi-agent systems and ML pipelines.',
  bio: 'Undergraduate researcher at UW–Madison (Aug 2025 – Dec 2027) pursuing a triple major in B.S. Computer Science, B.S. Statistics, and B.S. Mathematics with a concentration in Programming and Computing, plus a Certificate in Data Science.',
  nowLine:
    'Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.',
  terminalNow:
    'Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).',
  coursework: [
    'Data Structures & Algorithms',
    'Intro to Artificial Intelligence',
    'Computer Architecture & Computer Engineering',
    'CMU 15-122 Principles of Imperative Computation',
    'CMU 15-112',
  ],
  stats: [
    { value: '3 + Cert', label: 'CS · Stats · Math + DS' },
    { value: 'Dec 2027', label: 'UW–Madison grad' },
    { value: String(ROLES.length), label: 'Research & Eng roles' },
    { value: String(PROJECTS.length), label: 'Systems built' },
  ] as StatItem[],
  links: [
    {
      label: 'Read the SIRIS case study',
      href: portfolioUrl('siris.html'),
      external: true,
    },
    {
      label: 'See experience',
      href: '#/experience',
      flyTo: 'experience-shelf',
    },
  ] as PanelLink[],
};

export const SKILLS = {
  eyebrow: 'TECHNICAL SKILLS // TOOLING',
  heading: 'Languages, frameworks, cloud, and developer tools.',
  rackLabels: ['PyTorch', 'Azure OpenAI', 'Databricks', 'C++20', 'R'],
  groups: [
    {
      name: 'Languages',
      items: ['Python', 'Java', 'C/C++', 'SQL', 'NoSQL', 'JavaScript/TypeScript', 'R', 'Ruby', 'HTML/CSS'],
    },
    {
      name: 'Frameworks & Libraries',
      items: ['TensorFlow', 'Keras', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'MediaPipe', 'React', 'Node.js'],
    },
    {
      name: 'Cloud & Data',
      items: ['Azure', 'Azure OpenAI', 'Databricks', 'Power BI', 'Power Automate', 'MongoDB', 'MySQL'],
    },
    {
      name: 'Dev Tools',
      items: ['Git', 'GitHub Actions', 'pytest', 'REST APIs', 'Microsoft Graph API', 'Copilot Studio'],
    },
  ] as SkillGroup[],
};
