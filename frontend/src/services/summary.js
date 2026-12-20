import { ABOUT } from '../data/about'
import { PROFILE } from '../data/profile'
import projects from '../data/projects.json'

// the text shown in the CV window and saved in the .txt file
export function buildSummary() {
  const { education, stack } = ABOUT
  return [
    'Boilla Guru Charan Theja',
    PROFILE.roles[0],
    PROFILE.status,
    '',
    'EDUCATION',
    `${education.degree}, ${education.school}`,
    education.score,
    '',
    'SKILLS',
    stack.join(', '),
    '',
    'PROJECTS',
    ...projects.map((p) => `- ${p.title}: ${p.summary}`),
    '',
    'CONTACT',
    PROFILE.socials.email,
    PROFILE.socials.github,
    PROFILE.socials.linkedin,
  ].join('\n')
}