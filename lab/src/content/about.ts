import { PanelLink, StatItem } from './types';
import { ROLES } from './roles';
import { EDUCATION } from './education';

export interface SkillGroup {
  id: string;
  name: string;
  rackLabel: string;
  items: string[];
}

export const ABOUT = {
  eyebrow: '// ABOUT · DHRUV KITHANY',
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
    { value: 'Dec 2027', label: 'UW–Madison graduation' },
    { value: String(ROLES.length), label: 'Research & Eng Roles →', flyTo: 'experience-shelf', href: '#/experience' },
    { value: String(EDUCATION.certifications.length), label: 'Certifications →', flyTo: 'wall-frames', href: '#/education#certs' },
  ] as StatItem[],
  links: [
    {
      label: 'Computer Science bench',
      href: '#/cs',
      flyTo: 'cs-terminal',
    },
    {
      label: 'Education & Certifications',
      href: '#/education#certs',
      flyTo: 'wall-frames',
    },
  ] as PanelLink[],
};

export const SKILLS = {
  eyebrow: '// TECHNICAL SKILLS · 32 TOOLS',
  heading: '32 tools across languages, ML frameworks, cloud, and dev ops.',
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
