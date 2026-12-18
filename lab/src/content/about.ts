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
  eyebrow: 'ABOUT — FRONT DESK',
  heading: 'A working lab for CS, statistics, and mathematics.',
  inlineStat: '3 majors + DS certificate · UW–Madison, Dec 2027',
  bio: 'I run systems engineering, statistical modeling, and ML research across five lab appointments and three disciplinary benches at UW–Madison (triple major: B.S. Computer Science, Statistics, Mathematics & Data Science Certificate, Dec 2027).',
  nowLine:
    'Appointments span cochlear-implant speech masking at AEPO Lab, stroke MRI segmentation at IDiA Lab, and LLM survey-bias analysis at WISCURDS; back-wall memorabilia stays outside lab benches.',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural pipelines, and C0/C++ runtimes.',
  terminalNow:
    'Labs: AEPO (speech masking), IDiA (MRI), WISCURDS (LLM evals). Type "help" to explore.',
  ledgerLinks: [
    {
      label: 'CS Bench — working terminal & 9-term coursework',
      href: '#/cs',
      flyTo: 'cs-terminal',
    },
    {
      label: 'Research Bench — 5 clickable lab artifacts',
      href: '#/research',
      flyTo: 'research-bench',
    },
    {
      label: `Experience — ${ROLES.length} lab & engineering appointments`,
      href: '#/experience',
      flyTo: 'experience-shelf',
    },
    {
      label: `Credentials — UW–Madison & ${EDUCATION.certifications.length} certifications`,
      href: '#/education#certs',
      flyTo: 'wall-frames',
    },
  ] as PanelLink[],
};

export const SKILLS = {
  eyebrow: 'INSTRUMENTS — SKILLS (32)',
  heading: 'Instruments, runtimes & ML stack.',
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
