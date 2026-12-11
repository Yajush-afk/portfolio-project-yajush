const githubUsername = 'Yajush-afk';

export const profile = {
  name: 'Yajush Srivastava',
  focus: 'Backend engineering and open source',
  intro: 'I build Python APIs and experiment with AI and local-first software.',
  email: 'yajush24606@gmail.com',
  githubUsername,
  github: `https://github.com/${githubUsername}`,
  education: 'B.Tech in Computer Science and Technology, MAIT (2024–2028)',
};

export const profileLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yajush-sri/' },
  { label: 'X', href: 'https://x.com/Yajush_who' },
];

interface Project {
  name: string;
  description: string;
  href: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    name: 'Elegant',
    description: 'A macOS app that records meetings and creates local transcripts and summaries.',
    href: 'https://github.com/BrandNewDevs/Elegant',
  },
  {
    name: 'CodePreFlight',
    description: 'A local terminal tool for inspecting Git changes and reviewing code.',
    href: 'https://github.com/Yajush-afk/CodePreFlight',
  },
  {
    name: 'Jutsu Battle',
    description: 'An offline webcam game that recognizes hand seals.',
    href: 'https://github.com/Yajush-afk/jutsu-battle',
  },
  {
    name: 'PlayGroundAI',
    description: 'A platform for streaming debates between AI personas and showing a structured verdict.',
    href: 'https://github.com/Yajush-afk/PlayGroundAI',
    image: {
      src: '/projects/playground-ai.png',
      alt: 'The PlayGroundAI interface',
      width: 1375,
      height: 897,
    },
  },
];

export const contributions = [
  {
    name: 'OWASP Nest',
    description: 'Improved contribution heatmaps and aligned reporting periods for projects and chapters.',
    href: 'https://github.com/OWASP/Nest/pull/5752',
    linkLabel: 'View PR #5752',
  },
];
