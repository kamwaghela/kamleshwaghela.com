// All site content lives here. Edit this file to update the site.
// Anything marked TODO is placeholder text to replace with your own.

export const site = {
  name: 'Kamlesh Waghela',
  shortName: 'KW',
  // TODO: your LinkedIn headline, in one line.
  role: 'Your role title',
  // TODO: the big statement at the top of the home page. Keep it under ~10 words.
  headline: 'I turn complex problems into products people rely on.',
  // TODO: put a square photo at public/photo.jpg and set this to '/photo.jpg'.
  // While empty, your initials are shown instead.
  photo: '',
  // TODO: one or two sentences on what you do and for whom.
  tagline:
    'I build and ship [what you build] for [who you help]. Replace this line with the one-sentence version of your career.',
  location: 'City, Country', // TODO
  // Set `available` to false to hide the "open to work" badge.
  available: true,
  availableText: 'Open to new roles', // TODO
  links: {
    linkedin: 'https://www.linkedin.com/in/kamleshwaghela/',
    github: 'https://github.com/kamwaghela',
    email: '', // TODO: e.g. hello@kamleshwaghela.com
    resume: '', // TODO: put resume.pdf in /public and set this to '/resume.pdf'
  },
};

export type Stat = { value: string; label: string };

// TODO: 3–4 numbers that sum up your career.
export const stats: Stat[] = [
  { value: '10+', label: 'years of experience' },
  { value: '00', label: 'projects delivered' },
  { value: '00', label: 'teams led or mentored' },
];

export type IconName = 'strategy' | 'build' | 'data' | 'people' | 'cloud' | 'shield';

// "What I do": 3–4 areas you want to be hired for. TODO: replace.
export const expertise: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'strategy',
    title: 'Area of expertise one',
    text: 'One or two sentences on what you do here and the outcome it gives a team or client.',
  },
  {
    icon: 'build',
    title: 'Area of expertise two',
    text: 'One or two sentences on what you do here and the outcome it gives a team or client.',
  },
  {
    icon: 'data',
    title: 'Area of expertise three',
    text: 'One or two sentences on what you do here and the outcome it gives a team or client.',
  },
  {
    icon: 'people',
    title: 'Area of expertise four',
    text: 'One or two sentences on what you do here and the outcome it gives a team or client.',
  },
];

// Recommendations: copy real ones from your LinkedIn profile, with permission.
// Leave the list empty to hide the section.
export const testimonials: { quote: string; name: string; role: string }[] = [
  {
    quote: 'TODO: Paste a short excerpt from a LinkedIn recommendation here.',
    name: 'Recommender name',
    role: 'Their title, Company',
  },
  {
    quote: 'TODO: Paste a second recommendation excerpt here.',
    name: 'Recommender name',
    role: 'Their title, Company',
  },
];

export type Job = {
  company: string;
  title: string;
  start: string;
  end: string; // use 'Present' for your current role
  location?: string;
  summary: string;
  highlights: string[];
};

// Most recent first. TODO: copy from your LinkedIn Experience section.
export const work: Job[] = [
  {
    company: 'Current Company',
    title: 'Current Title',
    start: '2023',
    end: 'Present',
    location: 'City',
    summary: 'One sentence on the team, the product and your scope.',
    highlights: [
      'An outcome with a number: what changed because of your work.',
      'A second outcome, a system you built, or a team you grew.',
    ],
  },
  {
    company: 'Previous Company',
    title: 'Previous Title',
    start: '2019',
    end: '2023',
    location: 'City',
    summary: 'One sentence on the team, the product and your scope.',
    highlights: ['An outcome with a number.', 'Another outcome.'],
  },
  {
    company: 'Earlier Company',
    title: 'Earlier Title',
    start: '2015',
    end: '2019',
    summary: 'One sentence on the role.',
    highlights: ['An outcome with a number.'],
  },
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  status?: 'Live' | 'In progress' | 'Archived';
  summary: string;
  tags: string[];
  problem: string;
  approach: string[];
  result: string;
  link?: { label: string; href: string };
};

// TODO: 2–4 projects you are proud of. Each gets its own case-study page.
export const projects: Project[] = [
  {
    slug: 'project-one',
    title: 'Project One',
    year: '2026',
    status: 'Live',
    summary: 'What it is, in one line.',
    tags: ['Skill', 'Tool', 'Domain'],
    problem: 'The problem, who had it, and why it mattered.',
    approach: [
      'The first key decision you made and why.',
      'How you built or delivered it.',
      'What you had to trade off.',
    ],
    result: 'The measurable result: time saved, revenue, users, quality.',
    link: { label: 'View project', href: '#' },
  },
  {
    slug: 'project-two',
    title: 'Project Two',
    year: '2025',
    status: 'In progress',
    summary: 'What it is, in one line.',
    tags: ['Skill', 'Tool'],
    problem: 'The problem, who had it, and why it mattered.',
    approach: ['The first key decision.', 'How you built it.'],
    result: 'The measurable result.',
  },
  {
    slug: 'project-three',
    title: 'Project Three',
    year: '2024',
    status: 'Archived',
    summary: 'What it is, in one line.',
    tags: ['Skill', 'Domain'],
    problem: 'The problem, who had it, and why it mattered.',
    approach: ['The first key decision.', 'How you built it.'],
    result: 'The measurable result.',
  },
];

// TODO: group your LinkedIn skills into 3–4 themes.
export const skills: { group: string; items: string[] }[] = [
  { group: 'Core', items: ['Skill A', 'Skill B', 'Skill C', 'Skill D'] },
  { group: 'Tools', items: ['Tool A', 'Tool B', 'Tool C'] },
  { group: 'Domain', items: ['Domain A', 'Domain B'] },
  { group: 'Leadership', items: ['Mentoring', 'Stakeholder management'] },
];

// TODO: certifications, degrees, courses.
export const credentials: { title: string; issuer: string; year: string }[] = [
  { title: 'Degree or certification', issuer: 'Institution', year: '2020' },
  { title: 'Certification', issuer: 'Issuer', year: '2024' },
];

// The About page. Each string is a paragraph.
export const about: string[] = [
  'TODO: Who you are and how you got into your field. Write it the way you would say it to someone over coffee.',
  'TODO: What you are best at, and the kind of problems you like taking on.',
  'TODO: Something outside work, if you want to share it.',
];

// The Now page: what you are focused on at the moment.
export const now = {
  updated: '2026-12-20',
  items: [
    'TODO: What you are working on.',
    'TODO: What you are learning.',
    'TODO: What you are looking for next.',
  ],
};
