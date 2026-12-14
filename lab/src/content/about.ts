import { PanelLink } from './types';
import { ROLES } from './roles';
import { EDUCATION } from './education';

export interface SkillGroup {
  id: string;
  name: string;
  rackLabel: string;
  items: string[];
}

export const ABOUT = {
  eyebrow: 'ABOUT — LAB OVERVIEW 01',
  heading: 'Triple-major systems and ML researcher.',
  inlineStat: '3 majors + DS certificate · UW–Madison, Dec 2027',
  bio: 'Undergraduate researcher at UW–Madison (Aug 2025 – Dec 2027) pursuing a B.S. in Computer Science, Statistics, and Mathematics (Programming & Computing), plus a Certificate in Data Science.',
  nowLine:
    'Active research covers cochlear-implant speech masking at AEPO Lab, stroke MRI segmentation at IDiA Lab, and LLM evaluation pipelines at WISCURDS.',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural pipelines, and C0/C++ runtimes.',
  terminalNow:
    'Labs: AEPO (speech masking), IDiA (MRI), WISCURDS (LLM evals). Type "help" to explore.',
  ledgerLinks: [
    {
      label: 'Computer Science bench — systems and runtimes',
      href: '#/cs',
      flyTo: 'cs-terminal',
    },
    {
      label: 'Research bench — 5 labs and empirical systems',
      href: '#/research',
      flyTo: 'research-bench',
    },
    {
      label: `Experience — ${ROLES.length} research and engineering roles`,
      href: '#/experience',
      flyTo: 'experience-shelf',
    },
    {
      label: `Education & ${EDUCATION.certifications.length} certifications — UW–Madison '27`,
      href: '#/education#certs',
      flyTo: 'wall-frames',
    },
  ] as PanelLink[],
};

export const SKILLS = {
  eyebrow: 'SKILLS — 10 · 32 TOOLS',
  heading: 'Languages, ML frameworks, and infrastructure.',
  groups: [
    {
      id: 'languages',
      name: 'Languages',
      rackLabel: 'LANGUAGES · 9',
      items: ['Python', 'Java', 'C/C++', 'SQL', 'NoSQL', 'JavaScript/TypeScript', 'R', 'Ruby', 'HTML/CSS'],
    },
    {
      id: 'frameworks',
      name: 'Frameworks & Libraries',
      rackLabel: 'FRAMEWORKS · 10',
      items: ['TensorFlow', 'Keras', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'MediaPipe', 'React', 'Node.js'],
    },
    {
      id: 'cloud-data',
      name: 'Cloud & Data',
      rackLabel: 'CLOUD + DATA · 7',
      items: ['Azure', 'Azure OpenAI', 'Databricks', 'Power BI', 'Power Automate', 'MongoDB', 'MySQL'],
    },
    {
      id: 'dev-tools',
      name: 'Dev Tools',
      rackLabel: 'DEV TOOLS · 6',
      items: ['Git', 'GitHub Actions', 'pytest', 'REST APIs', 'Microsoft Graph API', 'Copilot Studio'],
    },
  ] as SkillGroup[],
};
