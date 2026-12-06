import { PanelLink, StatItem } from './types';

export interface SkillGroup {
  name: string;
  items: string[];
}

export const ABOUT = {
  eyebrow: 'ABOUT // UW-MADISON',
  heading: 'I build multi-agent systems and ML pipelines.',
  bio: 'Undergraduate researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.',
  nowLine:
    'Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.',
  terminalNow:
    'Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).',
  stats: [
    { value: '165+', label: 'eval cases' },
    { value: '6', label: 'specialist agents' },
    { value: '20/20', label: 'compliance verified' },
    { value: '~525 MIPS', label: 'throughput' },
  ] as StatItem[],
  links: [
    {
      label: 'Read the SIRIS case study',
      href: 'https://dhruvkithany.github.io/siris.html',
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
