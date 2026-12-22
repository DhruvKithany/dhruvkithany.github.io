import { portfolioUrl } from './site';
import { CertificationItem, CourseTermBlock, StatItem } from './types';

// Exact chronological planner/transcript ledger (Prior Credit -> Fall '25 .. Fall '27), exact dept tags, no grades/GPA/high school
export const COURSEWORK_LEDGER: CourseTermBlock[] = [
  {
    term: 'PRIOR CREDIT',
    note: '46 test · Pitt 15 · CMU 8',
    courses: [
      { code: 'CHEM 103', title: 'General Chemistry I' },
      { code: 'CS 200', title: 'Programming I' },
      { code: 'CS 102', title: 'Introduction to Computing' },
      { code: 'ECON 101', title: 'Principles of Microeconomics' },
      { code: 'ECON 102', title: 'Principles of Macroeconomics' },
      { code: 'MATH 221', title: 'Calculus & Analytic Geometry 1' },
      { code: 'MATH 222', title: 'Calculus & Analytic Geometry 2' },
      { code: 'PHYSICS 207', title: 'General Physics' },
      { code: 'PSYCH 202', title: 'Introduction to Psychology' },
      { code: 'STAT 301', title: 'Intro Statistical Methods' },
      { code: 'CMU 15-122', title: 'Principles of Imperative Computation' },
      { code: 'CMU 15-112', title: 'Fundamentals of Programming' },
    ],
  },
  {
    term: "FALL '25",
    note: '15 credits',
    courses: [
      { code: 'MATH 375', title: 'Multi-Variable Calculus & Linear Algebra', credits: 5 },
      { code: 'CS 300', title: 'Programming II', credits: 3 },
      { code: 'STAT 240', title: 'Data Science Modeling I', credits: 4 },
      { code: 'LIS 202', title: 'Divides & Differences: Multicultural', credits: 3 },
    ],
  },
  {
    term: "SPRING '26",
    note: '18 credits',
    courses: [
      { code: 'MATH 376', title: 'Topics in Multi-Variable Calculus & Diff Eq', credits: 5 },
      { code: 'CS 400', title: 'Programming III', credits: 3 },
      { code: 'STAT 340', title: 'Data Science Modeling II', credits: 4 },
      { code: 'STAT 303', title: 'R for Statistics I', credits: 1 },
      { code: 'ASIAN 236', title: 'Asia Enchanted', credits: 3 },
      { code: 'NURSING 105', title: 'Health Care: Interdisciplinary Approach', credits: 2 },
    ],
  },
  {
    term: "SUMMER '26",
    note: '6 credits',
    courses: [
      { code: 'CS/ECE 252', title: 'Introduction to Computer Engineering', credits: 3 },
      { code: 'CS 240', title: 'Introduction to Discrete Mathematics', credits: 3 },
    ],
  },
  {
    term: "FALL '26",
    note: '18 credits · completed',
    courses: [
      { code: 'CS 540', title: 'Introduction to Artificial Intelligence', credits: 3 },
      { code: 'CS 574', title: 'Data Management for Data Science', credits: 3 },
      { code: 'MATH 431', title: 'Introduction to Theory of Probability', credits: 3 },
      { code: 'BIOCHEM 104', title: 'Molecules to Life & Science', credits: 3 },
      { code: 'NUTR SCI 132', title: 'Nutrition Today', credits: 3 },
      { code: 'BME 399', title: 'Independent Study', credits: 1 },
      { code: 'CS&D 699', title: 'Directed Study', credits: 2 },
    ],
  },
  {
    term: "SPRING '27",
    note: '18 credits · planned',
    courses: [
      { code: 'CS 577', title: 'Introduction to Algorithms', credits: 4 },
      { code: 'STAT 451', title: 'Machine Learning', credits: 3 },
      { code: 'STAT 475', title: 'Introduction to Combinatorics', credits: 3 },
      { code: 'STAT 310', title: 'Intro Probability & Math Statistics II', credits: 3 },
      { code: 'CS&D 699', title: 'Directed Study', credits: 2 },
      { code: 'ASIAN 403', title: 'Southeast Asian Literature', credits: 3 },
    ],
  },
  {
    term: "SUMMER '27",
    note: '6 credits · planned',
    courses: [
      { code: 'CS 354', title: 'Machine Organization and Programming', credits: 3 },
      { code: 'CS 435', title: 'Introduction to Cryptography', credits: 3 },
    ],
  },
  {
    term: "FALL '27",
    note: '18 credits · final term, planned',
    courses: [
      { code: 'STAT 632', title: 'Introduction to Stochastic Processes', credits: 3 },
      { code: 'MATH 535', title: 'Mathematical Methods in Data Science', credits: 3 },
      { code: 'STAT 471', title: 'Introduction to Computational Statistics', credits: 3 },
      { code: 'STAT 436', title: 'Statistical Data Visualization', credits: 3 },
      { code: 'CS 506', title: 'Software Engineering', credits: 3 },
      { code: 'STAT 424', title: 'Statistical Experimental Design', credits: 3 },
    ],
  },
];

export const EDUCATION = {
  eyebrow: 'EDUCATION — DEGREES & 7 CERTIFICATIONS',
  heading: 'Education',
  inlineStat: '3 majors + DS certificate · UW–Madison, Dec 2027',
  uwMadison: {
    institution: 'University of Wisconsin–Madison',
    location: 'Madison, WI',
    dates: 'Aug 2025 – Dec 2027',
    degrees:
      'Triple major: B.S. Computer Science, B.S. Statistics, B.S. Mathematics (Programming & Computing)',
    certificate: 'Certificate: Data Science',
  },
  cmu: {
    institution: 'Carnegie Mellon University',
    program: 'School of Computer Science Pre-College (non-degree)',
    location: 'Pittsburgh, PA',
    dates: 'May 2024 – Aug 2024',
    course: 'CMU 15-122 Principles of Imperative Computation',
  },
  eagleScout: {
    title: 'Eagle Scout, Boy Scouts of America',
    dates: 'May 2020 – Feb 2025',
    summary:
      'Led an 11-person conservation project building wildlife rehabilitation enclosures and a turtle habitat at $820+ below retail cost with zero public fundraising.',
    stats: [
      { value: '165 hrs', label: 'Service logged', context: 'Volunteer build hours' },
      { value: '11', label: 'Team size', context: 'Youth & adult builders' },
      { value: '10', label: 'Wildlife shelters', context: 'Rehabilitation & habitat structures' },
      { value: '$380.30', label: 'Material outlay', context: 'Self-financed, $820+ below retail' },
    ] as StatItem[],
    caseStudyUrl: portfolioUrl('eagle.html'),
  },
  certifications: [
    { title: 'GCP – Social and Behavioral Research Best Practices for Clinical Research', issuer: 'CITI Program', date: 'Sep 2026' },
    { title: 'AI Literacy', issuer: 'IBM', date: 'Feb 2026' },
    { title: 'Digital Transformation with Google Cloud', issuer: 'Google', date: 'Feb 2026' },
    { title: 'Cybersecurity Fundamentals', issuer: 'IBM', date: 'Feb 2026' },
    { title: 'Enterprise Design Thinking Practitioner', issuer: 'IBM', date: 'Feb 2026' },
    { title: 'UW Internet/Records-Based Research Certificate', issuer: 'CITI Program', date: 'Jan 2026' },
    { title: 'UW Human Subjects Protections Research Certificate', issuer: 'CITI Program', date: 'Jan 2026' },
  ] as CertificationItem[],
};
