import { portfolioUrl } from './site';

export const EDUCATION = {
  eyebrow: '// EDUCATION · UW–MADISON & CERTS',
  heading: 'Education, Leadership & Certifications.',
  uwMadison: {
    institution: 'University of Wisconsin–Madison',
    location: 'Madison, WI',
    dates: 'Aug 2025 – Dec 2027',
    degrees:
      'Triple major: B.S. Computer Science, B.S. Statistics, B.S. Mathematics with concentration in Programming and Computing',
    certificate: 'Certificate: Data Science',
    coursework: [
      'Data Structures & Algorithms',
      'Intro to Artificial Intelligence',
      'Data Management for Data Science',
      'Data Science Modeling I & II',
      'Theory of Probability',
      'Discrete Mathematics',
      'Multivariable Calculus & Linear Algebra',
      'R for Statistics I & II',
      'Computer Architecture & Computer Engineering',
      'CMU 15-122',
      'CMU 15-112',
    ],
  },
  cmu: {
    institution: 'Carnegie Mellon University',
    program: 'School of Computer Science Pre-College (non-degree)',
    location: 'Pittsburgh, PA',
    dates: 'May 2024 – Aug 2024',
    course: '15-122 Principles of Imperative Computation',
  },
  eagleScout: {
    title: 'Eagle Scout, Boy Scouts of America',
    dates: 'May 2020 – Feb 2025',
    summary:
      'Led a conservation construction project building wildlife rehabilitation enclosures and a turtle habitat at $820+ below retail cost with zero public fundraising.',
    stats: [
      { value: '165 hrs', label: 'service' },
      { value: '11', label: 'team members' },
      { value: '10', label: 'wildlife shelters' },
      { value: '$380.30', label: 'material outlay' },
    ],
    caseStudyUrl: portfolioUrl('eagle.html'),
  },
  certifications: [
    'GCP Social & Behavioral Research (CITI, Sep 2026)',
    'AI Literacy (IBM, Feb 2026)',
    'Digital Transformation with Google Cloud (Google, Feb 2026)',
    'Cybersecurity Fundamentals (IBM, Feb 2026)',
    'Enterprise Design Thinking Practitioner (IBM, Feb 2026)',
    'UW Internet/Records-Based Research (CITI, Jan 2026)',
    'UW Human Subjects Protections (CITI, Jan 2026)',
  ],
};
