import { PanelLink, StatItem } from './types';
import { ROLES } from './roles';
import { PROJECTS } from './projects';

export interface SkillGroup {
  name: string;
  items: string[];
}

export const ABOUT = {
  eyebrow: 'ABOUT // DHRUV KITHANY',
  heading: 'Triple-major systems and machine learning researcher.',
  bio: 'Undergraduate researcher at UW–Madison (Aug 2025 – Dec 2027) pursuing a B.S. in Computer Science, Statistics, and Mathematics (Programming & Computing concentration), plus a Certificate in Data Science.',
  nowLine:
    'Active research covers cochlear-implant speech masking at AEPO Lab, stroke MRI segmentation at IDiA Lab, and LLM evaluation pipelines at WISCURDS.',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.',
  terminalNow:
    'Labs: AEPO Lab (speech masking), IDiA Lab (stroke MRI), WISCURDS (LLM evals). Type "help" to explore.',
  stats: [
    { value: '3 + Cert', label: 'CS · Stats · Math + DS' },
    { value: 'Dec 2027', label: 'UW–Madison' },
    { value: String(ROLES.length), label: 'Research & eng roles' },
    { value: String(PROJECTS.length), label: 'Shipped systems' },
  ] as StatItem[],
  links: [
    {
      label: 'Computer Science bench',
      href: '#/cs',
      flyTo: 'cs-terminal',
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
