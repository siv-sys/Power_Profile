/**
 * Version 2's view of the site content. The words come from portfolio.ts, so edit them there.
 * Only the navigation and the drifting cursors are set here.
 */
import { profile, projects, skillGroups, timeline, type Project } from './portfolio';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroStat {
  id: string;
  inspectId: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface CursorWaypoint {
  at: number;
  xPct: number;
  yPct: number;
  status: string;
  target: string;
}

export interface CollaboratorCursorConfig {
  id: string;
  name: string;
  initialStatus: string;
  initialX: number;
  initialY: number;
  ease: number;
  colorHex: string;
  badgeClass: string;
  waypoints: CursorWaypoint[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'track-record', label: 'Skills', href: '#track-record' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const NAME_LINES = profile.name.split(' ');
export const INITIALS = NAME_LINES.map((part) => part[0]).join('');

export const CURRENT_ROLE = timeline.find((role) => role.period === 'Ongoing') ?? timeline[0];

const skills = skillGroups.flatMap((group) => group.skills);
export const SKILL_COUNT = skills.length;
export const TECH_STACK = skills.filter((s) => s.level !== 'Learning').map((s) => s.name);

export const HERO_STATS: HeroStat[] = [
  { id: 'projects', inspectId: 'stat-projects', target: projects.length, suffix: '', label: 'Projects here' },
  { id: 'tools', inspectId: 'stat-tools', target: SKILL_COUNT, suffix: '', label: 'Tools I use' },
  { id: 'layers', inspectId: 'stat-layers', target: skillGroups.length, suffix: '', label: 'Stack layers' },
];

export const ABOUT_META = [
  { label: 'Based in', value: profile.location },
  { label: 'Focus', value: profile.title },
  ...(profile.available ? [{ label: 'Status', value: profile.availability }] : []),
];

/** Lets the drifting cursors point at the first two project cards. */
export const PROJECT_INSPECT_IDS = ['work-first', 'work-second'];

/** The project's metric without the emoji version 1 puts in front of it. */
export const highlight = (project: Project) => project.metric.replace(/^⚡\s*/, '');

export const COLLABORATOR_CURSORS: CollaboratorCursorConfig[] = [
  {
    id: 'cursor-frontend',
    name: 'Frontend',
    initialStatus: 'building',
    initialX: 240,
    initialY: 260,
    ease: 0.11,
    colorHex: '#FF3B2F',
    badgeClass: 'bg-cursor-red text-on-primary',
    waypoints: [
      { at: 0.0, xPct: 0.24, yPct: 0.44, status: 'building', target: 'hero-core' },
      { at: 0.28, xPct: 0.62, yPct: 0.36, status: 'editing', target: 'about-manifesto' },
      { at: 0.58, xPct: 0.46, yPct: 0.54, status: 'inspecting', target: 'work-first' },
      { at: 0.86, xPct: 0.28, yPct: 0.58, status: 'shipping', target: 'track-metric' },
    ],
  },
  {
    id: 'cursor-backend',
    name: 'Backend',
    initialStatus: 'inspecting',
    initialX: 780,
    initialY: 420,
    ease: 0.085,
    colorHex: '#22C55E',
    badgeClass: 'bg-cursor-green text-surface-dim',
    waypoints: [
      { at: 0.0, xPct: 0.72, yPct: 0.54, status: 'inspecting', target: 'stat-tools' },
      { at: 0.28, xPct: 0.22, yPct: 0.52, status: 'reading', target: 'about-meta' },
      { at: 0.58, xPct: 0.24, yPct: 0.46, status: 'testing', target: 'work-first' },
      { at: 0.86, xPct: 0.68, yPct: 0.42, status: 'verifying', target: 'track-timeline' },
    ],
  },
  {
    id: 'cursor-devops',
    name: 'DevOps',
    initialStatus: 'shipping',
    initialX: 920,
    initialY: 240,
    ease: 0.075,
    colorHex: '#3B82F6',
    badgeClass: 'bg-cursor-blue text-on-primary',
    waypoints: [
      { at: 0.0, xPct: 0.84, yPct: 0.34, status: 'shipping', target: 'hero-currently' },
      { at: 0.28, xPct: 0.76, yPct: 0.64, status: 'profiling', target: 'about-manifesto' },
      { at: 0.58, xPct: 0.74, yPct: 0.68, status: 'deploying', target: 'work-second' },
      { at: 0.86, xPct: 0.82, yPct: 0.66, status: 'live', target: 'track-timeline' },
    ],
  },
  {
    id: 'cursor-ai',
    name: 'AI',
    initialStatus: 'reviewing',
    initialX: 640,
    initialY: 540,
    ease: 0.095,
    colorHex: '#F59E0B',
    badgeClass: 'bg-cursor-amber text-surface-dim',
    waypoints: [
      { at: 0.0, xPct: 0.56, yPct: 0.68, status: 'reviewing', target: 'stat-projects' },
      { at: 0.28, xPct: 0.42, yPct: 0.3, status: 'annotating', target: 'about-title' },
      { at: 0.58, xPct: 0.58, yPct: 0.32, status: 'measuring', target: 'work-first' },
      { at: 0.86, xPct: 0.54, yPct: 0.74, status: 'approved', target: 'track-metric' },
    ],
  },
];
