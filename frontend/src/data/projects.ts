import type { ImageMetadata } from 'astro';
import elegant from '../assets/projects/elegant.png';
import playground from '../assets/projects/playground-ai.png';

interface Project {
  name: string;
  description: string;
  source: string;
  action?: { label: string; href: string };
  role?: { description: string; href: string };
  image?: { src: ImageMetadata; alt: string };
}

export const projects: Project[] = [
  {
    name: 'Elegant',
    description: 'A macOS app that records meetings and can turn them into local transcripts and summaries.',
    source: 'https://github.com/BrandNewDevs/Elegant',
    action: { label: 'Download for Mac', href: 'https://github.com/BrandNewDevs/Elegant/releases' },
    role: {
      description: 'I worked on summaries backed by meeting evidence and built a benchmark for reviewing their quality.',
      href: 'https://github.com/BrandNewDevs/Elegant/pull/90',
    },
    image: {
      src: elegant,
      alt: 'Elegant’s website with a meeting summary and the recording prompt',
    },
  },
  {
    name: 'CodePreFlight',
    description: 'A terminal tool for inspecting Git changes and reviewing a diff before you commit or merge.',
    source: 'https://github.com/Yajush-afk/CodePreFlight',
    action: { label: 'Install guide', href: 'https://github.com/Yajush-afk/CodePreFlight/blob/HEAD/docs/INSTALL.md' },
  },
  {
    name: 'Jutsu Battle',
    description: 'An offline desktop game that turns hand seals recognized through a webcam into battle moves.',
    source: 'https://github.com/Yajush-afk/jutsu-battle',
  },
  {
    name: 'PlayGroundAI',
    description: 'Watch AI personas debate a prompt as it happens, then read the judge’s structured verdict.',
    source: 'https://github.com/Yajush-afk/PlayGroundAI',
    image: {
      src: playground,
      alt: 'The PlayGroundAI interface',
    },
  },
];
