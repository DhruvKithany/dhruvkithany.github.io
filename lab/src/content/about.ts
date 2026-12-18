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
  eyebrow: 'ABOUT',
  heading: 'Systems engineering, statistics, and mathematics.',
  inlineStat: '3 majors + DS certificate · UW–Madison, Dec 2027',
  bio: 'I build systems software, statistical pipelines, and machine learning models across two research labs plus three research and engineering programs at UW–Madison and Federated Hermes (triple major: B.S. Computer Science, Statistics, Mathematics & Data Science Certificate, Dec 2027).',
  nowLine:
    'Work spans cochlear-implant speech masking at AEPO Lab and stroke MRI segmentation at IDiA Lab alongside WISCURDS, Farm 2 Facts, and Federated Hermes enterprise RAG; personal items remain separate along the back wall.',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural pipelines, and C0/C++ systems.',
  terminalNow:
    'Research: AEPO Lab, IDiA Lab, WISCURDS, Farm 2 Facts. Type "help" to explore.',
  ledgerLinks: [
    {
      label: 'Computer Science — C0/C++ systems, AI & 9-term coursework',
      href: '#/cs',
      flyTo: 'cs-terminal',
    },
    {
      label: 'Statistics — modeling, experimental design & coursework',
      href: '#/stats',
      flyTo: 'stats-table',
    },
    {
      label: 'Mathematics — linear algebra, probability & coursework',
      href: '#/math',
      flyTo: 'math-chalkboard',
    },
    {
      label: `Experience — ${ROLES.length} roles (current research & internships)`,
      href: '#/experience',
      flyTo: 'experience-shelf',
    },
    {
      label: 'Research — 2 research labs + 3 engineering programs',
      href: '#/research',
      flyTo: 'research-bench',
    },
    {
      label: 'Projects — 8 engineering case studies',
      href: '#/projects',
      flyTo: 'projects-table',
    },
    {
      label: 'Reading — 20 books with reflections',
      href: '#/reading',
      flyTo: 'reading-shelf',
    },
    {
      label: 'Contact — resume PDF, email, GitHub & LinkedIn',
      href: '#/contact',
      flyTo: 'front-desk',
    },
    {
      label: 'Skills — 32 languages, frameworks, cloud & tools',
      href: '#/skills',
      flyTo: 'cs-rack',
    },
    {
      label: `Education — UW–Madison & ${EDUCATION.certifications.length} certifications`,
      href: '#/education#certs',
      flyTo: 'wall-frames',
    },
  ] as PanelLink[],
};

export const SKILLS = {
  eyebrow: 'SKILLS — 32 TOTAL',
  heading: 'Skills',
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
