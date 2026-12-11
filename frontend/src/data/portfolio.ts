const githubUsername = 'Yajush-afk';

export const profile = {
  name: 'Yajush Srivastava',
  focus: 'Backend engineering and open source',
  intro: 'I build Python APIs and experiment with AI and local-first software.',
  email: 'yajush24606@gmail.com',
  githubUsername,
  github: `https://github.com/${githubUsername}`,
  education: 'B.Tech in Computer Science and Technology, Maharaja Agrasen Institute of Technology (2024–2028)',
};

export const profileLinks = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yajush-sri/', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com/Yajush_who', icon: 'x' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'email' },
] as const;

export const contributions = [
  {
    name: 'OWASP Nest',
    description: 'Improved the shared contribution heatmap and aligned date ranges across project and chapter reports.',
    href: 'https://github.com/OWASP/Nest/pull/5752',
    linkLabel: 'Nest PR #5752',
  },
  {
    name: 'Tracer Cloud · OpenSRE',
    description: 'Fixed a crash in the status display when an integration returned an unexpected tool event.',
    href: 'https://github.com/Tracer-Cloud/opensre/pull/1140',
    linkLabel: 'OpenSRE PR #1140',
  },
];
