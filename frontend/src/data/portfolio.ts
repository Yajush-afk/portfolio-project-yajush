const githubUsername = 'Yajush-afk';
const xUsername = 'Yajush_who';
const bookingUrl: string | null = 'https://cal.com/yajush-meets/intro-call';

interface ResumeLink {
  url: string;
  previewUrl?: string;
}

const resume: ResumeLink | null = {
  url: 'https://drive.google.com/file/d/1J2axoUO-Y7ucw9c4-RtlG0GwdkP4pmSl/view?usp=sharing',
  previewUrl: 'https://drive.google.com/file/d/1J2axoUO-Y7ucw9c4-RtlG0GwdkP4pmSl/preview',
};

export const profile = {
  name: 'Yajush Srivastava',
  focus: 'Backend engineering and open source',
  intro: 'I build Python APIs and experiment with AI and local-first software.',
  email: 'yajush24606@gmail.com',
  bookingUrl,
  resume,
  githubUsername,
  xUsername,
  github: `https://github.com/${githubUsername}`,
  linkedin: 'https://www.linkedin.com/in/yajush-sri/',
  education: 'B.Tech in Computer Science and Technology, Maharaja Agrasen Institute of Technology (2024–2028)',
};

export const profileLinks = [
  { label: 'Follow on X', href: `https://x.com/${profile.xUsername}`, icon: 'x' },
  { label: 'GitHub', href: profile.github, icon: 'github' },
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
